import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Centre-column shell. It does not read a chat session: the left-sidebar row
 * opens this panel on its own. The catalog on the left is a tree of at most three
 * levels; the workspace on the right shows one page of the selected node.
 * Config is page state, not work state.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { domains, pagesFor } from '../shared/domain.js';
import { WORK_TITLE_MAX } from '../shared/work.js';
import { BoardPage } from './board.js';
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
    create: 'pageCreate',
    board: 'pageBoard',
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
    create: 'create',
    board: 'board',
};
const STATUS_LABEL = {
    创作中: 'statusDrafting',
    待确认: 'statusPending',
    已交付: 'statusDelivered',
    待复核: 'statusReview',
};
/** Counting and filtering order for the work board. */
const STATUS_ORDER = ['创作中', '待确认', '已交付', '待复核'];
/**
 * Catalog display order. The registry keeps its own order; the shell reads
 * `domains` by id so a missing entry simply does not render.
 */
const DOMAIN_ORDER = ['media', 'stock', 'office', 'commerce'];
function domainInOrder(id) {
    return domains.find(item => item.id === id);
}
/** The domain a channel belongs to. The catalog only shows channels under their own domain. */
function domainOfChannel(channel) {
    return domains.find(item => item.channels.includes(channel))?.id;
}
/** Expanding a node leaves its siblings alone. */
function toggled(list, item) {
    return list.includes(item) ? list.filter(entry => entry !== item) : [...list, item];
}
function withItem(list, item) {
    return list.includes(item) ? list : [...list, item];
}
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
    /** Where the workspace is. `space` is the one node the workspace shows. */
    const [space, setSpace] = useState({ domain: 'media', channel: 'xhs', page: 'create' });
    /** Expanded nodes. Domains and channels open independently; opening one leaves the others alone. */
    const [openDomains, setOpenDomains] = useState(['media']);
    const [openChannels, setOpenChannels] = useState(['xhs']);
    /** The page each channel was last left on. A channel not opened yet starts on 创作. */
    const [lastPage, setLastPage] = useState({});
    /** Whether the creation canvas replaces the work table. Never written onto a work. */
    const [canvasOpen, setCanvasOpen] = useState(false);
    const [statusFilter, setStatusFilter] = useState(undefined);
    const [works, setWorks] = useState([]);
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedId, setSelectedId] = useState(undefined);
    const [notice, setNotice] = useState(undefined);
    const [editingId, setEditingId] = useState(undefined);
    const [draftTitle, setDraftTitle] = useState('');
    const [confirmId, setConfirmId] = useState(undefined);
    const busy = useRef(false);
    const domain = domains.find(item => item.id === space.domain);
    const channel = space.channel;
    const page = channel === undefined ? undefined : space.page;
    const visible = channel === undefined ? [] : works.filter(work => work.channel === channel);
    const selected = visible.find(work => work.id === selectedId);
    const listed = statusFilter === undefined ? visible : visible.filter(work => work.status === statusFilter);
    const canvas = canvasOpen && page === 'create' && selected !== undefined;
    const unboundId = canvas && selected !== undefined && selected.sessionId === undefined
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
        if (!activeDomain.enabled || channel === undefined)
            return;
        setNotice(undefined);
        try {
            const work = await api.createWork(channel);
            setWorks(current => [...current, work]);
            setSelectedId(work.id);
            setEditingId(undefined);
            setConfirmId(undefined);
            setCanvasOpen(true);
        }
        catch {
            setNotice(t('createFailed'));
        }
    }
    /** Move to a channel. A work stays selected only when it belongs to that channel. */
    function openChannelOf(next) {
        const nextDomain = domainOfChannel(next);
        setSpace(current => ({
            domain: nextDomain ?? current.domain,
            channel: next,
            page: lastPage[next] ?? 'create',
        }));
        setOpenChannels(current => withItem(current, next));
        setEditingId(undefined);
        setConfirmId(undefined);
        setStatusFilter(undefined);
        const kept = works.find(item => item.id === selectedId);
        if (kept?.channel !== next) {
            setSelectedId(undefined);
            setCanvasOpen(false);
        }
    }
    /** A node with children only expands or collapses. The workspace stays put. */
    function toggleDomain(id) {
        setOpenDomains(current => toggled(current, id));
    }
    /** The pages of one channel expand on their own; other channels keep their state. */
    function toggleChannel(id) {
        setOpenChannels(current => toggled(current, id));
    }
    /**
     * Level-1 row: a node with children toggles. A node without children has
     * nothing to expand, so it moves the workspace to its later notice.
     */
    function chooseDomain(next, id) {
        const hasChildren = next !== undefined && (next.channels.length > 0 || next.stages.length > 0);
        if (hasChildren) {
            toggleDomain(id);
            return;
        }
        setSpace({ domain: id });
        setEditingId(undefined);
        setConfirmId(undefined);
        setCanvasOpen(false);
    }
    function openStage(next, stage) {
        setSpace({ domain: next, stage });
        setEditingId(undefined);
        setConfirmId(undefined);
        setCanvasOpen(false);
    }
    function openPage(nextChannel, next) {
        const nextDomain = domainOfChannel(nextChannel);
        setSpace(current => ({
            domain: nextDomain ?? current.domain,
            channel: nextChannel,
            page: next,
        }));
        setLastPage(current => ({ ...current, [nextChannel]: next }));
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
    /** Opening a work replaces the table with its canvas; the catalog stays where it is. */
    function openCanvas(id) {
        selectWork(id);
        setCanvasOpen(true);
    }
    function closeCanvas() {
        setCanvasOpen(false);
    }
    function chooseStatus(status) {
        setStatusFilter(current => current === status ? undefined : status);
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
    const path = spacePath(t, space, activeDomain);
    return (_jsx("div", { ref: rootRef, className: rootClass, "data-studio": "shell", "data-layout": layout, "data-domain": activeDomain.id, "data-space-channel": channel ?? 'none', "data-space-page": page ?? 'none', "data-session": "none", children: _jsxs("div", { className: "matrix-studio-shell", children: [_jsx(Catalog, { t: t, space: space, openDomains: openDomains, openChannels: openChannels, domainsInOrder: DOMAIN_ORDER.map(domainInOrder).filter((item) => item !== undefined), onDomain: chooseDomain, onToggleDomain: toggleDomain, onChannel: openChannelOf, onToggleChannel: toggleChannel, onStage: openStage, onPage: openPage }), _jsxs("div", { className: "matrix-studio-desk", children: [_jsx(WorkspaceHeader, { t: t, path: path, page: page, canvas: canvas, enabled: activeDomain.enabled && channel !== undefined, onBack: closeCanvas, onCreate: () => { void create(); } }), activeDomain.enabled ? (_jsx(EnabledDomain, { t: t, api: api, channel: channel, page: page, canvas: canvas, listed: listed, counts: statusCounts(visible), statusFilter: statusFilter, selected: selected, selectedId: selectedId, loading: loading, errors: errors, notice: notice, onPage: next => { if (channel !== undefined)
                                openPage(channel, next); }, onOpen: openCanvas, onStatus: chooseStatus, onAccept: acceptBlock, onReplace: replaceWork, controls: workControls })) : (_jsx("section", { className: "matrix-studio-soon", "data-domain-state": "soon", children: _jsxs("div", { className: "matrix-studio-soon-hero", children: [_jsx("span", { className: "matrix-studio-soon-mark", "data-tone": activeDomain.id, "aria-hidden": "true", children: _jsx(Glyph, { name: DOMAIN_GLYPH[activeDomain.id], size: 22 }) }), _jsx("p", { className: "matrix-studio-soon-title", children: t('comingSoon') })] }) }))] })] }) }));
}
/** The header path, e.g. 多媒体运营 / 小红书 / 创作. */
function spacePath(t, space, domain) {
    const parts = [t(DOMAIN_LABEL[domain.id])];
    if (space.channel !== undefined)
        parts.push(t(CHANNEL_LABEL[space.channel]));
    if (space.stage !== undefined)
        parts.push(t(space.stage));
    if (space.page !== undefined)
        parts.push(t(PAGE_LABEL[space.page]));
    return parts;
}
function statusCounts(works) {
    const counts = { 创作中: 0, 待确认: 0, 已交付: 0, 待复核: 0 };
    for (const work of works)
        counts[work.status] += 1;
    return counts;
}
function Catalog({ t, space, openDomains, openChannels, domainsInOrder, onDomain, onToggleDomain, onChannel, onToggleChannel, onStage, onPage, }) {
    return (_jsxs("nav", { className: "matrix-studio-catalog", "aria-label": t('catalog'), "data-catalog": "tree", children: [_jsxs("span", { className: "matrix-studio-brand", children: [_jsx("span", { className: "matrix-studio-logo", "aria-hidden": "true", children: _jsx(StudioIcon, { size: 15 }) }), t('panel')] }), _jsx("ul", { className: "matrix-studio-tree", role: "tree", "aria-label": t('catalog'), children: domainsInOrder.map(item => {
                    const open = openDomains.includes(item.id);
                    const current = space.domain === item.id && space.channel === undefined && space.stage === undefined;
                    const hasChildren = item.channels.length > 0 || item.stages.length > 0;
                    return (_jsxs("li", { role: "treeitem", "aria-expanded": hasChildren ? open : undefined, "data-node": item.id, "data-enabled": item.enabled ? 'true' : 'false', children: [_jsxs("div", { className: "matrix-studio-row", "data-level": "1", children: [hasChildren ? (_jsx(Caret, { open: open, label: `${open ? t('collapse') : t('expand')}${t(DOMAIN_LABEL[item.id])}`, onToggle: () => { onToggleDomain(item.id); }, dataToggle: item.id })) : _jsx("span", { className: "matrix-studio-caret-space", "aria-hidden": "true" }), _jsxs("button", { type: "button", className: "matrix-studio-node", "data-level": "1", "data-domain-node": item.id, "data-enabled": item.enabled ? 'true' : 'false', "aria-current": current ? 'true' : undefined, onClick: () => { onDomain(item, item.id); }, children: [_jsx(Glyph, { name: DOMAIN_GLYPH[item.id] }), t(DOMAIN_LABEL[item.id])] })] }), open ? (_jsx("ul", { role: "group", children: item.enabled
                                    ? item.channels.map(id => {
                                        const channelOpen = openChannels.includes(id);
                                        const active = space.channel === id && space.page !== undefined;
                                        return (_jsxs("li", { role: "treeitem", "aria-expanded": channelOpen, "data-node": id, children: [_jsxs("div", { className: "matrix-studio-row", "data-level": "2", children: [_jsx(Caret, { open: channelOpen, label: `${channelOpen ? t('collapse') : t('expand')}${t(CHANNEL_LABEL[id])}`, onToggle: () => { onToggleChannel(id); }, dataToggle: id }), _jsxs("button", { type: "button", className: "matrix-studio-node", "data-level": "2", "data-channel": id, "aria-current": active ? 'true' : undefined, onClick: () => { onChannel(id); }, children: [_jsx(Glyph, { name: CHANNEL_GLYPH[id] }), t(CHANNEL_LABEL[id])] })] }), channelOpen ? (_jsx("ul", { role: "group", children: pagesFor(id).map(next => (_jsx("li", { role: "treeitem", "data-node": next, children: _jsxs("div", { className: "matrix-studio-row", "data-level": "3", children: [_jsx("span", { className: "matrix-studio-caret-space", "aria-hidden": "true" }), _jsxs("button", { type: "button", className: "matrix-studio-node matrix-studio-leaf", "data-level": "3", "data-page-tab": next, "aria-current": space.channel === id && space.page === next ? 'true' : undefined, onClick: () => { onPage(id, next); }, children: [_jsx(Glyph, { name: PAGE_GLYPH[next] }), t(PAGE_LABEL[next])] })] }) }, next))) })) : null] }, id));
                                    })
                                    : item.stages.map(stage => (_jsx("li", { role: "treeitem", "data-node": stage, children: _jsxs("div", { className: "matrix-studio-row", "data-level": "2", children: [_jsx("span", { className: "matrix-studio-caret-space", "aria-hidden": "true" }), _jsx("button", { type: "button", className: "matrix-studio-node matrix-studio-leaf", "data-level": "2", "data-stage": stage, "data-enabled": "false", "aria-current": space.domain === item.id && space.stage === stage ? 'true' : undefined, onClick: () => { onStage(item.id, stage); }, children: t(stage) })] }) }, stage))) })) : null] }, item.id));
                }) })] }));
}
/** The disclosure triangle. It toggles its own node only and never moves the workspace. */
function Caret({ open, label, onToggle, dataToggle, }) {
    return (_jsx("button", { type: "button", className: "matrix-studio-caret", "data-open": open ? 'true' : 'false', "data-toggle": dataToggle, "aria-expanded": open, "aria-label": label, onClick: onToggle }));
}
function WorkspaceHeader({ t, path, page, canvas, enabled, onBack, onCreate, }) {
    const title = path[path.length - 1] ?? '';
    const crumbs = path.slice(0, -1);
    return (_jsxs("header", { className: "matrix-studio-head", "data-head": "workspace", children: [_jsxs("div", { className: "matrix-studio-heading", children: [canvas ? (_jsxs("button", { type: "button", className: "matrix-studio-back", "data-action": "back-to-works", onClick: onBack, children: ["\u2190 ", t('backToWorks')] })) : null, _jsxs("p", { className: "matrix-studio-path", "data-path": path.join(' / '), children: [crumbs.length > 0 ? (_jsx("span", { className: "matrix-studio-crumb", children: crumbs.map((part, index) => (_jsxs("span", { children: [index > 0 ? _jsx("span", { className: "matrix-studio-slash", "aria-hidden": "true", children: " / " }) : null, part] }, `${part}-${index}`))) })) : null, _jsx("span", { className: "matrix-studio-title", children: title })] })] }), enabled && page === 'create' && !canvas ? (_jsxs("button", { type: "button", className: "matrix-studio-primary matrix-studio-head-new", "data-action": "new-work", onClick: onCreate, children: [_jsx(Glyph, { name: "plus" }), t('newWork')] })) : null] }));
}
/**
 * The workspace. Creation shows the channel work board until a work is opened,
 * then its canvas. Config uses the whole column and shows no board.
 */
function EnabledDomain(props) {
    const { t, channel, page, canvas, selected, loading, errors, notice } = props;
    if (channel === undefined || page === undefined)
        return null;
    if (page === 'create' && !canvas) {
        return (_jsx(WorkBoard, { t: t, works: props.listed, counts: props.counts, statusFilter: props.statusFilter, selectedId: props.selectedId, loading: loading, errors: errors, notice: notice, onOpen: props.onOpen, onStatus: props.onStatus, controls: props.controls }));
    }
    return (_jsx(PageBody, { t: t, api: props.api, channel: channel, page: page, selected: selected, controls: props.controls, onAccept: props.onAccept, onPage: props.onPage, onReplace: props.onReplace }));
}
function WorkBoard({ t, works, counts, statusFilter, selectedId, loading, errors, notice, onOpen, onStatus, controls, }) {
    return (_jsxs("section", { className: "matrix-studio-page matrix-studio-board", "data-page": "create", "data-board": "works", children: [_jsx("div", { className: "matrix-studio-counts-cards", role: "group", "aria-label": t('statusFilter'), children: STATUS_ORDER.map(status => (_jsxs("button", { type: "button", className: "matrix-studio-card", "data-status-card": status, "aria-pressed": statusFilter === status, onClick: () => { onStatus(status); }, children: [_jsx("span", { className: "matrix-studio-count", children: counts[status] }), _jsx("span", { className: "matrix-studio-dot", "aria-hidden": "true", "data-status": status }), _jsx("span", { children: t(STATUS_LABEL[status]) })] }, status))) }), notice !== undefined ? _jsx(Alert, { children: notice }) : null, errors.map(error => (_jsx(Alert, { children: t('corruptWork', { id: error.id }) }, error.id))), loading ? _jsx("p", { className: "matrix-studio-muted", children: t('loading') }) : null, loading ? (_jsxs("div", { className: "matrix-studio-skeletons", "aria-hidden": "true", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {})] })) : null, !loading && works.length === 0 ? (_jsxs("div", { className: "matrix-studio-empty", children: [_jsx("span", { className: "matrix-studio-empty-mark", "aria-hidden": "true", children: _jsx(Glyph, { name: "file", size: 20 }) }), _jsx("p", { className: "matrix-studio-muted", "data-empty": "works", children: statusFilter === undefined ? t('emptyWorks') : t('emptyStatus') }), _jsx("p", { className: "matrix-studio-hint", children: statusFilter === undefined ? t('emptyWorksHint') : t('emptyStatusHint') })] })) : null, works.length > 0 ? (_jsxs("table", { className: "matrix-studio-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: t('workTitle') }), _jsx("th", { scope: "col", children: t('workStatus') })] }) }), _jsx("tbody", { children: works.map(work => (_jsx(WorkRow, { t: t, work: work, selected: work.id === selectedId, controls: controls, onOpen: () => { onOpen(work.id); } }, work.id))) })] })) : null] }));
}
function PageBody({ t, api, channel, page, selected, controls, onAccept, onPage, onReplace, }) {
    const [account, setAccount] = useState(undefined);
    const [publishNotice, setPublishNotice] = useState(undefined);
    const [publishFailure, setPublishFailure] = useState(undefined);
    useEffect(() => {
        if (page !== 'create')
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
    if (page === 'board') {
        return _jsx(BoardPage, { t: t, api: api });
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
        }, onWriteDraft: async (cover, sourceUrl) => {
            if (selected === undefined || channel !== 'wx')
                return;
            setPublishNotice(undefined);
            const outcome = await api.callAdapter('wx', 'deliver', JSON.stringify({
                workId: selected.id,
                cover,
                ...(sourceUrl.trim().length > 0 ? { contentSourceUrl: sourceUrl.trim() } : {}),
            }));
            if (outcome.work !== undefined)
                onReplace(outcome.work);
            if (outcome.work?.status === '已交付')
                return;
            setPublishNotice(probeCopy(t, outcome));
        } }));
}
function WorkRow({ t, work, selected, controls, onOpen, }) {
    const editing = controls.editingId === work.id;
    const title = work.title.length > 0 ? work.title : t('untitled');
    if (editing) {
        return (_jsx("tr", { className: "matrix-studio-rename-row", "data-editing": work.id, children: _jsx("td", { colSpan: 2, children: _jsxs("form", { className: "matrix-studio-rename", onSubmit: event => {
                        event.preventDefault();
                        controls.onSaveTitle();
                    }, children: [_jsx("input", { "aria-label": t('workTitle'), placeholder: t('untitled'), maxLength: WORK_TITLE_MAX, value: controls.draftTitle, autoFocus: true, onChange: event => { controls.onDraftTitle(event.target.value); }, onKeyDown: event => {
                                if (event.key === 'Escape') {
                                    event.preventDefault();
                                    controls.onCancelEdit();
                                }
                            } }), _jsxs("span", { className: "matrix-studio-rename-actions", children: [_jsx("button", { type: "submit", className: "matrix-studio-primary", "data-action": "save-title", children: t('saveEdit') }), _jsx("button", { type: "button", "data-action": "cancel-edit", onClick: controls.onCancelEdit, children: t('cancelEdit') })] })] }) }) }));
    }
    return (_jsxs("tr", { className: "matrix-studio-work-row", "data-current": selected ? 'true' : 'false', children: [_jsxs("td", { children: [_jsxs("span", { className: "matrix-studio-work-title", children: [_jsx("span", { className: "matrix-studio-dot", "aria-hidden": "true", "data-status": work.status }), _jsx("button", { type: "button", className: "matrix-studio-work", "data-work-id": work.id, "data-status": work.status, "aria-current": selected ? 'true' : undefined, onClick: onOpen, children: title })] }), _jsx(WorkActions, { t: t, work: work, controls: controls })] }), _jsx("td", { children: _jsx("span", { className: "matrix-studio-status", "data-status": work.status, children: t(STATUS_LABEL[work.status]) }) })] }));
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
        return (_jsxs("section", { className: "matrix-studio-page matrix-studio-config", "data-page": "config", children: [_jsx("p", { className: "matrix-studio-lead", children: t('configLead') }), _jsxs("div", { className: "matrix-studio-stats", children: [_jsx(StatusCard, { t: t, glyph: "plug", label: t('install'), outcome: install }), _jsx(StatusCard, { t: t, glyph: "user", label: t('login'), outcome: login })] })] }));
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
    return (_jsxs("section", { className: "matrix-studio-page matrix-studio-config", "data-page": "config", "data-installed": installed ? 'true' : 'false', "data-logged-in": loggedIn ? 'true' : 'false', children: [_jsx("p", { className: "matrix-studio-lead", children: t('configLead') }), _jsxs("div", { className: "matrix-studio-stats", children: [_jsxs("article", { className: "matrix-studio-stat", "data-state": installed ? 'installed' : 'missing', children: [_jsxs("header", { children: [_jsx("span", { className: "matrix-studio-stat-icon", "aria-hidden": "true", children: _jsx(Glyph, { name: "plug" }) }), _jsx("span", { children: t('install') })] }), _jsx("p", { children: installed ? t('installed') : t('notInstalled') })] }), _jsxs("article", { className: "matrix-studio-stat", "data-state": loggedIn ? 'logged-in' : 'logged-out', children: [_jsxs("header", { children: [_jsx("span", { className: "matrix-studio-stat-icon", "aria-hidden": "true", children: _jsx(Glyph, { name: "user" }) }), _jsx("span", { children: t('login') })] }), _jsx("p", { children: loggedIn ? t('loggedIn') : t('loggedOut') }), loggedIn && login?.nickname !== undefined ? _jsxs("p", { "data-nickname": login.nickname, children: [t('nickname'), " ", login.nickname] }) : null] })] }), _jsxs("div", { className: "matrix-studio-actions", children: [installed ? null : (_jsx("button", { type: "button", className: "matrix-studio-primary", "data-action": "install", disabled: busy, onClick: () => { void installCli(); }, children: t('installAction') })), installed && !loggedIn ? (_jsx("button", { type: "button", className: "matrix-studio-primary", "data-action": "login", disabled: busy || waiting, onClick: () => { void beginLogin(); }, children: timedOut ? t('loginAgain') : t('loginAction') })) : null, loggedIn ? (_jsx("button", { type: "button", "data-action": "logout", onClick: () => { void logout(); }, children: t('logoutAction') })) : null] }), qr !== undefined ? _jsx("img", { className: "matrix-studio-qr", "data-qr": "shown", alt: t('qrAlt'), src: qr }) : null, timedOut ? _jsx("p", { className: "matrix-studio-hint", "data-login": "timeout", children: t('loginTimeout') }) : null, notice !== undefined ? _jsx(Alert, { children: notice }) : null] }));
}
function WxConfigPage({ t, api, onLogin, }) {
    const [appId, setAppId] = useState('');
    const [appSecret, setAppSecret] = useState('');
    const [author, setAuthor] = useState('');
    const [sourceUrl, setSourceUrl] = useState('');
    const [openComment, setOpenComment] = useState(false);
    const [fansOnly, setFansOnly] = useState(false);
    const [mpAppId, setMpAppId] = useState('');
    const [mpAppSecret, setMpAppSecret] = useState('');
    const [saved, setSaved] = useState(undefined);
    const [busy, setBusy] = useState(false);
    const onLoginRef = useRef(onLogin);
    onLoginRef.current = onLogin;
    function applySettings(result) {
        if (result.draftAuthor !== undefined)
            setAuthor(result.draftAuthor);
        if (result.draftSourceUrl !== undefined)
            setSourceUrl(result.draftSourceUrl);
        if (result.openComment !== undefined)
            setOpenComment(result.openComment);
        if (result.fansOnlyComment !== undefined)
            setFansOnly(result.fansOnlyComment);
    }
    useEffect(() => {
        let cancel = false;
        void api.callAdapter('wx', 'loginStatus').then(result => {
            if (cancel)
                return;
            setSaved(result);
            applySettings(result);
            onLoginRef.current(result);
        });
        return () => { cancel = true; };
    }, [api]);
    async function save(event) {
        event.preventDefault();
        if (busy)
            return;
        if (sourceUrl.trim().length > 0 && !/^https?:\/\//i.test(sourceUrl.trim())) {
            setSaved(current => ({ ...(current ?? { status: 'denied' }), status: 'denied', loggedIn: current?.loggedIn, reason: 'source-url' }));
            return;
        }
        setBusy(true);
        try {
            const payload = {
                settings: {
                    author,
                    contentSourceUrl: sourceUrl,
                    openComment,
                    fansOnlyComment: openComment && fansOnly,
                },
            };
            if (appId.trim().length > 0 && appSecret.trim().length > 0) {
                payload.appId = appId.trim();
                payload.appSecret = appSecret.trim();
            }
            if (mpAppId.trim().length > 0 && mpAppSecret.trim().length > 0) {
                payload.mpAppId = mpAppId.trim();
                payload.mpAppSecret = mpAppSecret.trim();
            }
            const result = await api.callAdapter('wx', 'startLogin', JSON.stringify(payload));
            setSaved(result);
            applySettings(result);
            onLogin(result);
            setAppId('');
            setAppSecret('');
            setMpAppId('');
            setMpAppSecret('');
        }
        finally {
            setBusy(false);
        }
    }
    return (_jsxs("section", { className: "matrix-studio-page matrix-studio-config", "data-page": "config", "data-probe": saved?.reason ?? 'pending', "data-logged-in": saved?.loggedIn === true ? 'true' : 'false', children: [_jsx("p", { className: "matrix-studio-lead", children: t('configLead') }), saved !== undefined ? (_jsxs("div", { className: "matrix-studio-banner", "data-tone": probeTone(saved), children: [_jsx("p", { "data-probe": saved.reason ?? 'unconfigured', children: probeCopy(t, saved) }), _jsxs("div", { className: "matrix-studio-masks", children: [saved.appIdMask !== undefined ? _jsx("p", { "data-app-id-mask": saved.appIdMask, children: t('appIdMasked', { mask: saved.appIdMask }) }) : null, saved.secretMask !== undefined ? _jsx("p", { "data-secret-mask": saved.secretMask, children: t('secretMasked', { mask: saved.secretMask }) }) : null, saved.mpAppIdMask !== undefined ? _jsxs("p", { "data-mp-app-id-mask": saved.mpAppIdMask, children: [t('mpAppId'), " ", saved.mpAppIdMask] }) : null, saved.mpSecretMask !== undefined ? _jsxs("p", { "data-mp-secret-mask": saved.mpSecretMask, children: [t('mpAppSecret'), " ", saved.mpSecretMask] }) : null] }), saved.mpReason === undefined && saved.mpSecretMask !== undefined ? _jsx("p", { "data-mp-probe": "ok", children: t('mpSaved') }) : null, saved.mpReason !== undefined ? _jsx("p", { "data-mp-probe": saved.mpReason, children: probeCopy(t, { ...saved, reason: saved.mpReason }) }) : null] })) : null, _jsxs("form", { className: "matrix-studio-fields", onSubmit: event => { void save(event); }, children: [_jsxs("fieldset", { children: [_jsx("legend", { children: t('accountSection') }), _jsx("p", { className: "matrix-studio-hint", children: t('credentialHint') }), _jsxs("div", { className: "matrix-studio-field-grid", children: [_jsxs("label", { children: [_jsx("span", { children: t('appId') }), _jsx("input", { "aria-label": t('appId'), autoComplete: "off", spellCheck: false, placeholder: saved?.appIdMask ?? '', value: appId, onChange: event => { setAppId(event.target.value); } })] }), _jsxs("label", { children: [_jsx("span", { children: t('appSecret') }), _jsx("input", { "aria-label": t('appSecret'), type: "password", autoComplete: "off", placeholder: saved?.secretMask ?? '', value: appSecret, onChange: event => { setAppSecret(event.target.value); } })] })] })] }), _jsxs("fieldset", { children: [_jsx("legend", { children: t('draftDefaults') }), _jsx("p", { className: "matrix-studio-hint", children: t('draftStop') }), _jsxs("label", { children: [_jsx("span", { children: t('authorLabel') }), _jsx("input", { "aria-label": t('authorLabel'), autoComplete: "off", maxLength: 16, value: author, onChange: event => { setAuthor(event.target.value); } })] }), _jsxs("label", { children: [_jsx("span", { children: t('contentSourceUrl') }), _jsx("input", { "aria-label": t('contentSourceUrl'), autoComplete: "off", inputMode: "url", spellCheck: false, placeholder: "https://", value: sourceUrl, onChange: event => { setSourceUrl(event.target.value); } })] }), _jsxs("div", { className: "matrix-studio-checks", children: [_jsxs("label", { className: "matrix-studio-check", children: [_jsx("span", { children: t('openComment') }), _jsx("input", { "aria-label": t('openComment'), type: "checkbox", checked: openComment, onChange: event => { setOpenComment(event.target.checked); } })] }), _jsxs("label", { className: "matrix-studio-check", "data-locked": openComment ? 'false' : 'true', children: [_jsxs("span", { className: "matrix-studio-check-copy", children: [_jsx("span", { children: t('fansOnlyComment') }), openComment ? null : _jsx("span", { className: "matrix-studio-hint", children: t('fansOnlyNeedsComment') })] }), _jsx("input", { "aria-label": t('fansOnlyComment'), type: "checkbox", checked: openComment && fansOnly, disabled: !openComment, onChange: event => { setFansOnly(event.target.checked); } })] })] })] }), _jsxs("fieldset", { children: [_jsx("legend", { children: t('miniProgram') }), _jsx("p", { className: "matrix-studio-hint", children: t('miniHint') }), _jsxs("div", { className: "matrix-studio-field-grid", children: [_jsxs("label", { children: [_jsx("span", { children: t('mpAppId') }), _jsx("input", { "aria-label": t('mpAppId'), autoComplete: "off", spellCheck: false, placeholder: saved?.mpAppIdMask ?? '', value: mpAppId, onChange: event => { setMpAppId(event.target.value); } })] }), _jsxs("label", { children: [_jsx("span", { children: t('mpAppSecret') }), _jsx("input", { "aria-label": t('mpAppSecret'), type: "password", autoComplete: "off", placeholder: saved?.mpSecretMask ?? '', value: mpAppSecret, onChange: event => { setMpAppSecret(event.target.value); } })] })] })] }), _jsx("div", { className: "matrix-studio-form-bar", children: _jsx("button", { type: "submit", className: "matrix-studio-primary", "data-action": "save-credentials", disabled: busy, children: t('saveCredentials') }) })] })] }));
}
function probeTone(outcome) {
    if (outcome.reason === 'ok' || (outcome.reason === undefined && outcome.status === 'ready'))
        return 'ok';
    if (outcome.reason === 'unconfigured' || outcome.reason === undefined)
        return 'idle';
    return 'warn';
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
        case 'source-url': return t('sourceUrlInvalid');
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
            ...(login.draftSourceUrl !== undefined && login.draftSourceUrl.length > 0 ? { defaultSourceUrl: login.draftSourceUrl } : {}),
            onOpenConfig,
            onWrite: (cover, sourceUrl) => { void onWriteDraft(cover, sourceUrl); },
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
    return (_jsxs("section", { className: "matrix-studio-page", "data-page": "create", children: [_jsxs("div", { className: "matrix-studio-meta", children: [_jsxs("span", { className: "matrix-studio-chip", "data-channel": work.channel, children: [_jsx(Glyph, { name: CHANNEL_GLYPH[work.channel], size: 13 }), t(CHANNEL_LABEL[work.channel])] }), _jsx("span", { className: "matrix-studio-status", "data-status": work.status, children: t(STATUS_LABEL[work.status]) })] }), editing ? (_jsxs("form", { className: "matrix-studio-rename", "data-editing": work.id, onSubmit: event => {
                    event.preventDefault();
                    controls.onSaveTitle();
                }, children: [_jsx("input", { "aria-label": t('workTitle'), placeholder: t('untitled'), maxLength: WORK_TITLE_MAX, value: controls.draftTitle, autoFocus: true, onChange: event => { controls.onDraftTitle(event.target.value); }, onKeyDown: event => {
                            if (event.key === 'Escape') {
                                event.preventDefault();
                                controls.onCancelEdit();
                            }
                        } }), _jsxs("span", { className: "matrix-studio-rename-actions", children: [_jsx("button", { type: "submit", className: "matrix-studio-primary", "data-action": "save-title", children: t('saveEdit') }), _jsx("button", { type: "button", "data-action": "cancel-edit", onClick: controls.onCancelEdit, children: t('cancelEdit') })] })] })) : null, _jsx(CreationCanvas, { t: t, work: work, title: title, actions: _jsx(WorkActions, { t: t, work: work, controls: controls }), completeTurn: api.completeTurn, onAccept: patch => onAccept(work.id, patch), ...(publish !== undefined ? { publish } : {}), ...(wxDraft !== undefined ? { wxDraft } : {}) })] }));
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