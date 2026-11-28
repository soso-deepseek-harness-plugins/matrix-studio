/**
 * WeChat Official Account adapter.
 * Secrets are read from a vault. Search uses public web results and keeps only articles that open.
 */

import type { AdapterNote, AdapterOutcome, ChannelAdapter } from '../../shared/adapter.js'
import { withDelivery, type Work } from '../../shared/work.js'
import {
  articleFromHtml,
  noteFromArticle,
  searchPublicWeb,
  wechatUrlFromHref,
  type WebHit,
} from './articles.js'
import { credentialsFromInput, maskTail, type WxCredentials } from './credentials.js'
import { addDraft, articleFields, coverFromPayload, uploadCover } from './draft.js'
import { createFetchHttp, type WxHttp } from './http.js'
import { fetchToken, probeDraftAccess, type ProbeCode } from './probe.js'

export interface WxVault {
  read(): Promise<WxCredentials | undefined>
  write(credentials: WxCredentials): Promise<void>
}

export interface WxWorks {
  read(id: string): Promise<Work>
  save(work: Work): Promise<Work>
}

export interface WxDeps {
  vault?: WxVault
  works?: WxWorks
  http?: WxHttp
  search?: (query: string) => Promise<WebHit[]>
  open?: (url: string) => Promise<string | undefined>
  now?: () => string
}

function denied(code: ProbeCode | 'unconfigured' | 'cover' | 'pending' | 'empty', credentials?: WxCredentials, detail?: string): AdapterOutcome {
  return {
    status: code === 'unconfigured' ? 'unconfigured' : 'denied',
    loggedIn: false,
    reason: code,
    ...(detail !== undefined && detail.length > 0 ? { detail } : {}),
    ...masks(credentials),
  }
}

function masks(credentials: WxCredentials | undefined): Pick<AdapterOutcome, 'appIdMask' | 'secretMask'> {
  if (credentials === undefined) return {}
  return { appIdMask: maskTail(credentials.appId), secretMask: maskTail(credentials.appSecret) }
}

function ready(credentials: WxCredentials): AdapterOutcome {
  return { status: 'ready', loggedIn: true, reason: 'ok', ...masks(credentials) }
}

export function createWxAdapter(deps: WxDeps = {}): ChannelAdapter {
  const http = deps.http ?? createFetchHttp()
  const now = deps.now ?? (() => new Date().toISOString())
  const search = deps.search ?? (async (query: string) => searchPublicWeb(query, http))
  const open = deps.open ?? (async (url: string) => {
    if (wechatUrlFromHref(url) === undefined) return undefined
    try {
      const response = await http.get(url)
      if (response.status >= 400) return undefined
      return response.text
    } catch {
      return undefined
    }
  })

  return {
    async installStatus() {
      return { status: 'ready', installed: true }
    },
    async install() {
      return { status: 'ready', installed: true }
    },
    async loginStatus() {
      const credentials = await deps.vault?.read()
      if (credentials === undefined) return denied('unconfigured')
      const probe = await probeDraftAccess(http, credentials)
      if (!probe.ok) return denied(probe.code, credentials, probe.detail)
      return ready(credentials)
    },
    async startLogin(input = '') {
      const credentials = credentialsFromInput(input)
      if (credentials === undefined || deps.vault === undefined) return denied('unconfigured')
      await deps.vault.write(credentials)
      const probe = await probeDraftAccess(http, credentials)
      if (!probe.ok) return denied(probe.code, credentials, probe.detail)
      return ready(credentials)
    },
    async logout() {
      return denied('unconfigured')
    },
    async search(query) {
      const trimmed = query.trim()
      if (trimmed.length === 0) return { status: 'ok', notes: [] }
      let hits: WebHit[] = []
      try {
        hits = await search(trimmed)
      } catch {
        hits = []
      }
      const notes: AdapterNote[] = []
      for (const hit of hits) {
        const url = wechatUrlFromHref(hit.url)
        if (url === undefined) continue
        let html: string | undefined
        try {
          html = await open(url)
        } catch {
          html = undefined
        }
        if (html === undefined) continue
        const article = articleFromHtml(url, html, now())
        if (article === undefined) continue
        notes.push(noteFromArticle(article))
      }
      return { status: 'ok', notes }
    },
    async read(sourceId) {
      const url = wechatUrlFromHref(sourceId)
      if (url === undefined) return { status: 'failed', failure: 'failed' }
      const html = await open(url)
      if (html === undefined) return { status: 'ok', notes: [] }
      const article = articleFromHtml(url, html, now())
      if (article === undefined) return { status: 'ok', notes: [] }
      return { status: 'ok', title: article.title, body: article.excerpt }
    },
    async deliver(payload) {
      return deliverDraft(deps, http, payload)
    },
  }
}

async function deliverDraft(deps: WxDeps, http: WxHttp, payload: string): Promise<AdapterOutcome> {
  let request: { workId?: unknown; pending?: unknown; cover?: unknown }
  try {
    request = JSON.parse(payload) as { workId?: unknown; pending?: unknown; cover?: unknown }
  } catch {
    return { status: 'failed', failure: 'failed' }
  }
  if (request.pending === true) return denied('pending')
  const cover = coverFromPayload(request.cover)
  if (cover === undefined) return denied('cover')
  if (typeof request.workId !== 'string' || deps.works === undefined) return { status: 'failed', failure: 'failed' }
  let work: Work
  try {
    work = await deps.works.read(request.workId)
  } catch {
    return { status: 'failed', failure: 'failed' }
  }
  if (work.channel !== 'wx') return { status: 'unavailable', reason: 'adapter-unavailable' }
  if (work.status !== '创作中') return { status: 'stopped', failure: 'failed', work }
  const fields = articleFields(work)
  if (fields === undefined) return denied('empty', undefined)
  const credentials = await deps.vault?.read()
  if (credentials === undefined) return denied('unconfigured')
  const token = await fetchToken(http, credentials)
  if (!token.ok) return { ...denied(token.code, credentials, token.detail), work }
  const uploaded = await uploadCover(http, token.accessToken, cover)
  if (!uploaded.ok) return { ...denied(uploaded.code, credentials, uploaded.detail), work }
  const draft = await addDraft(http, token.accessToken, fields, uploaded.mediaId)
  if (!draft.ok) return { ...denied(draft.code, credentials, draft.detail), work }
  let saved: Work
  try {
    saved = await deps.works.save(withDelivery(work, draft.draftId))
  } catch {
    return { status: 'failed', failure: 'failed', work }
  }
  return { status: 'ready', loggedIn: true, reason: 'ok', work: saved, ...masks(credentials) }
}

export const wxAdapter = createWxAdapter()
