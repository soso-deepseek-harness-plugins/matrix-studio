import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Centre-column shell. It does not read a chat session: the left-sidebar row
 * opens this panel on its own. Config and discover are page state, not work state.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { evidenceFromArticle } from '../channels/wx/articles.js';
import { evidenceFromNote, sortByEngagement } from '../channels/xhs/notes.js';
import { domains } from '../shared/domain.js';
import { createWorkId, WORK_TITLE_MAX } from '../shared/work.js';
import { CreationCanvas } from './canvas.js';
import { Glyph } from './glyphs.js';
import { StudioIcon } from './Icon.js';
import { layoutForWidth } from './layout.js';
import { ensureStyles } from './styles.js';
const DOMAIN_LABEL = {
    media: 'domainMedia',
    commerce: 'domainCommerce',
    office: 'domainOffice',
    stock: 'domainStock',
};
const CHANNEL_LABEL = {
    xhs: 'channelXhs',
    wx: 'channelWx',
};
const PAGE_LABEL = {
    config: 'pageConfig',
    discover: 'pageDiscover',
    create: 'pageCreate',
};
const DOMAIN_GLYPH = {
    media: 'media',
    commerce: 'commerce',
    office: 'office',
    stock: 'stock',
};
const CHANNEL_GLYPH = {
    xhs: 'xhs',
    wx: 'wx',
};
const PAGE_GLYPH = {
    config: 'config',
    discover: 'discover',
    create: 'create',
};
const STATUS_LABEL = {
    创作中: 'statusDrafting',
    待确认: 'statusPending',
    已交付: 'statusDelivered',
    待复核: 'statusReview',
};
/** Centre page. The slot passes locale `t` and the remote methods; a session id is not required. */
export function StudioMain({ t, listWorks, createWork, ensureSession, addEvidence, renameWork, deleteWork, acceptPatch, completeTurn, callAdapter, }) {
    const api = useMemo(() => ({ listWorks, createWork, ensureSession, addEvidence, renameWork, deleteWork, acceptPatch, completeTurn, callAdapter }), [listWorks, createWork, ensureSession, addEvidence, renameWork, deleteWork, acceptPatch, completeTurn, callAdapter]);
    return _jsx(Studio, { t: t, api: api, host: "main" });
}
export function Studio({ t, api, host, width }) {
    ensureStyles();
    const rootRef = useRef(null);
    const measured = useWidth(rootRef, width);
    const layout = layoutForWidth(width ?? measured);
    const [domainId, setDomainId] = useState('media');
    const [channel, setChannel] = useState('xhs');
    const [page, setPage] = useState('create');
    const [works, setWorks] = useState([]);
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedId, setSelectedId] = useState(undefined);
    const [notice, setNotice] = useState(undefined);
    const [editingId, setEditingId] = useState(undefined);
    const [draftTitle, setDraftTitle] = useState('');
    const [confirmId, setConfirmId] = useState(undefined);
    const busy = useRef(false);
    const domain = domains.find(item => item.id === domainId);
    const visible = works.filter(work => work.channel === channel);
    const selected = visible.find(work => work.id === selectedId);
    const unboundId = page === 'create' && selected !== undefined && selected.sessionId === undefined
        ? selected.id
        : undefined;
    useEffect(() => {
        if (unboundId === undefined)
            return;
        let cancel = false;
        void api.ensureSession(unboundId).then(next => {
            if (cancel || next.sessionId === undefined)
                return;
            const bound = next.sessionId;
            setWorks(current => current.map(item => (item.id === next.id && item.sessionId === undefined ? { ...item, sessionId: bound } : item)));
        }, () => {
            if (!cancel)
                setNotice(t('sessionMissing'));
        });
        return () => { cancel = true; };
    }, [api, unboundId, t]);
    useEffect(() => {
        let cancel = false;
        void api.listWorks().then(list => {
            if (cancel)
                return;
            setWorks(list.works);
            setErrors(list.errors);
            setLoading(false);
        }, () => {
            if (cancel)
                return;
            setLoading(false);
            setNotice(t('noProfile'));
        });
        return () => { cancel = true; };
    }, [api, t]);
    if (domain === undefined)
        return null;
    const activeDomain = domain;
    async function create() {
        if (!activeDomain.enabled)
            return;
        setNotice(undefined);
        try {
            const work = await api.createWork(channel);
            setWorks(current => [...current, work]);
            setSelectedId(work.id);
            setEditingId(undefined);
            setConfirmId(undefined);
        }
        catch {
            setNotice(t('createFailed'));
        }
    }
    async function keepEvidence(evidence) {
        if (selected === undefined)
            return;
        setNotice(undefined);
        const work = await api.addEvidence(selected.id, evidence);
        setWorks(current => current.map(item => item.id === work.id ? work : item));
    }
    function chooseChannel(next) {
        setChannel(next);
        setEditingId(undefined);
        setConfirmId(undefined);
        setSelectedId(current => {
            const work = works.find(item => item.id === current);
            return work?.channel === next ? current : undefined;
        });
    }
    function chooseDomain(next) {
        setDomainId(next);
        setEditingId(undefined);
        setConfirmId(undefined);
    }
    function selectWork(id) {
        if (editingId !== undefined && editingId !== id)
            setEditingId(undefined);
        if (confirmId !== undefined && confirmId !== id)
            setConfirmId(undefined);
        setSelectedId(id);
    }
    function beginEdit(work) {
        setNotice(undefined);
        setConfirmId(undefined);
        setSelectedId(work.id);
        if (editingId === work.id)
            return;
        setDraftTitle(work.title);
        setEditingId(work.id);
    }
    function cancelEdit() {
        setEditingId(undefined);
        setDraftTitle('');
    }
    async function saveTitle() {
        if (editingId === undefined || busy.current)
            return;
        busy.current = true;
        setNotice(undefined);
        try {
            const work = await api.renameWork(editingId, draftTitle);
            setWorks(current => current.map(item => item.id === work.id ? work : item));
            setEditingId(undefined);
            setDraftTitle('');
        }
        catch {
            setNotice(t('renameFailed'));
        }
        finally {
            busy.current = false;
        }
    }
    function askDelete(work) {
        setNotice(undefined);
        setEditingId(undefined);
        setSelectedId(work.id);
        setConfirmId(work.id);
    }
    function cancelDelete() {
        setConfirmId(undefined);
    }
    async function confirmDelete(id) {
        if (busy.current)
            return;
        busy.current = true;
        setNotice(undefined);
        try {
            await api.deleteWork(id);
            setWorks(current => current.filter(item => item.id !== id));
            setSelectedId(current => current === id ? undefined : current);
            setConfirmId(undefined);
            setEditingId(current => current === id ? undefined : current);
        }
        catch {
            setNotice(t('deleteFailed'));
        }
        finally {
            busy.current = false;
        }
    }
    function replaceWork(work) {
        setWorks(current => current.map(item => item.id === work.id ? work : item));
    }
    function adoptWork(work) {
        setWorks(current => [...current.filter(item => item.id !== work.id), work]);
        setSelectedId(work.id);
        setEditingId(undefined);
        setConfirmId(undefined);
        setPage('create');
    }
    async function acceptBlock(workId, patch) {
        const outcome = await api.acceptPatch(workId, patch);
        if (outcome.status === 'accepted') {
            setWorks(current => current.map(item => item.id === outcome.work.id ? outcome.work : item));
        }
        return outcome;
    }
    const workControls = {
        editingId,
        draftTitle,
        confirmId,
        onDraftTitle: setDraftTitle,
        onEdit: beginEdit,
        onSaveTitle: () => { void saveTitle(); },
        onCancelEdit: cancelEdit,
        onAskDelete: askDelete,
        onConfirmDelete: id => { void confirmDelete(id); },
        onCancelDelete: cancelDelete,
    };
    const rootClass = host === 'main' ? 'matrix-studio matrix-studio-main' : 'matrix-studio';
    return (_jsxs("div", { ref: rootRef, className: rootClass, "data-studio": "shell", "data-layout": layout, "data-domain": activeDomain.id, "data-session": "none", children: [_jsxs("div", { className: "matrix-studio-bar", children: [_jsxs("span", { className: "matrix-studio-brand", children: [_jsx("span", { className: "matrix-studio-logo", "aria-hidden": "true", children: _jsx(StudioIcon, { size: 15 }) }), t('panel')] }), _jsx("div", { className: "matrix-studio-domains", role: "tablist", "aria-label": t('panel'), children: domains.map(item => (_jsxs("button", { type: "button", role: "tab", "data-enabled": item.enabled ? 'true' : 'false', "aria-selected": item.id === activeDomain.id, onClick: () => { chooseDomain(item.id); }, children: [_jsx(Glyph, { name: DOMAIN_GLYPH[item.id] }), t(DOMAIN_LABEL[item.id])] }, item.id))) })] }), activeDomain.enabled ? (_jsx(EnabledDomain, { t: t, api: api, channel: channel, page: page, visible: visible, selected: selected, selectedId: selectedId, channels: activeDomain.channels, loading: loading, errors: errors, notice: notice, onChannel: chooseChannel, onPage: setPage, onSelect: selectWork, onCreate: () => { void create(); }, onKeep: keepEvidence, onAccept: acceptBlock, onReplace: replaceWork, onAdopt: adoptWork, controls: workControls })) : (_jsx("section", { className: "matrix-studio-soon", "data-domain-state": "soon", children: _jsxs("div", { className: "matrix-studio-soon-hero", children: [_jsx("span", { className: "matrix-studio-soon-mark", "aria-hidden": "true", children: _jsx(Glyph, { name: DOMAIN_GLYPH[activeDomain.id], size: 22 }) }), _jsx("p", { className: "matrix-studio-soon-title", children: t('comingSoon') })] }) }))] }));
}
function EnabledDomain(props) {
    const { t, channel, page, visible, selected, loading, errors, notice } = props;
    return (_jsxs("div", { className: "matrix-studio-split", children: [_jsxs("div", { className: "matrix-studio-list", children: [_jsx("div", { className: "matrix-studio-sub", role: "tablist", "aria-label": t('channels'), children: props.channels.map(item => (_jsxs("button", { type: "button", role: "tab", "data-channel": item, "aria-selected": item === channel, onClick: () => { props.onChannel(item); }, children: [_jsx(Glyph, { name: CHANNEL_GLYPH[item] }), t(CHANNEL_LABEL[item])] }, item))) }), _jsxs("div", { className: "matrix-studio-list-head", children: [_jsx("span", { children: t('works') }), loading ? null : _jsx("span", { className: "matrix-studio-count", children: visible.length })] }), _jsxs("div", { className: "matrix-studio-list-body", children: [loading ? _jsx("p", { className: "matrix-studio-muted", children: t('loading') }) : null, loading ? (_jsxs("div", { className: "matrix-studio-skeletons", "aria-hidden": "true", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {})] })) : null, errors.map(error => (_jsx(Alert, { children: t('corruptWork', { id: error.id }) }, error.id))), notice !== undefined ? _jsx(Alert, { children: notice }) : null, !loading && visible.length === 0 ? (_jsxs("div", { className: "matrix-studio-empty", children: [_jsx("span", { className: "matrix-studio-empty-mark", "aria-hidden": "true", children: _jsx(Glyph, { name: "file", size: 20 }) }), _jsx("p", { className: "matrix-studio-muted", "data-empty": "works", children: t('emptyWorks') }), _jsx("p", { className: "matrix-studio-hint", children: t('emptyWorksHint') })] })) : null, visible.length > 0 ? (_jsx("div", { role: "list", "aria-label": t('works'), children: visible.map(work => (_jsx(WorkRow, { t: t, work: work, selected: work.id === props.selectedId, controls: props.controls, onSelect: () => { props.onSelect(work.id); } }, work.id))) })) : null] }), loading ? null : (_jsxs("button", { type: "button", className: "matrix-studio-primary matrix-studio-new", onClick: props.onCreate, children: [_jsx(Glyph, { name: "plus" }), t('newWork')] }))] }), _jsxs("div", { className: "matrix-studio-desk", children: [_jsx("div", { className: "matrix-studio-pages", role: "tablist", "aria-label": t('pages'), children: ['config', 'discover', 'create'].map(item => (_jsxs("button", { type: "button", role: "tab", "data-page-tab": item, "aria-selected": item === page, onClick: () => { props.onPage(item); }, children: [_jsx(Glyph, { name: PAGE_GLYPH[item] }), t(PAGE_LABEL[item])] }, item))) }), _jsx(PageBody, { t: t, api: props.api, channel: channel, page: page, selected: selected, controls: props.controls, onKeep: props.onKeep, onAccept: props.onAccept, onPage: props.onPage, onReplace: props.onReplace, onAdopt: props.onAdopt })] })] }));
}
function PageBody({ t, api, channel, page, selected, controls, onKeep, onAccept, onPage, onReplace, onAdopt, }) {
    const [account, setAccount] = useState(undefined);
    const [publishNotice, setPublishNotice] = useState(undefined);
    const [publishFailure, setPublishFailure] = useState(undefined);
    useEffect(() => {
        if (page === 'config')
            return undefined;
        let cancel = false;
        setAccount(undefined);
        void api.callAdapter(channel, 'loginStatus').then(result => {
            if (!cancel)
                setAccount(result);
        });
        return () => { cancel = true; };
    }, [api, channel, page]);
    function rememberLogin(result) {
        setAccount(result);
        if (result.loggedIn === true)
            setPublishFailure(undefined);
    }
    if (page === 'config') {
        return _jsx(ConfigPage, { t: t, api: api, channel: channel, onLogin: rememberLogin });
    }
    if (page === 'discover') {
        return (_jsx(DiscoverPage, { t: t, api: api, channel: channel, selected: selected, login: account, onKeep: onKeep, onAdopt: onAdopt, onOpenConfig: () => { onPage('config'); } }));
    }
    return (_jsx(CreatePage, { t: t, api: api, channel: channel, selected: selected, controls: controls, login: account, publishNotice: publishNotice, publishFailure: publishFailure, onAccept: onAccept, onOpenConfig: () => { onPage('config'); }, onDeliver: async (phase) => {
            if (selected === undefined || channel !== 'xhs')
                return;
            setPublishNotice(undefined);
            const outcome = await api.callAdapter('xhs', 'deliver', JSON.stringify({ workId: selected.id, phase }));
            if (outcome.work !== undefined)
                onReplace(outcome.work);
            if (outcome.nickname !== undefined) {
                setAccount(current => ({ ...current, status: 'logged-in', loggedIn: true, nickname: outcome.nickname }));
            }
            if (outcome.failure === 'captcha' || outcome.failure === 'logged-out' || outcome.failure === 'not-installed') {
                setPublishFailure(outcome.failure);
                return;
            }
            setPublishFailure(undefined);
            if (outcome.publish === 'submitted_unconfirmed')
                setPublishNotice(t('reviewStopped'));
        }, onWriteDraft: async (cover) => {
            if (selected === undefined || channel !== 'wx')
                return;
            setPublishNotice(undefined);
            const outcome = await api.callAdapter('wx', 'deliver', JSON.stringify({ workId: selected.id, cover }));
            if (outcome.work !== undefined)
                onReplace(outcome.work);
            if (outcome.work?.status === '已交付')
                return;
            setPublishNotice(probeCopy(t, outcome));
        } }));
}
function WorkRow({ t, work, selected, controls, onSelect, }) {
    const editing = controls.editingId === work.id;
    const title = work.title.length > 0 ? work.title : t('untitled');
    if (editing) {
        return (_jsxs("form", { role: "listitem", className: "matrix-studio-rename", "data-editing": work.id, onSubmit: event => {
                event.preventDefault();
                controls.onSaveTitle();
            }, children: [_jsx("input", { "aria-label": t('workTitle'), placeholder: t('untitled'), maxLength: WORK_TITLE_MAX, value: controls.draftTitle, autoFocus: true, onChange: event => { controls.onDraftTitle(event.target.value); }, onKeyDown: event => {
                        if (event.key === 'Escape') {
                            event.preventDefault();
                            controls.onCancelEdit();
                        }
                    } }), _jsxs("span", { className: "matrix-studio-rename-actions", children: [_jsx("button", { type: "submit", className: "matrix-studio-primary", "data-action": "save-title", children: t('saveEdit') }), _jsx("button", { type: "button", "data-action": "cancel-edit", onClick: controls.onCancelEdit, children: t('cancelEdit') })] })] }));
    }
    return (_jsxs("div", { role: "listitem", className: "matrix-studio-work-row", "data-current": selected ? 'true' : 'false', children: [_jsxs("button", { type: "button", className: "matrix-studio-work", "data-work-id": work.id, "data-status": work.status, "aria-current": selected ? 'true' : undefined, onClick: onSelect, children: [_jsxs("span", { className: "matrix-studio-work-title", children: [_jsx("span", { className: "matrix-studio-dot", "aria-hidden": "true" }), _jsx("span", { children: title })] }), _jsxs("small", { children: [_jsx("span", { children: t(STATUS_LABEL[work.status]) }), _jsx("span", { "aria-hidden": "true", children: "\u00B7" }), _jsx("span", { children: t(CHANNEL_LABEL[work.channel]) })] })] }), _jsx(WorkActions, { t: t, work: work, controls: controls })] }));
}
function WorkActions({ t, work, controls }) {
    if (controls.confirmId === work.id) {
        return (_jsxs("div", { className: "matrix-studio-work-actions", children: [_jsx("button", { type: "button", className: "matrix-studio-danger", "data-action": "confirm-delete", onClick: () => { controls.onConfirmDelete(work.id); }, children: t('confirmDelete') }), _jsx("button", { type: "button", "data-action": "cancel-delete", onClick: controls.onCancelDelete, children: t('cancelEdit') })] }));
    }
    return (_jsxs("div", { className: "matrix-studio-work-actions", children: [_jsx("button", { type: "button", "data-action": "edit", onClick: () => { controls.onEdit(work); }, children: t('editWork') }), _jsx("button", { type: "button", className: "matrix-studio-danger", "data-action": "delete", onClick: () => { controls.onAskDelete(work); }, children: t('deleteWork') })] }));
}
function ConfigPage({ t, api, channel, onLogin, }) {
    const [install, setInstall] = useState(undefined);
    const [login, setLogin] = useState(undefined);
    const [qr, setQr] = useState(undefined);
    const [timedOut, setTimedOut] = useState(false);
    const [notice, setNotice] = useState(undefined);
    const [busy, setBusy] = useState(false);
    const [waiting, setWaiting] = useState(false);
    const poll = useRef(undefined);
    const loginOpen = useRef(false);
    const onLoginRef = useRef(onLogin);
    onLoginRef.current = onLogin;
    function stopPoll() {
        if (poll.current !== undefined)
            clearInterval(poll.current);
        poll.current = undefined;
    }
    useEffect(() => () => {
        stopPoll();
        if (!loginOpen.current)
            return;
        loginOpen.current = false;
        void api.callAdapter(channel, 'startLogin', 'cancel');
    }, [api, channel]);
    useEffect(() => {
        if (channel === 'wx')
            return undefined;
        let cancel = false;
        setQr(undefined);
        setTimedOut(false);
        setNotice(undefined);
        setWaiting(false);
        stopPoll();
        void api.callAdapter(channel, 'installStatus').then(result => { if (!cancel)
            setInstall(result); });
        void api.callAdapter(channel, 'loginStatus').then(result => {
            if (cancel)
                return;
            setLogin(result);
            onLoginRef.current(result);
        });
        return () => { cancel = true; };
    }, [api, channel]);
    if (channel === 'wx') {
        return _jsx(WxConfigPage, { t: t, api: api, onLogin: onLogin });
    }
    const connected = channel === 'xhs' && install !== undefined && login !== undefined
        && install.status !== 'unavailable' && login.status !== 'unavailable';
    if (!connected) {
        return (_jsxs("section", { className: "matrix-studio-page", "data-page": "config", children: [_jsx("p", { className: "matrix-studio-lead", children: t('configLead') }), _jsxs("div", { className: "matrix-studio-stats", children: [_jsx(StatusCard, { t: t, glyph: "plug", label: t('install'), outcome: install }), _jsx(StatusCard, { t: t, glyph: "user", label: t('login'), outcome: login })] })] }));
    }
    const installed = install?.installed === true;
    const loggedIn = login?.loggedIn === true;
    async function installCli() {
        if (busy)
            return;
        setBusy(true);
        setNotice(undefined);
        try {
            const result = await api.callAdapter(channel, 'install');
            setInstall(result);
            if (result.failure === 'not-installed') {
                setNotice(t('installNeedsRuntime', { runtime: result.runtime ?? 'xiaohongshu-skill' }));
            }
        }
        finally {
            setBusy(false);
        }
    }
    async function beginLogin() {
        if (busy)
            return;
        setBusy(true);
        setTimedOut(false);
        setNotice(undefined);
        stopPoll();
        try {
            const started = await api.callAdapter(channel, 'startLogin');
            if (started.qrImage !== undefined) {
                setQr(started.qrImage);
                loginOpen.current = true;
            }
            if (started.loggedIn === true) {
                loginOpen.current = false;
                setLogin(started);
                onLogin(started);
                setQr(undefined);
                return;
            }
            if (started.status === 'timeout' || started.failure !== undefined) {
                setTimedOut(started.status === 'timeout');
                if (started.failure === 'not-installed')
                    setNotice(t('installNeedsRuntime', { runtime: started.runtime ?? 'xiaohongshu-skill' }));
                if (started.failure === 'captcha')
                    setNotice(t('failureCaptcha'));
                return;
            }
            const startedAt = Date.now();
            setWaiting(true);
            poll.current = setInterval(() => {
                void (async () => {
                    if (Date.now() - startedAt >= 120_000) {
                        stopPoll();
                        setWaiting(false);
                        loginOpen.current = false;
                        setQr(undefined);
                        setTimedOut(true);
                        await api.callAdapter(channel, 'startLogin', 'cancel');
                        return;
                    }
                    const next = await api.callAdapter(channel, 'loginStatus');
                    if (next.loggedIn === true) {
                        stopPoll();
                        setWaiting(false);
                        loginOpen.current = false;
                        setQr(undefined);
                        setTimedOut(false);
                        setLogin(next);
                        onLogin(next);
                    }
                    else if (next.failure === 'captcha') {
                        stopPoll();
                        setWaiting(false);
                        loginOpen.current = false;
                        setQr(undefined);
                        setNotice(t('failureCaptcha'));
                        setLogin(next);
                        onLogin(next);
                    }
                })();
            }, 2_000);
        }
        finally {
            setBusy(false);
        }
    }
    async function logout() {
        stopPoll();
        setWaiting(false);
        loginOpen.current = false;
        setQr(undefined);
        const result = await api.callAdapter(channel, 'logout');
        setLogin(result);
        onLogin(result);
    }
    return (_jsxs("section", { className: "matrix-studio-page", "data-page": "config", "data-installed": installed ? 'true' : 'false', "data-logged-in": loggedIn ? 'true' : 'false', children: [_jsx("p", { className: "matrix-studio-lead", children: t('configLead') }), _jsxs("div", { className: "matrix-studio-stats", children: [_jsxs("article", { className: "matrix-studio-stat", "data-state": installed ? 'installed' : 'missing', children: [_jsxs("header", { children: [_jsx("span", { className: "matrix-studio-stat-icon", "aria-hidden": "true", children: _jsx(Glyph, { name: "plug" }) }), _jsx("span", { children: t('install') })] }), _jsx("p", { children: installed ? t('installed') : t('notInstalled') })] }), _jsxs("article", { className: "matrix-studio-stat", "data-state": loggedIn ? 'logged-in' : 'logged-out', children: [_jsxs("header", { children: [_jsx("span", { className: "matrix-studio-stat-icon", "aria-hidden": "true", children: _jsx(Glyph, { name: "user" }) }), _jsx("span", { children: t('login') })] }), _jsx("p", { children: loggedIn ? t('loggedIn') : t('loggedOut') }), loggedIn && login?.nickname !== undefined ? _jsxs("p", { "data-nickname": login.nickname, children: [t('nickname'), " ", login.nickname] }) : null] })] }), _jsxs("div", { className: "matrix-studio-actions", children: [installed ? null : (_jsx("button", { type: "button", className: "matrix-studio-primary", "data-action": "install", disabled: busy, onClick: () => { void installCli(); }, children: t('installAction') })), installed && !loggedIn ? (_jsx("button", { type: "button", className: "matrix-studio-primary", "data-action": "login", disabled: busy || waiting, onClick: () => { void beginLogin(); }, children: timedOut ? t('loginAgain') : t('loginAction') })) : null, loggedIn ? (_jsx("button", { type: "button", "data-action": "logout", onClick: () => { void logout(); }, children: t('logoutAction') })) : null] }), qr !== undefined ? _jsx("img", { className: "matrix-studio-qr", "data-qr": "shown", alt: t('qrAlt'), src: qr }) : null, timedOut ? _jsx("p", { className: "matrix-studio-hint", "data-login": "timeout", children: t('loginTimeout') }) : null, notice !== undefined ? _jsx(Alert, { children: notice }) : null] }));
}
function WxConfigPage({ t, api, onLogin, }) {
    const [appId, setAppId] = useState('');
    const [appSecret, setAppSecret] = useState('');
    const [saved, setSaved] = useState(undefined);
    const [busy, setBusy] = useState(false);
    const onLoginRef = useRef(onLogin);
    onLoginRef.current = onLogin;
    useEffect(() => {
        let cancel = false;
        void api.callAdapter('wx', 'loginStatus').then(result => {
            if (cancel)
                return;
            setSaved(result);
            onLoginRef.current(result);
        });
        return () => { cancel = true; };
    }, [api]);
    async function save(event) {
        event.preventDefault();
        if (busy)
            return;
        setBusy(true);
        try {
            const result = await api.callAdapter('wx', 'startLogin', JSON.stringify({ appId, appSecret }));
            setSaved(result);
            onLogin(result);
            setAppId('');
            setAppSecret('');
        }
        finally {
            setBusy(false);
        }
    }
    return (_jsxs("section", { className: "matrix-studio-page", "data-page": "config", "data-probe": saved?.reason ?? 'pending', "data-logged-in": saved?.loggedIn === true ? 'true' : 'false', children: [_jsx("p", { className: "matrix-studio-lead", children: t('configLead') }), _jsxs("form", { className: "matrix-studio-fields", onSubmit: event => { void save(event); }, children: [_jsxs("label", { children: [_jsx("span", { children: t('appId') }), _jsx("input", { "aria-label": t('appId'), autoComplete: "off", value: appId, onChange: event => { setAppId(event.target.value); } })] }), _jsxs("label", { children: [_jsx("span", { children: t('appSecret') }), _jsx("input", { "aria-label": t('appSecret'), type: "password", autoComplete: "off", value: appSecret, onChange: event => { setAppSecret(event.target.value); } })] }), _jsx("button", { type: "submit", className: "matrix-studio-primary", "data-action": "save-credentials", disabled: busy, children: t('saveCredentials') })] }), saved?.appIdMask !== undefined ? _jsx("p", { "data-app-id-mask": saved.appIdMask, children: t('appIdMasked', { mask: saved.appIdMask }) }) : null, saved?.secretMask !== undefined ? _jsx("p", { "data-secret-mask": saved.secretMask, children: t('secretMasked', { mask: saved.secretMask }) }) : null, saved !== undefined ? _jsx("p", { "data-probe": saved.reason ?? 'unconfigured', children: probeCopy(t, saved) }) : null] }));
}
function probeCopy(t, outcome) {
    switch (outcome.reason) {
        case 'ok': return t('probeOk');
        case 'credentials': return t('probeCredentials');
        case 'permission': return t('probePermission');
        case 'whitelist': return t('probeWhitelist');
        case 'platform': return t('probePlatform', { detail: outcome.detail ?? '' });
        case 'network': return t('probeNetwork');
        case 'cover': return t('needCover');
        case 'pending': return t('deliverNeedsClean');
        case 'empty': return t('draftEmpty');
        case 'unconfigured': return t('probeUnconfigured');
        default: return outcome.status === 'ready' ? t('probeOk') : t('draftFailed');
    }
}
function StatusCard({ t, glyph, label, outcome, }) {
    const state = outcome?.status ?? 'pending';
    const detail = outcome === undefined
        ? t('loading')
        : outcome.status === 'unavailable'
            ? t('unavailable')
            : outcome.reason ?? '';
    return (_jsxs("article", { className: "matrix-studio-stat", "data-state": state, children: [_jsxs("header", { children: [_jsx("span", { className: "matrix-studio-stat-icon", "aria-hidden": "true", children: _jsx(Glyph, { name: glyph }) }), _jsx("span", { children: label }), outcome?.status === 'unavailable' ? (_jsx("span", { className: "matrix-studio-badge", children: t('unavailableShort') })) : null] }), _jsx("p", { children: detail })] }));
}
function DiscoverPage({ t, api, channel, selected, login, onKeep, onAdopt, onOpenConfig, }) {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState(undefined);
    const [pending, setPending] = useState(undefined);
    const [notes, setNotes] = useState([]);
    const [keptId, setKeptId] = useState(undefined);
    const [keepNotice, setKeepNotice] = useState(undefined);
    const signedOut = channel === 'xhs' && login?.loggedIn === false;
    useEffect(() => {
        setResult(undefined);
        setPending(undefined);
        setNotes([]);
        setKeptId(undefined);
        setKeepNotice(undefined);
    }, [channel]);
    async function onSubmit(event) {
        event.preventDefault();
        if (signedOut)
            return;
        setKeptId(undefined);
        setKeepNotice(undefined);
        const outcome = await api.callAdapter(channel, 'search', query);
        setResult(outcome);
        if (outcome.status === 'unavailable') {
            setNotes([]);
            const excerpt = query.trim();
            setPending(excerpt.length === 0 ? undefined : {
                id: createWorkId(),
                source: channel,
                capturedAt: new Date().toISOString(),
                excerpt,
            });
            return;
        }
        setPending(undefined);
        setNotes(channel === 'wx' ? (outcome.notes ?? []) : sortByEngagement(outcome.notes ?? []));
    }
    async function keep(evidence, mark) {
        if (selected === undefined) {
            setKeepNotice(t('keepNeedsWork'));
            return;
        }
        setKeepNotice(undefined);
        try {
            await onKeep(evidence);
            setKeptId(mark);
        }
        catch {
            setKeepNotice(t('keepFailed'));
        }
    }
    async function createFrom(note) {
        const work = await api.createWork(channel);
        const capturedAt = new Date().toISOString();
        const evidence = channel === 'wx'
            ? evidenceFromArticle(note, createWorkId(), capturedAt)
            : evidenceFromNote(note, createWorkId(), capturedAt);
        const saved = await api.addEvidence(work.id, evidence);
        onAdopt(saved);
    }
    const failure = result?.failure === 'captcha' || result?.failure === 'logged-out' ? result.failure : undefined;
    return (_jsxs("section", { className: "matrix-studio-page", "data-page": "discover", children: [_jsx("p", { className: "matrix-studio-lead", children: channel === 'wx' ? t('discoverLeadWx') : channel === 'xhs' && login?.status !== 'unavailable' && login !== undefined ? t('discoverLeadXhs') : t('discoverLead') }), _jsxs("form", { className: "matrix-studio-search", onSubmit: event => { void onSubmit(event); }, children: [_jsx(Glyph, { name: "search" }), _jsx("input", { "aria-label": t('searchQuery'), placeholder: t('searchQuery'), value: query, onChange: event => { setQuery(event.target.value); } }), _jsx("button", { type: "submit", className: "matrix-studio-primary", disabled: signedOut, children: t('search') })] }), signedOut ? (_jsxs("div", { "data-search": "closed", children: [_jsx(Alert, { children: t('failureLoggedOut') }), _jsx("button", { type: "button", "data-action": "open-config", onClick: onOpenConfig, children: t('openConfig') })] })) : null, failure !== undefined ? (_jsxs("div", { "data-search": "closed", "data-failure": failure, children: [_jsx(Alert, { children: failure === 'captcha' ? t('failureCaptcha') : t('failureLoggedOut') }), _jsx("button", { type: "button", "data-action": "open-config", onClick: onOpenConfig, children: t('openConfig') })] })) : null, pending !== undefined ? (_jsxs("article", { className: "matrix-studio-result", "data-search-result": pending.excerpt, children: [_jsxs("div", { className: "matrix-studio-result-head", children: [_jsx(Glyph, { name: "search", size: 14 }), _jsx("strong", { children: pending.excerpt })] }), result?.status === 'unavailable' ? (_jsxs(_Fragment, { children: [_jsx("p", { "data-adapter": "unavailable", children: t('unavailable') }), _jsx("p", { className: "matrix-studio-hint", children: t('searchKeptLead') })] })) : null, keptId === pending.id ? (_jsxs("p", { className: "matrix-studio-kept", children: [_jsx(Glyph, { name: "check", size: 14 }), t('keptEvidence')] })) : (_jsxs("button", { type: "button", className: "matrix-studio-primary", onClick: () => { void keep(pending, pending.id); }, children: [_jsx(Glyph, { name: "pin", size: 14 }), t('keepEvidence')] })), keepNotice !== undefined ? _jsx(Alert, { children: keepNotice }) : null] })) : null, notes.length > 0 ? (_jsxs("div", { className: "matrix-studio-notes", children: [notes.map(note => (_jsxs("article", { className: "matrix-studio-note-card", "data-note-id": note.id, children: [_jsx("strong", { children: note.title }), note.excerpt !== note.title ? _jsx("p", { children: note.excerpt }) : null, note.publishedAt !== undefined ? _jsx("p", { "data-published": note.publishedAt, children: note.publishedAt }) : null, _jsxs("p", { className: "matrix-studio-counts", children: [note.likes !== undefined ? _jsxs("span", { children: [t('likes'), " ", note.likes] }) : null, note.collects !== undefined ? _jsxs("span", { children: [t('collects'), " ", note.collects] }) : null, note.comments !== undefined ? _jsxs("span", { children: [t('comments'), " ", note.comments] }) : null] }), keptId === note.id ? (_jsxs("p", { className: "matrix-studio-kept", children: [_jsx(Glyph, { name: "check", size: 14 }), t('keptEvidence')] })) : (_jsxs("div", { className: "matrix-studio-actions", children: [_jsx("button", { type: "button", className: "matrix-studio-primary", "data-action": "keep-note", onClick: () => {
                                            const capturedAt = new Date().toISOString();
                                            const evidence = channel === 'wx'
                                                ? evidenceFromArticle(note, createWorkId(), capturedAt)
                                                : evidenceFromNote(note, createWorkId(), capturedAt);
                                            void keep(evidence, note.id);
                                        }, children: t('keepEvidence') }), _jsx("button", { type: "button", "data-action": "create-note", onClick: () => { void createFrom(note); }, children: t('createFromNote') })] }))] }, note.id))), keepNotice !== undefined ? _jsx(Alert, { children: keepNotice }) : null] })) : null, result?.status === 'ok' && notes.length === 0 ? _jsx("p", { className: "matrix-studio-hint", children: channel === 'wx' ? t('searchEmptyWx') : t('searchEmpty') }) : null] }));
}
function CreatePage({ t, api, channel, selected, controls, login, publishNotice, publishFailure, onAccept, onOpenConfig, onDeliver, onWriteDraft, }) {
    const editing = selected !== undefined && controls.editingId === selected.id;
    const draft = controls.draftTitle.trim();
    const title = selected === undefined
        ? ''
        : editing
            ? (draft.length > 0 ? draft : t('untitled'))
            : (selected.title.length > 0 ? selected.title : t('untitled'));
    if (selected === undefined) {
        return (_jsx("section", { className: "matrix-studio-page", "data-page": "create", children: _jsxs("div", { className: "matrix-studio-empty", children: [_jsx("span", { className: "matrix-studio-empty-mark", "aria-hidden": "true", children: _jsx(Glyph, { name: "create", size: 20 }) }), _jsx("p", { className: "matrix-studio-muted", children: t('noSelection') }), _jsx("p", { className: "matrix-studio-hint", children: t('createLead') })] }) }));
    }
    const work = selected;
    const wxDraft = channel === 'wx' && work.channel === 'wx' && login !== undefined && login.status !== 'unavailable'
        ? {
            available: login.loggedIn === true,
            ...(publishNotice !== undefined ? { notice: publishNotice } : {}),
            onOpenConfig,
            onWrite: (cover) => { void onWriteDraft(cover); },
        }
        : undefined;
    const publish = work.channel === 'xhs' && login !== undefined && login.status !== 'unavailable'
        ? {
            ...(login.nickname !== undefined ? { account: login.nickname } : {}),
            ...(publishNotice !== undefined ? { notice: publishNotice } : {}),
            ...(publishFailure === 'captcha' || publishFailure === 'logged-out' || publishFailure === 'not-installed'
                ? { blocked: publishFailure }
                : login.loggedIn === false
                    ? { blocked: 'logged-out' }
                    : {}),
            onFill: () => { void onDeliver('fill'); },
            onSubmit: () => { void onDeliver('submit'); },
            onOpenConfig,
        }
        : undefined;
    return (_jsxs("section", { className: "matrix-studio-page", "data-page": "create", children: [_jsxs("div", { className: "matrix-studio-meta", children: [_jsxs("span", { className: "matrix-studio-chip", "data-channel": work.channel, children: [_jsx(Glyph, { name: CHANNEL_GLYPH[work.channel], size: 13 }), t(CHANNEL_LABEL[work.channel])] }), _jsx("span", { className: "matrix-studio-status", "data-status": work.status, children: t(STATUS_LABEL[work.status]) })] }), _jsx(CreationCanvas, { t: t, work: work, title: title, actions: _jsx(WorkActions, { t: t, work: work, controls: controls }), completeTurn: api.completeTurn, onAccept: patch => onAccept(work.id, patch), ...(publish !== undefined ? { publish } : {}), ...(wxDraft !== undefined ? { wxDraft } : {}) })] }));
}
function Alert({ children }) {
    return (_jsxs("p", { role: "alert", className: "matrix-studio-alert", children: [_jsx(Glyph, { name: "alert", size: 14 }), _jsx("span", { children: children })] }));
}
function useWidth(ref, override) {
    const [width, setWidth] = useState(override ?? 0);
    useEffect(() => {
        if (override !== undefined) {
            setWidth(override);
            return undefined;
        }
        const element = ref.current;
        if (element === null)
            return undefined;
        const apply = () => {
            const next = element.getBoundingClientRect().width;
            if (next > 0)
                setWidth(next);
        };
        apply();
        if (typeof ResizeObserver === 'undefined')
            return undefined;
        const observer = new ResizeObserver(() => { apply(); });
        observer.observe(element);
        return () => { observer.disconnect(); };
    }, [override, ref]);
    return width;
}
//# sourceMappingURL=Studio.js.map