/**
 * Two-step Xiaohongshu delivery. The first call only fills the form.
 * A submitted-but-unconfirmed result is stored as 待复核 and is not sent again.
 */

import type { AdapterOutcome, ChannelAdapter } from '../shared/adapter.js'
import { xhsAdapter } from '../modules/media/channels/xhs/adapter.js'
import { publishFields } from '../modules/media/channels/xhs/notes.js'
import type { WorkStore } from './store.js'
import { readWork } from './store.js'

function stopped(work: AdapterOutcome['work']): AdapterOutcome {
  return { status: 'stopped', failure: 'failed', ...(work !== undefined ? { work } : {}) }
}

export async function publishXhs(
  store: WorkStore,
  input: string,
  adapter: Pick<ChannelAdapter, 'deliver' | 'loginStatus'> = xhsAdapter,
): Promise<AdapterOutcome> {
  if (store.worksDir === undefined) return { status: 'failed', failure: 'failed' }
  let request: { workId?: unknown; phase?: unknown }
  try {
    request = JSON.parse(input) as { workId?: unknown; phase?: unknown }
  } catch {
    return { status: 'failed', failure: 'failed' }
  }
  if (typeof request.workId !== 'string' || (request.phase !== 'fill' && request.phase !== 'submit')) {
    return { status: 'failed', failure: 'failed' }
  }
  const work = await readWork(store.worksDir, request.workId)
  if (work.channel !== 'xhs') return { status: 'unavailable', reason: 'adapter-unavailable' }
  if (work.status === '待复核' || work.status === '已交付') return stopped(work)
  if (request.phase === 'fill' && work.status !== '创作中') return stopped(work)
  if (request.phase === 'submit' && work.status !== '待确认') return stopped(work)

  const fields = { ...publishFields(work), phase: request.phase }
  if (fields.title.length === 0 || fields.content.length === 0) {
    return { status: 'failed', failure: 'failed', work }
  }
  const outcome = await adapter.deliver(JSON.stringify(fields))
  if (outcome.failure === 'captcha' || outcome.failure === 'logged-out' || outcome.failure === 'not-installed') {
    return { ...outcome, work }
  }
  if (outcome.publish === 'submitted_unconfirmed') {
    return { ...outcome, work: await store.setStatus(work.id, '待复核') }
  }
  if (request.phase === 'fill' && outcome.publish === 'ready') {
    const next = await store.setStatus(work.id, '待确认')
    const login = await adapter.loginStatus()
    return {
      ...outcome,
      title: fields.title,
      body: fields.content,
      ...(login.nickname !== undefined ? { nickname: login.nickname } : {}),
      work: next,
    }
  }
  if (request.phase === 'submit' && outcome.publish === 'confirmed') {
    return { ...outcome, work: await store.setStatus(work.id, '已交付') }
  }
  return { ...outcome, work }
}
