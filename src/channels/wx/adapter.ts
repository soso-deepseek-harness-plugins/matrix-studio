/**
 * WeChat Official Account adapter.
 * Secrets are read from a vault. Search uses public web results and keeps only articles that open.
 */

import type { AdapterNote, AdapterOutcome, ChannelAdapter } from '../../shared/adapter.js'
import { withDelivery, type Work } from '../../shared/work.js'
import { cacheFrom, collectBoard } from './board.js'
import {
  articleFromHtml,
  noteFromArticle,
  searchPublicWeb,
  wechatUrlFromHref,
  type WebHit,
} from './articles.js'
import { credentialsFromInput, maskTail, type WxCredentials } from './credentials.js'
import { addDraft, articleFields, coverFromPayload, resolveSourceUrl, uploadCover, withSourceUrl } from './draft.js'
import { createFetchHttp, type WxHttp } from './http.js'
import { fetchToken, probeDraftAccess, type ProbeCode } from './probe.js'
import { EMPTY_DRAFT_SETTINGS, normalizeSourceUrl, parseDraftSettings, type WxDraftSettings } from './settings.js'

export interface WxVault {
  read(): Promise<WxCredentials | undefined>
  write(credentials: WxCredentials): Promise<void>
}

export interface WxWorks {
  read(id: string): Promise<Work>
  save(work: Work): Promise<Work>
  list?(): Promise<Work[]>
}

export interface WxSettingsStore {
  read(): Promise<WxDraftSettings>
  write(settings: WxDraftSettings): Promise<void>
}

export interface WxCache {
  read(): Promise<unknown>
  write(value: unknown): Promise<void>
}

export interface WxDeps {
  vault?: WxVault
  /** Mini-program AppID and AppSecret. The board is the only caller. */
  mpVault?: WxVault
  settings?: WxSettingsStore
  cache?: WxCache
  works?: WxWorks
  http?: WxHttp
  search?: (query: string) => Promise<WebHit[]>
  open?: (url: string) => Promise<string | undefined>
  now?: () => string
}

function denied(code: ProbeCode | 'unconfigured' | 'cover' | 'pending' | 'empty' | 'source-url', credentials?: WxCredentials, detail?: string): AdapterOutcome {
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
      return decorate(deps, await accountStatus(deps, http))
    },
    async startLogin(input = '') {
      const parsed = parseStart(input)
      if (parsed.settingsInvalid) {
        const existing = await deps.vault?.read()
        return decorate(deps, denied('source-url', existing))
      }
      if (parsed.settings !== undefined && deps.settings !== undefined) await deps.settings.write(parsed.settings)
      if (parsed.mp !== undefined && deps.mpVault !== undefined) await deps.mpVault.write(parsed.mp)
      const base = parsed.credentials === undefined || deps.vault === undefined
        ? (parsed.settings !== undefined || parsed.mp !== undefined
          ? await accountStatus(deps, http)
          : denied('unconfigured'))
        : await saveAndProbe(deps, http, parsed.credentials)
      let outcome = base
      if (parsed.mp !== undefined) {
        const mpProbe = await fetchToken(http, parsed.mp)
        if (!mpProbe.ok) outcome = { ...outcome, mpReason: mpProbe.code }
      }
      return decorate(deps, outcome)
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
    async board(input = '') {
      const official = await deps.vault?.read()
      const mini = await deps.mpVault?.read()
      const works = await deps.works?.list?.() ?? []
      const cache = cacheFrom(deps.cache === undefined ? undefined : await deps.cache.read())
      const collected = await collectBoard({
        http,
        now: new Date(now()),
        refresh: wantsRefresh(input),
        ...(official !== undefined ? { official } : {}),
        ...(mini !== undefined ? { mini } : {}),
        works,
        cache,
      })
      if (deps.cache !== undefined) {
        try {
          await deps.cache.write(collected.cache)
        } catch {
          // The figures are still returned. The next open pulls again.
        }
      }
      return { status: 'ok', board: collected.report }
    },
  }
}

async function accountStatus(deps: WxDeps, http: WxHttp): Promise<AdapterOutcome> {
  const credentials = await deps.vault?.read()
  if (credentials === undefined) return denied('unconfigured')
  const probe = await probeDraftAccess(http, credentials)
  if (!probe.ok) return denied(probe.code, credentials, probe.detail)
  return ready(credentials)
}

async function saveAndProbe(deps: WxDeps, http: WxHttp, credentials: WxCredentials): Promise<AdapterOutcome> {
  if (deps.vault === undefined) return denied('unconfigured')
  await deps.vault.write(credentials)
  const probe = await probeDraftAccess(http, credentials)
  if (!probe.ok) return denied(probe.code, credentials, probe.detail)
  return ready(credentials)
}

async function decorate(deps: WxDeps, outcome: AdapterOutcome): Promise<AdapterOutcome> {
  const settings = await deps.settings?.read() ?? EMPTY_DRAFT_SETTINGS
  const mp = await deps.mpVault?.read()
  return {
    ...outcome,
    draftAuthor: settings.author,
    draftSourceUrl: settings.contentSourceUrl,
    openComment: settings.openComment,
    fansOnlyComment: settings.fansOnlyComment,
    ...(mp !== undefined ? { mpAppIdMask: maskTail(mp.appId), mpSecretMask: maskTail(mp.appSecret) } : {}),
  }
}

interface StartRequest {
  credentials?: WxCredentials
  settings?: WxDraftSettings
  settingsInvalid: boolean
  mp?: WxCredentials
}

function parseStart(input: string): StartRequest {
  let raw: unknown
  try {
    raw = JSON.parse(input) as unknown
  } catch {
    return { settingsInvalid: false }
  }
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return { settingsInvalid: false }
  const record = raw as Record<string, unknown>
  const credentials = credentialsFromInput(JSON.stringify({ appId: record.appId, appSecret: record.appSecret }))
  let settings: WxDraftSettings | undefined
  let settingsInvalid = false
  if (record.settings !== undefined) {
    const parsed = parseDraftSettings(record.settings)
    if (!parsed.ok) settingsInvalid = true
    else settings = parsed.settings
  }
  const mp = credentialsFromInput(JSON.stringify({ appId: record.mpAppId, appSecret: record.mpAppSecret }))
  return {
    ...(credentials !== undefined ? { credentials } : {}),
    ...(settings !== undefined ? { settings } : {}),
    settingsInvalid,
    ...(mp !== undefined ? { mp } : {}),
  }
}

function wantsRefresh(input: string): boolean {
  try {
    const raw = JSON.parse(input) as { refresh?: unknown }
    return raw !== null && typeof raw === 'object' && (raw as { refresh?: unknown }).refresh === true
  } catch {
    return false
  }
}

async function deliverDraft(deps: WxDeps, http: WxHttp, payload: string): Promise<AdapterOutcome> {
  let request: { workId?: unknown; pending?: unknown; cover?: unknown; contentSourceUrl?: unknown }
  try {
    request = JSON.parse(payload) as { workId?: unknown; pending?: unknown; cover?: unknown; contentSourceUrl?: unknown }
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
  const settings = await deps.settings?.read() ?? EMPTY_DRAFT_SETTINGS
  const override = typeof request.contentSourceUrl === 'string' ? request.contentSourceUrl : ''
  const sourceUrl = resolveSourceUrl(work, override, settings)
  const typed = normalizeSourceUrl(override)
  const drafting = typed.length > 0 ? withSourceUrl(work, typed) : work
  const credentials = await deps.vault?.read()
  if (credentials === undefined) return denied('unconfigured')
  const token = await fetchToken(http, credentials)
  if (!token.ok) return { ...denied(token.code, credentials, token.detail), work }
  const uploaded = await uploadCover(http, token.accessToken, cover)
  if (!uploaded.ok) return { ...denied(uploaded.code, credentials, uploaded.detail), work }
  const draft = await addDraft(http, token.accessToken, fields, uploaded.mediaId, {
    author: settings.author,
    contentSourceUrl: sourceUrl,
    openComment: settings.openComment,
    fansOnlyComment: settings.fansOnlyComment,
  })
  if (!draft.ok) return { ...denied(draft.code, credentials, draft.detail), work }
  let saved: Work
  try {
    saved = await deps.works.save(withDelivery(drafting, draft.draftId))
  } catch {
    return { status: 'failed', failure: 'failed', work }
  }
  return { status: 'ready', loggedIn: true, reason: 'ok', work: saved, ...masks(credentials) }
}

export const wxAdapter = createWxAdapter()
