/**
 * Defaults applied when a work is written into the official draft box.
 * These are not secrets. An empty source URL means the draft field stays blank.
 */

export interface WxDraftSettings {
  author: string
  contentSourceUrl: string
  openComment: boolean
  fansOnlyComment: boolean
}

export const EMPTY_DRAFT_SETTINGS: WxDraftSettings = {
  author: '',
  contentSourceUrl: '',
  openComment: false,
  fansOnlyComment: false,
}

const AUTHOR_MAX = 16
const URL_MAX = 200

/** Keep an http(s) URL. Anything else becomes empty so the draft field is omitted. */
export function normalizeSourceUrl(value: string): string {
  const trimmed = value.trim()
  if (trimmed.length === 0 || trimmed.length > URL_MAX) return ''
  if (!/^https?:\/\//i.test(trimmed)) return ''
  if (/\s/.test(trimmed)) return ''
  return trimmed
}

/**
 * Read a settings object from a login payload.
 * A non-empty source URL that is not http(s) is refused so it is not stored.
 */
export function parseDraftSettings(value: unknown): { ok: true; settings: WxDraftSettings } | { ok: false } {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return { ok: false }
  const raw = value as Record<string, unknown>
  const author = typeof raw.author === 'string' ? raw.author.trim().slice(0, AUTHOR_MAX) : ''
  const rawUrl = typeof raw.contentSourceUrl === 'string' ? raw.contentSourceUrl.trim() : ''
  if (rawUrl.length > 0 && normalizeSourceUrl(rawUrl).length === 0) return { ok: false }
  const openComment = raw.openComment === true
  return {
    ok: true,
    settings: {
      author,
      contentSourceUrl: normalizeSourceUrl(rawUrl),
      openComment,
      fansOnlyComment: openComment && raw.fansOnlyComment === true,
    },
  }
}

/** A stored file. Missing or foreign fields fall back to the empty defaults. */
export function settingsFromFile(value: unknown): WxDraftSettings {
  const parsed = parseDraftSettings(value)
  return parsed.ok ? parsed.settings : EMPTY_DRAFT_SETTINGS
}
