/**
 * Draft write uploads the user's cover, then adds one draft.
 * No cover means no request. The draft id is the only value kept on the work.
 */

import type { Work } from '../../shared/work.js'
import { parseJson, type WxHttp } from './http.js'
import { explainWechatError, type ProbeCode } from './probe.js'

const ADD_MATERIAL_URL = 'https://api.weixin.qq.com/cgi-bin/material/add_material'
const ADD_DRAFT_URL = 'https://api.weixin.qq.com/cgi-bin/draft/add'

export interface CoverBytes {
  filename: string
  mime: string
  bytes: Uint8Array
}

export interface DraftFields {
  title: string
  digest: string
  content: string
}

export type DraftFailure = { ok: false; code: ProbeCode | 'cover' | 'empty'; detail?: string }

export function articleFields(work: Work): DraftFields | undefined {
  const title = (work.blocks.find(block => block.kind === 'title')?.text ?? work.title).trim()
  const digest = (work.blocks.find(block => block.kind === 'digest')?.text ?? '').trim()
  const paragraphs = work.blocks
    .filter(block => block.kind === 'paragraph')
    .map(block => block.text.trim())
    .filter(text => text.length > 0)
  if (title.length === 0 || paragraphs.length === 0) return undefined
  return {
    title,
    digest,
    content: paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join(''),
  }
}

export function coverFromPayload(value: unknown): CoverBytes | undefined {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined
  const raw = value as { filename?: unknown; mime?: unknown; base64?: unknown }
  if (raw.mime !== 'image/jpeg' && raw.mime !== 'image/png') return undefined
  if (typeof raw.base64 !== 'string' || raw.base64.length === 0) return undefined
  if (typeof raw.filename !== 'string' || raw.filename.trim().length === 0) return undefined
  const bytes = Buffer.from(raw.base64, 'base64')
  if (bytes.length === 0 || bytes.length > 2_000_000) return undefined
  const filename = raw.filename.trim().replace(/[^\w.-]+/g, '')
  return {
    filename: filename.length > 0 ? filename.slice(0, 80) : 'cover.jpg',
    mime: raw.mime,
    bytes,
  }
}

export async function uploadCover(
  http: WxHttp,
  accessToken: string,
  cover: CoverBytes,
): Promise<{ ok: true; mediaId: string } | DraftFailure> {
  const form = new FormData()
  form.append('media', new Blob([Buffer.from(cover.bytes)], { type: cover.mime }), cover.filename)
  let body: unknown
  try {
    const response = await http.postForm(
      `${ADD_MATERIAL_URL}?access_token=${encodeURIComponent(accessToken)}&type=image`,
      form,
    )
    body = parseJson(response.text)
  } catch {
    return { ok: false, code: 'network' }
  }
  return mediaIdFrom(body)
}

export async function addDraft(
  http: WxHttp,
  accessToken: string,
  fields: DraftFields,
  thumbMediaId: string,
): Promise<{ ok: true; draftId: string } | DraftFailure> {
  const payload = {
    articles: [{
      article_type: 'news',
      title: fields.title,
      digest: fields.digest,
      content: fields.content,
      content_source_url: '',
      thumb_media_id: thumbMediaId,
      need_open_comment: 0,
      only_fans_can_comment: 0,
    }],
  }
  let body: unknown
  try {
    const response = await http.postJson(
      `${ADD_DRAFT_URL}?access_token=${encodeURIComponent(accessToken)}`,
      payload,
    )
    body = parseJson(response.text)
  } catch {
    return { ok: false, code: 'network' }
  }
  return mediaIdFrom(body)
}

function mediaIdFrom(body: unknown): { ok: true; mediaId: string; draftId: string } | DraftFailure {
  const record = asRecord(body)
  const mediaId = typeof record?.media_id === 'string' ? record.media_id.trim() : ''
  const errcode = typeof record?.errcode === 'number' ? record.errcode : undefined
  if (mediaId.length > 0 && (errcode === undefined || errcode === 0)) {
    return { ok: true, mediaId, draftId: mediaId }
  }
  if (record === undefined) return { ok: false, code: 'network' }
  const errmsg = typeof record.errmsg === 'string' ? record.errmsg : ''
  const explained = explainWechatError(errcode ?? -1, errmsg)
  return { ok: false, ...explained }
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined
  return value as Record<string, unknown>
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
