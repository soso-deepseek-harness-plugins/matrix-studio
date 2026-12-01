import { StudioIcon } from './Icon.js';
import { en, NS, zh } from './locales.js';
import { studioRemote } from './remote.js';
import { StudioMain } from './Studio.js';
import './slots.js';
export const PANEL_ID = 'matrix-studio';
/**
 * Cordis services this plugin waits for before `apply`.
 * `remote.studio` is not in this list: `apply` mounts it, then a child context injects it.
 */
export const inject = ['slots', 'locale', 'remote'];
async function unwrap(pending) {
    const result = await pending;
    if (result.ok !== true)
        throw new Error('matrix-studio remote failed');
    return result.value;
}
/**
 * Register the sidebar row and the centre panel.
 * @param ctx - browser plugin context.
 */
export async function apply(ctx) {
    await ctx.remote.$mount(studioRemote);
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'matrix-studio: dictionaries');
    const t = ctx.locale.bind(NS);
    ctx.inject(['remote.studio'], (studioCtx) => {
        const api = {
            listWorks: () => unwrap(studioCtx.remote.studio.listWorks()),
            createWork: (channel, accountId) => (unwrap(studioCtx.remote.studio.createWork(channel, accountId ?? ''))),
            ensureSession: (workId) => unwrap(studioCtx.remote.studio.ensureSession(workId)),
            addEvidence: (workId, evidence) => (unwrap(studioCtx.remote.studio.addEvidence(workId, evidence))),
            renameWork: (workId, title) => (unwrap(studioCtx.remote.studio.renameWork(workId, title))),
            deleteWork: async (workId) => {
                await unwrap(studioCtx.remote.studio.deleteWork(workId));
            },
            acceptPatch: (workId, patch) => (unwrap(studioCtx.remote.studio.acceptPatch(workId, patch))),
            completeTurn: (workId, text, selection) => (unwrap(studioCtx.remote.studio.completeTurn(workId, text, selection ?? null))),
            callAdapter: (channel, method, input = '') => (unwrap(studioCtx.remote.studio.callAdapter(channel, method, input))),
        };
        studioCtx.slots.inject('sidebar.panellist', () => studioCtx.slots.register({
            name: 'sidebar.panellist',
            id: PANEL_ID,
            order: 40,
            locale: NS,
            label: () => t('panel'),
        }, StudioIcon));
        studioCtx.slots.inject('main', () => studioCtx.slots.register({
            name: 'main',
            key: PANEL_ID,
            locale: NS,
            inject: () => api,
        }, StudioMain));
    });
}
//# sourceMappingURL=index.js.map