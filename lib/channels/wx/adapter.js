/**
 * WeChat Official Account adapter.
 * Secrets are read from a vault. Search uses public web results and keeps only articles that open.
 */
import { withDelivery } from '../../shared/work.js';
import { articleFromHtml, noteFromArticle, searchPublicWeb, wechatUrlFromHref, } from './articles.js';
import { credentialsFromInput, maskTail } from './credentials.js';
import { addDraft, articleFields, coverFromPayload, uploadCover } from './draft.js';
import { createFetchHttp } from './http.js';
import { fetchToken, probeDraftAccess } from './probe.js';
function denied(code, credentials, detail) {
    return {
        status: code === 'unconfigured' ? 'unconfigured' : 'denied',
        loggedIn: false,
        reason: code,
        ...(detail !== undefined && detail.length > 0 ? { detail } : {}),
        ...masks(credentials),
    };
}
function masks(credentials) {
    if (credentials === undefined)
        return {};
    return { appIdMask: maskTail(credentials.appId), secretMask: maskTail(credentials.appSecret) };
}
function ready(credentials) {
    return { status: 'ready', loggedIn: true, reason: 'ok', ...masks(credentials) };
}
export function createWxAdapter(deps = {}) {
    const http = deps.http ?? createFetchHttp();
    const now = deps.now ?? (() => new Date().toISOString());
    const search = deps.search ?? (async (query) => searchPublicWeb(query, http));
    const open = deps.open ?? (async (url) => {
        if (wechatUrlFromHref(url) === undefined)
            return undefined;
        try {
            const response = await http.get(url);
            if (response.status >= 400)
                return undefined;
            return response.text;
        }
        catch {
            return undefined;
        }
    });
    return {
        async installStatus() {
            return { status: 'ready', installed: true };
        },
        async install() {
            return { status: 'ready', installed: true };
        },
        async loginStatus() {
            const credentials = await deps.vault?.read();
            if (credentials === undefined)
                return denied('unconfigured');
            const probe = await probeDraftAccess(http, credentials);
            if (!probe.ok)
                return denied(probe.code, credentials, probe.detail);
            return ready(credentials);
        },
        async startLogin(input = '') {
            const credentials = credentialsFromInput(input);
            if (credentials === undefined || deps.vault === undefined)
                return denied('unconfigured');
            await deps.vault.write(credentials);
            const probe = await probeDraftAccess(http, credentials);
            if (!probe.ok)
                return denied(probe.code, credentials, probe.detail);
            return ready(credentials);
        },
        async logout() {
            return denied('unconfigured');
        },
        async search(query) {
            const trimmed = query.trim();
            if (trimmed.length === 0)
                return { status: 'ok', notes: [] };
            let hits = [];
            try {
                hits = await search(trimmed);
            }
            catch {
                hits = [];
            }
            const notes = [];
            for (const hit of hits) {
                const url = wechatUrlFromHref(hit.url);
                if (url === undefined)
                    continue;
                let html;
                try {
                    html = await open(url);
                }
                catch {
                    html = undefined;
                }
                if (html === undefined)
                    continue;
                const article = articleFromHtml(url, html, now());
                if (article === undefined)
                    continue;
                notes.push(noteFromArticle(article));
            }
            return { status: 'ok', notes };
        },
        async read(sourceId) {
            const url = wechatUrlFromHref(sourceId);
            if (url === undefined)
                return { status: 'failed', failure: 'failed' };
            const html = await open(url);
            if (html === undefined)
                return { status: 'ok', notes: [] };
            const article = articleFromHtml(url, html, now());
            if (article === undefined)
                return { status: 'ok', notes: [] };
            return { status: 'ok', title: article.title, body: article.excerpt };
        },
        async deliver(payload) {
            return deliverDraft(deps, http, payload);
        },
    };
}
async function deliverDraft(deps, http, payload) {
    let request;
    try {
        request = JSON.parse(payload);
    }
    catch {
        return { status: 'failed', failure: 'failed' };
    }
    if (request.pending === true)
        return denied('pending');
    const cover = coverFromPayload(request.cover);
    if (cover === undefined)
        return denied('cover');
    if (typeof request.workId !== 'string' || deps.works === undefined)
        return { status: 'failed', failure: 'failed' };
    let work;
    try {
        work = await deps.works.read(request.workId);
    }
    catch {
        return { status: 'failed', failure: 'failed' };
    }
    if (work.channel !== 'wx')
        return { status: 'unavailable', reason: 'adapter-unavailable' };
    if (work.status !== '创作中')
        return { status: 'stopped', failure: 'failed', work };
    const fields = articleFields(work);
    if (fields === undefined)
        return denied('empty', undefined);
    const credentials = await deps.vault?.read();
    if (credentials === undefined)
        return denied('unconfigured');
    const token = await fetchToken(http, credentials);
    if (!token.ok)
        return { ...denied(token.code, credentials, token.detail), work };
    const uploaded = await uploadCover(http, token.accessToken, cover);
    if (!uploaded.ok)
        return { ...denied(uploaded.code, credentials, uploaded.detail), work };
    const draft = await addDraft(http, token.accessToken, fields, uploaded.mediaId);
    if (!draft.ok)
        return { ...denied(draft.code, credentials, draft.detail), work };
    let saved;
    try {
        saved = await deps.works.save(withDelivery(work, draft.draftId));
    }
    catch {
        return { status: 'failed', failure: 'failed', work };
    }
    return { status: 'ready', loggedIn: true, reason: 'ok', work: saved, ...masks(credentials) };
}
export const wxAdapter = createWxAdapter();
//# sourceMappingURL=adapter.js.map