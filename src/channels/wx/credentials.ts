/** AppID and AppSecret stay in the secret store. Callers only receive a mask. */

export interface WxCredentials {
  appId: string
  appSecret: string
}

/** Last four characters, or bullets alone when the value is shorter than that. */
export function maskTail(value: string): string {
  const trimmed = value.trim()
  if (trimmed.length <= 4) return '••••'
  return `••••${trimmed.slice(-4)}`
}

/** Accept a saved pair. Empty or whitespace values are refused before any probe. */
export function credentialsFromInput(input: string): WxCredentials | undefined {
  let raw: unknown
  try {
    raw = JSON.parse(input) as unknown
  } catch {
    return undefined
  }
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const record = raw as { appId?: unknown; appSecret?: unknown }
  if (typeof record.appId !== 'string' || typeof record.appSecret !== 'string') return undefined
  const appId = record.appId.trim()
  const appSecret = record.appSecret.trim()
  if (appId.length === 0 || appSecret.length === 0) return undefined
  if (appId.length > 64 || appSecret.length > 128) return undefined
  if (/\s/.test(appId) || /\s/.test(appSecret)) return undefined
  return { appId, appSecret }
}
