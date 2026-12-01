/**
 * Xiaohongshu adapter. The five capability methods plus install, QR login, and logout
 * all go through xiaohongshu-skill. Pages never see the command lines.
 */

import { unavailable, type AdapterOutcome, type ChannelAdapter } from '../../../../shared/adapter.js'
import { createProcessCli, type RunningCommand, type XhsCli } from './cli.js'
import {
  classifyOutput,
  extractJson,
  loginName,
  mapPublishStatus,
  notesFromSearch,
  publishArgs,
  searchArgs,
  type PublishRequest,
} from './notes.js'

function failureOutcome(failure: NonNullable<AdapterOutcome['failure']>, runtime?: string): AdapterOutcome {
  return {
    status: failure,
    failure,
    ...(runtime !== undefined ? { runtime } : {}),
  }
}

function fromOutput(output: { code: number | null; stdout: string; stderr: string; errorCode?: string }): {
  parsed: unknown
  failure: ReturnType<typeof classifyOutput>
} {
  const parsed = extractJson(output.stdout)
  return { parsed, failure: classifyOutput(output, parsed) }
}

export function createXhsAdapter(cli: XhsCli): ChannelAdapter {
  let login: RunningCommand | undefined

  function stopLogin(): void {
    login?.stop()
    login = undefined
  }

  return {
    async installStatus() {
      const probe = await cli.probe()
      if (!probe.installed) return { status: 'not-installed', failure: 'not-installed', installed: false, ...(probe.runtime !== undefined ? { runtime: probe.runtime } : {}) }
      return { status: 'installed', installed: true }
    },
    async loginStatus() {
      const output = await cli.run(['check-login'])
      const { parsed, failure } = fromOutput(output)
      if (failure !== undefined) {
        return { ...failureOutcome(failure.failure, failure.runtime), loggedIn: false }
      }
      const account = loginName(parsed)
      return {
        status: account.loggedIn ? 'logged-in' : 'logged-out',
        loggedIn: account.loggedIn,
        ...(account.nickname !== undefined ? { nickname: account.nickname } : {}),
      }
    },
    async search(query) {
      const probe = await cli.probe()
      if (!probe.installed) return failureOutcome('not-installed', probe.runtime)
      const output = await cli.run(searchArgs(query))
      const { parsed, failure } = fromOutput(output)
      if (failure !== undefined) return failureOutcome(failure.failure, failure.runtime)
      return { status: 'ok', notes: notesFromSearch(parsed) }
    },
    async read(sourceId) {
      const [id, token] = sourceId.split('\n')
      if (id === undefined || id.length === 0 || token === undefined || token.length === 0) {
        return failureOutcome('failed')
      }
      const output = await cli.run(['feed', id, token])
      const { parsed, failure } = fromOutput(output)
      if (failure !== undefined) return failureOutcome(failure.failure, failure.runtime)
      const body = readExcerpt(parsed)
      return { status: 'ok', ...(body !== undefined ? { body } : {}) }
    },
    async deliver(payload) {
      const request = parsePublish(payload)
      if (request === undefined) return failureOutcome('failed')
      const output = await cli.run(publishArgs(request))
      const { parsed, failure } = fromOutput(output)
      const publish = mapPublishStatus(parsed)
      if (failure?.failure === 'captcha' || failure?.failure === 'logged-out' || failure?.failure === 'not-installed') {
        return { ...failureOutcome(failure.failure, failure.runtime), ...(publish !== undefined ? { publish } : {}) }
      }
      if (publish === undefined || publish === 'failed' || failure !== undefined) {
        return { status: 'failed', failure: 'failed', publish: 'failed' }
      }
      return {
        status: publish,
        publish,
        title: request.title,
        body: request.content,
      }
    },
    async install() {
      const output = await cli.install()
      if (output.errorCode === 'ENOENT' || output.code !== 0) {
        return failureOutcome('not-installed', output.runtime ?? 'xiaohongshu-skill')
      }
      const probe = await cli.probe()
      if (!probe.installed) return failureOutcome('not-installed', probe.runtime ?? output.runtime)
      return { status: 'installed', installed: true }
    },
    async startLogin(action = '') {
      if (action === 'cancel') {
        stopLogin()
        return { status: 'timeout' }
      }
      stopLogin()
      const running = cli.start(['qrcode', '--headless=false'])
      login = running
      const found = await running.waitForQr(20_000)
      if (found.path !== undefined) {
        const qrImage = await cli.readQr(found.path)
        if (qrImage === undefined) {
          stopLogin()
          return failureOutcome('failed')
        }
        return { status: 'qr', qrImage }
      }
      if (found.output !== undefined) {
        const { parsed, failure } = fromOutput(found.output)
        const account = loginName(parsed)
        if (account.loggedIn || (parsed !== null && typeof parsed === 'object' && (parsed as { status?: unknown }).status === 'logged_in')) {
          stopLogin()
          return {
            status: 'logged-in',
            loggedIn: true,
            ...(account.nickname !== undefined ? { nickname: account.nickname } : {}),
          }
        }
        if (failure?.failure === 'captcha' || failure?.failure === 'logged-out' || failure?.failure === 'not-installed') {
          stopLogin()
          return failureOutcome(failure.failure, failure.runtime)
        }
        const status = parsed !== null && typeof parsed === 'object' ? (parsed as { status?: unknown }).status : undefined
        if (status === 'timeout') {
          stopLogin()
          return { status: 'timeout' }
        }
      }
      stopLogin()
      return { status: 'timeout' }
    },
    async logout() {
      stopLogin()
      const output = await cli.run(['logout'])
      const { failure } = fromOutput(output)
      if (failure?.failure === 'not-installed') return failureOutcome('not-installed', failure.runtime)
      return { status: 'logged-out', loggedIn: false }
    },
    async board() {
      return unavailable()
    },
  }
}

function parsePublish(payload: string): PublishRequest | undefined {
  let raw: unknown
  try {
    raw = JSON.parse(payload) as unknown
  } catch {
    return undefined
  }
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const record = raw as Record<string, unknown>
  if (record.phase !== 'fill' && record.phase !== 'submit') return undefined
  if (typeof record.title !== 'string' || typeof record.content !== 'string') return undefined
  return {
    phase: record.phase,
    title: record.title,
    content: record.content,
    ...(typeof record.tags === 'string' && record.tags.length > 0 ? { tags: record.tags } : {}),
    ...(typeof record.images === 'string' && record.images.length > 0 ? { images: record.images } : {}),
  }
}

function readExcerpt(payload: unknown): string | undefined {
  if (payload === null || typeof payload !== 'object') return undefined
  const raw = payload as Record<string, unknown>
  for (const key of ['desc', 'content', 'title']) {
    const value = raw[key]
    if (typeof value === 'string' && value.trim().length > 0) return value.trim()
  }
  return undefined
}

export const xhsAdapter = createXhsAdapter(createProcessCli())
