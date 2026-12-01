/**
 * WeChat Official Account adapter.
 * Secrets are read from a vault. Search uses public web results and keeps only articles that open.
 */
import { withDelivery } from '../../../../shared/work.js';
import { cacheFrom, collectBoard } from './board.js';
import { articleFromHtml, noteFromArticle, searchPublicWeb, wechatUrlFromHref, } from './articles.js';
import { credentialsFromInput, maskTail } from './credentials.js';
import { addDraft, articleFields, coverFromPayload, resolveSourceUrl, uploadCover, withSourceUrl } from './draft.js';
import { createFetchHttp } from './http.js';
import { fetchToken, probeDraftAccess } from './probe.js';
import { EMPTY_DRAFT_SETTINGS, mergeDraftSettings, normalizeSourceUrl } from './settings.js';
/** A silent WeChat call must not hide an account that is already on disk. */
const PROBE_LIMIT_MS = 8_000;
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
        async loginStatus(input = '') {
            if (deps.accounts !== undefined)
                return accountDirectoryStatus(deps, http, input);
            return decorate(deps, await accountStatus(deps, http));
        },
        async startLogin(input = '') {
            if (deps.accounts !== undefined)
                return startDirectory(deps, http, input);
            const parsed = parseStart(input);
            if (parsed.settings !== undefined) {
                const current = deps.settings !== undefined ? await deps.settings.read() : EMPTY_DRAFT_SETTINGS;
                const merged = mergeDraftSettings(current, parsed.settings);
                if (!merged.ok) {
                    const existing = await deps.vault?.read();
                    return decorate(deps, denied('source-url', existing));
                }
                if (deps.settings !== undefined)
                    await deps.settings.write(merged.settings);
            }
            if (parsed.clearCredentials && deps.vault?.clear !== undefined)
                await deps.vault.clear();
            if (parsed.clearMp && deps.mpVault?.clear !== undefined)
                await deps.mpVault.clear();
            if (parsed.mp !== undefined && deps.mpVault !== undefined)
                await deps.mpVault.write(parsed.mp);
            const base = parsed.credentials === undefined || deps.vault === undefined
                ? await accountStatus(deps, http)
                : await saveAndProbe(deps, http, parsed.credentials);
            let outcome = base;
            if (parsed.mp !== undefined) {
                const mpProbe = await within(fetchToken(http, parsed.mp), probeLimit(deps));
                if (mpProbe === undefined || !mpProbe.ok)
                    outcome = { ...outcome, mpReason: mpProbe === undefined ? 'network' : mpProbe.code };
            }
            return decorate(deps, outcome);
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
        async board(input = '') {
            if (deps.accounts !== undefined)
                return boardForAccounts(deps, http, now, input);
            const official = await deps.vault?.read();
            const mini = await deps.mpVault?.read();
            const works = await deps.works?.list?.() ?? [];
            const cache = cacheFrom(deps.cache === undefined ? undefined : await deps.cache.read());
            const collected = await collectBoard({
                http,
                now: new Date(now()),
                refresh: wantsRefresh(input),
                ...(official !== undefined ? { official } : {}),
                ...(mini !== undefined ? { mini } : {}),
                works,
                cache,
            });
            if (deps.cache !== undefined) {
                try {
                    await deps.cache.write(collected.cache);
                }
                catch {
                    // The figures are still returned. The next open pulls again.
                }
            }
            return { status: 'ok', board: collected.report };
        },
    };
}
function probeLimit(deps) {
    return deps.probeTimeoutMs ?? PROBE_LIMIT_MS;
}
/** Resolve `work`, or undefined when it is still pending after the limit. */
function within(work, timeoutMs) {
    let timer;
    const timeout = new Promise(resolve => {
        timer = setTimeout(() => { resolve(undefined); }, timeoutMs);
    });
    return Promise.race([work, timeout]).finally(() => {
        if (timer !== undefined)
            clearTimeout(timer);
    });
}
async function accountStatus(deps, http) {
    const credentials = await deps.vault?.read();
    if (credentials === undefined)
        return denied('unconfigured');
    const probe = await within(probeDraftAccess(http, credentials), probeLimit(deps));
    if (probe === undefined)
        return denied('network', credentials);
    if (!probe.ok)
        return denied(probe.code, credentials, probe.detail);
    return ready(credentials);
}
async function saveAndProbe(deps, http, credentials) {
    if (deps.vault === undefined)
        return denied('unconfigured');
    await deps.vault.write(credentials);
    const probe = await within(probeDraftAccess(http, credentials), probeLimit(deps));
    if (probe === undefined)
        return denied('network', credentials);
    if (!probe.ok)
        return denied(probe.code, credentials, probe.detail);
    return ready(credentials);
}
async function decorate(deps, outcome) {
    const settings = await deps.settings?.read() ?? EMPTY_DRAFT_SETTINGS;
    const mp = await deps.mpVault?.read();
    return {
        ...outcome,
        draftAuthor: settings.author,
        draftSourceUrl: settings.contentSourceUrl,
        openComment: settings.openComment,
        fansOnlyComment: settings.fansOnlyComment,
        ...(mp !== undefined ? { mpAppIdMask: maskTail(mp.appId), mpSecretMask: maskTail(mp.appSecret) } : {}),
    };
}
function parseStart(input) {
    const empty = { clearCredentials: false, clearMp: false };
    let raw;
    try {
        raw = JSON.parse(input);
    }
    catch {
        return empty;
    }
    if (raw === null || typeof raw !== 'object' || Array.isArray(raw))
        return empty;
    const record = raw;
    const credentials = credentialsFromInput(JSON.stringify({ appId: record.appId, appSecret: record.appSecret }));
    const mp = credentialsFromInput(JSON.stringify({ appId: record.mpAppId, appSecret: record.mpAppSecret }));
    const settings = record.settings !== undefined && record.settings !== null && typeof record.settings === 'object' && !Array.isArray(record.settings)
        ? record.settings
        : undefined;
    return {
        ...(credentials !== undefined ? { credentials } : {}),
        ...(settings !== undefined ? { settings } : {}),
        ...(mp !== undefined ? { mp } : {}),
        clearCredentials: record.clearCredentials === true && credentials === undefined,
        clearMp: record.clearMp === true && mp === undefined,
    };
}
function wantsRefresh(input) {
    try {
        const raw = JSON.parse(input);
        return raw !== null && typeof raw === 'object' && raw.refresh === true;
    }
    catch {
        return false;
    }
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
    const resolved = await credentialsForDelivery(deps, work);
    if (resolved.missingAccount)
        return { status: 'failed', failure: 'failed', work };
    const settings = resolved.settings;
    const override = typeof request.contentSourceUrl === 'string' ? request.contentSourceUrl : '';
    const sourceUrl = resolveSourceUrl(work, override, settings);
    const typed = normalizeSourceUrl(override);
    const drafting = typed.length > 0 ? withSourceUrl(work, typed) : work;
    const credentials = resolved.credentials;
    if (credentials === undefined)
        return denied('unconfigured');
    const token = await fetchToken(http, credentials);
    if (!token.ok)
        return { ...denied(token.code, credentials, token.detail), work };
    const uploaded = await uploadCover(http, token.accessToken, cover);
    if (!uploaded.ok)
        return { ...denied(uploaded.code, credentials, uploaded.detail), work };
    const draft = await addDraft(http, token.accessToken, fields, uploaded.mediaId, {
        author: settings.author,
        contentSourceUrl: sourceUrl,
        openComment: settings.openComment,
        fansOnlyComment: settings.fansOnlyComment,
    });
    if (!draft.ok)
        return { ...denied(draft.code, credentials, draft.detail), work };
    let saved;
    try {
        saved = await deps.works.save(withDelivery(drafting, draft.draftId));
    }
    catch {
        return { status: 'failed', failure: 'failed', work };
    }
    return { status: 'ready', loggedIn: true, reason: 'ok', work: saved, ...masks(credentials) };
}
async function credentialsForDelivery(deps, work) {
    if (deps.accounts === undefined) {
        return {
            credentials: await deps.vault?.read(),
            settings: await deps.settings?.read() ?? EMPTY_DRAFT_SETTINGS,
            missingAccount: false,
        };
    }
    if (work.accountId === undefined)
        return { settings: EMPTY_DRAFT_SETTINGS, missingAccount: true };
    const accounts = await deps.accounts.list();
    const account = accounts.find(item => item.id === work.accountId);
    return {
        credentials: await deps.accounts.read(work.accountId),
        settings: account?.settings ?? EMPTY_DRAFT_SETTINGS,
        missingAccount: false,
    };
}
async function accountDirectoryStatus(deps, http, input) {
    const directory = deps.accounts;
    if (directory === undefined)
        return denied('unconfigured');
    const accounts = await directory.list();
    const requested = readAccountId(input);
    const active = accounts.find(item => item.id === requested) ?? accounts[0];
    const base = await probeAccount(deps, http, active);
    return withRoster(await decorateMini(deps, base), accounts, active);
}
async function probeAccount(deps, http, account) {
    if (account === undefined || deps.accounts === undefined)
        return denied('unconfigured');
    const credentials = await deps.accounts.read(account.id);
    if (credentials === undefined)
        return denied('unconfigured');
    const probe = await within(probeDraftAccess(http, credentials), probeLimit(deps));
    if (probe === undefined)
        return denied('network', credentials);
    if (!probe.ok)
        return denied(probe.code, credentials, probe.detail);
    return ready(credentials);
}
function withRoster(base, accounts, active) {
    const summary = accounts.map(account => ({
        id: account.id,
        label: account.label,
        appIdMask: maskTail(account.appId),
        workCount: account.workCount,
    }));
    const settings = active?.settings ?? EMPTY_DRAFT_SETTINGS;
    return {
        ...base,
        accounts: summary,
        ...(active !== undefined ? { accountId: active.id } : {}),
        draftAuthor: settings.author,
        draftSourceUrl: settings.contentSourceUrl,
        openComment: settings.openComment,
        fansOnlyComment: settings.fansOnlyComment,
    };
}
async function startDirectory(deps, http, input) {
    const directory = deps.accounts;
    if (directory === undefined)
        return denied('unconfigured');
    const op = readOp(input);
    if (op === 'create')
        return createAccount(deps, http, input);
    if (op === 'update')
        return updateAccount(deps, http, input);
    if (op === 'remove')
        return removeAccount(deps, http, input);
    if (op === 'save-mini')
        return saveMini(deps, http, input);
    return legacyAccountWrite(deps, http, input);
}
async function createAccount(deps, http, input) {
    const directory = deps.accounts;
    if (directory === undefined)
        return denied('unconfigured');
    const record = readRecord(input);
    const label = typeof record.label === 'string' ? record.label : '';
    const credentials = credentialsFromInput(JSON.stringify({ appId: record.appId, appSecret: record.appSecret }));
    if (credentials === undefined)
        return finishDirectory(deps, denied('unconfigured'));
    const created = await directory.create(label, credentials);
    if (!created.ok)
        return finishDirectory(deps, denied(created.reason === 'duplicate' ? 'duplicate' : 'unconfigured'));
    const accounts = await directory.list();
    const active = accounts.find(item => item.id === created.id);
    const base = await probeAccount(deps, http, active);
    return applyMini(deps, http, record, withRoster(base, accounts, active));
}
async function updateAccount(deps, http, input) {
    const directory = deps.accounts;
    if (directory === undefined)
        return denied('unconfigured');
    const record = readRecord(input);
    const accountId = typeof record.accountId === 'string' ? record.accountId : '';
    const patch = {};
    if (typeof record.label === 'string')
        patch.label = record.label;
    if (typeof record.appId === 'string' && record.appId.trim().length > 0)
        patch.appId = record.appId.trim();
    if (typeof record.appSecret === 'string' && record.appSecret.trim().length > 0)
        patch.appSecret = record.appSecret.trim();
    if (isRecord(record.settings))
        patch.settings = record.settings;
    const updated = await directory.update(accountId, patch);
    if (!updated.ok) {
        const reason = updated.reason === 'source-url' ? 'source-url' : updated.reason === 'duplicate' ? 'duplicate' : 'unconfigured';
        return finishDirectory(deps, denied(reason), accountId);
    }
    if (record.clearCredentials === true)
        await directory.clearSecret(accountId);
    return finishDirectory(deps, await probeListed(deps, http, accountId), accountId);
}
async function removeAccount(deps, http, input) {
    const directory = deps.accounts;
    if (directory === undefined)
        return denied('unconfigured');
    const accountId = readAccountId(input) ?? '';
    const removed = await directory.remove(accountId);
    if (removed === 'has-works')
        return finishDirectory(deps, denied('has-works'), accountId);
    return finishDirectory(deps, denied('unconfigured'));
}
async function saveMini(deps, http, input) {
    const record = readRecord(input);
    const accountId = readAccountId(input);
    if (record.clearMp === true && deps.mpVault?.clear !== undefined)
        await deps.mpVault.clear();
    const mp = credentialsFromInput(JSON.stringify({ appId: record.mpAppId, appSecret: record.mpAppSecret }));
    let mpReason;
    if (mp !== undefined && deps.mpVault !== undefined) {
        await deps.mpVault.write(mp);
        const mpProbe = await within(fetchToken(http, mp), probeLimit(deps));
        if (mpProbe === undefined || !mpProbe.ok)
            mpReason = mpProbe === undefined ? 'network' : mpProbe.code;
    }
    const status = await finishDirectory(deps, await probeListed(deps, http, accountId), accountId);
    return mpReason !== undefined ? { ...status, mpReason } : status;
}
/** A startLogin body with no op reports the current account and does not write. */
async function legacyAccountWrite(deps, http, input) {
    const requested = readAccountId(input);
    return finishDirectory(deps, await probeListed(deps, http, requested), requested);
}
async function applyMini(deps, http, record, outcome) {
    if (record.clearMp === true && deps.mpVault?.clear !== undefined)
        await deps.mpVault.clear();
    const mp = credentialsFromInput(JSON.stringify({ appId: record.mpAppId, appSecret: record.mpAppSecret }));
    if (mp !== undefined && deps.mpVault !== undefined) {
        await deps.mpVault.write(mp);
        const mpProbe = await within(fetchToken(http, mp), probeLimit(deps));
        if (mpProbe === undefined || !mpProbe.ok)
            return { ...outcome, mpReason: mpProbe === undefined ? 'network' : mpProbe.code };
    }
    return outcome;
}
async function finishDirectory(deps, base, accountId) {
    const directory = deps.accounts;
    if (directory === undefined)
        return base;
    const accounts = await directory.list();
    const active = accounts.find(item => item.id === accountId) ?? accounts[0];
    return withRoster(await decorateMini(deps, base), accounts, active);
}
async function probeListed(deps, http, accountId) {
    const accounts = await deps.accounts?.list() ?? [];
    const active = accounts.find(item => item.id === accountId) ?? accounts[0];
    return probeAccount(deps, http, active);
}
async function decorateMini(deps, outcome) {
    const mp = await deps.mpVault?.read();
    return {
        ...outcome,
        ...(mp !== undefined ? { mpAppIdMask: maskTail(mp.appId), mpSecretMask: maskTail(mp.appSecret) } : {}),
    };
}
async function boardForAccounts(deps, http, now, input) {
    const directory = deps.accounts;
    if (directory === undefined)
        return { status: 'ok' };
    const accounts = await directory.list();
    const requested = readAccountId(input);
    const active = requested !== undefined ? accounts.find(item => item.id === requested) : accounts[0];
    const accountId = active?.id ?? requested ?? '';
    const official = active !== undefined ? await directory.read(active.id) : undefined;
    const mini = await deps.mpVault?.read();
    const works = await deps.works?.list?.() ?? [];
    const cache = cacheFrom(deps.cache === undefined ? undefined : await deps.cache.read());
    const collected = await collectBoard({
        http,
        now: new Date(now()),
        refresh: wantsRefresh(input),
        accountId,
        ...(official !== undefined ? { official } : {}),
        ...(mini !== undefined ? { mini } : {}),
        works,
        cache,
    });
    if (deps.cache !== undefined) {
        try {
            await deps.cache.write(collected.cache);
        }
        catch {
            // The figures are still returned. The next open pulls again.
        }
    }
    return { status: 'ok', board: collected.report, ...(active !== undefined ? { accountId: active.id } : {}) };
}
function readOp(input) {
    const record = readRecord(input);
    return typeof record.op === 'string' ? record.op : undefined;
}
function readAccountId(input) {
    const record = readRecord(input);
    return typeof record.accountId === 'string' && record.accountId.length > 0 ? record.accountId : undefined;
}
function readRecord(input) {
    try {
        const raw = JSON.parse(input);
        return isRecord(raw) ? raw : {};
    }
    catch {
        return {};
    }
}
function isRecord(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}
export const wxAdapter = createWxAdapter();
//# sourceMappingURL=adapter.js.map