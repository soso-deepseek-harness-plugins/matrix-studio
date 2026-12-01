/**
 * Web client for the browser host and the Desktop shell.
 * One left-sidebar row opens the studio in the centre column. The panel is not
 * bound to a chat session, so it still mounts when no session is selected.
 */
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-api-gateway/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type { RemoteResult } from '@deepseek-ai/dsh-typert-protocol'
import type { AdapterOutcome } from '../shared/adapter.js'
import type { ChannelId } from '../shared/domain.js'
import type { AcceptOutcome, Selection, TurnResult } from '../shared/patch.js'
import type { Evidence, Patch, Work, WorkList } from '../shared/work.js'
import type { StudioApi } from './api.js'
import { StudioIcon } from './Icon.js'
import { en, NS, zh } from './locales.js'
import { studioRemote } from './remote.js'
import { StudioMain } from './Studio.js'
import './slots.js'

export const PANEL_ID = 'matrix-studio'

/**
 * Cordis services this plugin waits for before `apply`.
 * `remote.studio` is not in this list: `apply` mounts it, then a child context injects it.
 */
export const inject = ['slots', 'locale', 'remote'] as const

async function unwrap<T>(pending: Promise<RemoteResult<T>>): Promise<T> {
  const result = await pending
  if (result.ok !== true) throw new Error('matrix-studio remote failed')
  return result.value
}

/**
 * Register the sidebar row and the centre panel.
 * @param ctx - browser plugin context.
 */
export async function apply(ctx: Context): Promise<void> {
  await ctx.remote.$mount(studioRemote)
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'matrix-studio: dictionaries')
  const t = ctx.locale.bind(NS)
  ctx.inject(['remote.studio'], (studioCtx) => {
    const api: StudioApi = {
      listWorks: () => unwrap(studioCtx.remote.studio.listWorks()),
      createWork: (channel: ChannelId, accountId?: string) => (
        unwrap<Work>(studioCtx.remote.studio.createWork(channel, accountId ?? ''))
      ),
      ensureSession: (workId: string) => unwrap<Work>(studioCtx.remote.studio.ensureSession(workId)),
      addEvidence: (workId: string, evidence: Evidence) => (
        unwrap<Work>(studioCtx.remote.studio.addEvidence(workId, evidence))
      ),
      renameWork: (workId: string, title: string) => (
        unwrap<Work>(studioCtx.remote.studio.renameWork(workId, title))
      ),
      deleteWork: async (workId: string) => {
        await unwrap(studioCtx.remote.studio.deleteWork(workId))
      },
      acceptPatch: (workId: string, patch: Patch) => (
        unwrap<AcceptOutcome>(studioCtx.remote.studio.acceptPatch(workId, patch))
      ),
      completeTurn: (workId: string, text: string, selection: Selection | undefined) => (
        unwrap<TurnResult>(studioCtx.remote.studio.completeTurn(workId, text, selection ?? null))
      ),
      callAdapter: (channel, method, input = '') => (
        unwrap<AdapterOutcome>(studioCtx.remote.studio.callAdapter(channel, method, input))
      ),
    }
    studioCtx.slots.inject('sidebar.panellist', () => studioCtx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 40,
      locale: NS,
      label: () => t('panel'),
    }, StudioIcon))
    studioCtx.slots.inject('main', () => studioCtx.slots.register({
      name: 'main',
      key: PANEL_ID,
      locale: NS,
      inject: (): StudioApi => api,
    }, StudioMain))
  })
}

export type { WorkList }
