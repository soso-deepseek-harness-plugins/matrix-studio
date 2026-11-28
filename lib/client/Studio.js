import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Centre-column shell. It does not read a chat session: the left-sidebar row
 * opens this panel on its own. Config and discover are page state, not work state.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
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
    return (_jsxs("div", { ref: rootRef, className: rootClass, "data-studio": "shell", "data-layout": layout, "data-domain": activeDomain.id, "data-session": "none", children: [_jsxs("div", { className: "matrix-studio-bar", children: [_jsxs("span", { className: "matrix-studio-brand", children: [_jsx("span", { className: "matrix-studio-logo", "aria-hidden": "true", children: _jsx(StudioIcon, { size: 15 }) }), t('panel')] }), _jsx("div", { className: "matrix-studio-domains", role: "tablist", "aria-label": t('panel'), children: domains.map(item => (_jsxs("button", { type: "button", role: "tab", "data-enabled": item.enabled ? 'true' : 'false', "aria-selected": item.id === activeDomain.id, onClick: () => { chooseDomain(item.id); }, children: [_jsx(Glyph, { name: DOMAIN_GLYPH[item.id] }), t(DOMAIN_LABEL[item.id])] }, item.id))) })] }), activeDomain.enabled ? (_jsx(EnabledDomain, { t: t, api: api, channel: channel, page: page, visible: visible, selected: selected, selectedId: selectedId, channels: activeDomain.channels, loading: loading, errors: errors, notice: notice, onChannel: chooseChannel, onPage: setPage, onSelect: selectWork, onCreate: () => { void create(); }, onKeep: keepEvidence, onAccept: acceptBlock, controls: workControls })) : (_jsx("section", { className: "matrix-studio-soon", "data-domain-state": "soon", children: _jsxs("div", { className: "matrix-studio-soon-hero", children: [_jsx("span", { className: "matrix-studio-soon-mark", "aria-hidden": "true", children: _jsx(Glyph, { name: DOMAIN_GLYPH[activeDomain.id], size: 22 }) }), _jsx("p", { className: "matrix-studio-soon-title", children: t('comingSoon') })] }) }))] }));
}
function EnabledDomain(props) {
    const { t, channel, page, visible, selected, loading, errors, notice } = props;
    return (_jsxs("div", { className: "matrix-studio-split", children: [_jsxs("div", { className: "matrix-studio-list", children: [_jsx("div", { className: "matrix-studio-sub", role: "tablist", "aria-label": t('channels'), children: props.channels.map(item => (_jsxs("button", { type: "button", role: "tab", "data-channel": item, "aria-selected": item === channel, onClick: () => { props.onChannel(item); }, children: [_jsx(Glyph, { name: CHANNEL_GLYPH[item] }), t(CHANNEL_LABEL[item])] }, item))) }), _jsxs("div", { className: "matrix-studio-list-head", children: [_jsx("span", { children: t('works') }), loading ? null : _jsx("span", { className: "matrix-studio-count", children: visible.length })] }), _jsxs("div", { className: "matrix-studio-list-body", children: [loading ? _jsx("p", { className: "matrix-studio-muted", children: t('loading') }) : null, loading ? (_jsxs("div", { className: "matrix-studio-skeletons", "aria-hidden": "true", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {})] })) : null, errors.map(error => (_jsx(Alert, { children: t('corruptWork', { id: error.id }) }, error.id))), notice !== undefined ? _jsx(Alert, { children: notice }) : null, !loading && visible.length === 0 ? (_jsxs("div", { className: "matrix-studio-empty", children: [_jsx("span", { className: "matrix-studio-empty-mark", "aria-hidden": "true", children: _jsx(Glyph, { name: "file", size: 20 }) }), _jsx("p", { className: "matrix-studio-muted", "data-empty": "works", children: t('emptyWorks') }), _jsx("p", { className: "matrix-studio-hint", children: t('emptyWorksHint') })] })) : null, visible.length > 0 ? (_jsx("div", { role: "list", "aria-label": t('works'), children: visible.map(work => (_jsx(WorkRow, { t: t, work: work, selected: work.id === props.selectedId, controls: props.controls, onSelect: () => { props.onSelect(work.id); } }, work.id))) })) : null] }), loading ? null : (_jsxs("button", { type: "button", className: "matrix-studio-primary matrix-studio-new", onClick: props.onCreate, children: [_jsx(Glyph, { name: "plus" }), t('newWork')] }))] }), _jsxs("div", { className: "matrix-studio-desk", children: [_jsx("div", { className: "matrix-studio-pages", role: "tablist", "aria-label": t('pages'), children: ['config', 'discover', 'create'].map(item => (_jsxs("button", { type: "button", role: "tab", "data-page-tab": item, "aria-selected": item === page, onClick: () => { props.onPage(item); }, children: [_jsx(Glyph, { name: PAGE_GLYPH[item] }), t(PAGE_LABEL[item])] }, item))) }), _jsx(PageBody, { t: t, api: props.api, channel: channel, page: page, selected: selected, controls: props.controls, onKeep: props.onKeep, onAccept: props.onAccept })] })] }));
}
function PageBody({ t, api, channel, page, selected, controls, onKeep, onAccept, }) {
    if (page === 'config')
        return _jsx(ConfigPage, { t: t, api: api, channel: channel });
    if (page === 'discover') {
        return _jsx(DiscoverPage, { t: t, api: api, channel: channel, selected: selected, onKeep: onKeep });
    }
    return _jsx(CreatePage, { t: t, api: api, selected: selected, controls: controls, onAccept: onAccept });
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
function ConfigPage({ t, api, channel }) {
    const [install, setInstall] = useState(undefined);
    const [login, setLogin] = useState(undefined);
    useEffect(() => {
        let cancel = false;
        void api.callAdapter(channel, 'installStatus').then(result => { if (!cancel)
            setInstall(result); });
        void api.callAdapter(channel, 'loginStatus').then(result => { if (!cancel)
            setLogin(result); });
        return () => { cancel = true; };
    }, [api, channel]);
    return (_jsxs("section", { className: "matrix-studio-page", "data-page": "config", children: [_jsx("p", { className: "matrix-studio-lead", children: t('configLead') }), _jsxs("div", { className: "matrix-studio-stats", children: [_jsx(StatusCard, { t: t, glyph: "plug", label: t('install'), outcome: install }), _jsx(StatusCard, { t: t, glyph: "user", label: t('login'), outcome: login })] })] }));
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
function DiscoverPage({ t, api, channel, selected, onKeep, }) {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState(undefined);
    const [pending, setPending] = useState(undefined);
    const [kept, setKept] = useState(false);
    const [keepNotice, setKeepNotice] = useState(undefined);
    useEffect(() => {
        setResult(undefined);
        setPending(undefined);
        setKept(false);
        setKeepNotice(undefined);
    }, [channel]);
    async function onSubmit(event) {
        event.preventDefault();
        setKept(false);
        setKeepNotice(undefined);
        const outcome = await api.callAdapter(channel, 'search', query);
        setResult(outcome);
        const excerpt = query.trim();
        if (excerpt.length === 0) {
            setPending(undefined);
            return;
        }
        setPending({
            id: createWorkId(),
            source: channel,
            capturedAt: new Date().toISOString(),
            excerpt,
        });
    }
    async function keep() {
        if (pending === undefined)
            return;
        if (selected === undefined) {
            setKeepNotice(t('keepNeedsWork'));
            return;
        }
        setKeepNotice(undefined);
        try {
            await onKeep(pending);
            setKept(true);
        }
        catch {
            setKeepNotice(t('keepFailed'));
        }
    }
    return (_jsxs("section", { className: "matrix-studio-page", "data-page": "discover", children: [_jsx("p", { className: "matrix-studio-lead", children: t('discoverLead') }), _jsxs("form", { className: "matrix-studio-search", onSubmit: event => { void onSubmit(event); }, children: [_jsx(Glyph, { name: "search" }), _jsx("input", { "aria-label": t('searchQuery'), placeholder: t('searchQuery'), value: query, onChange: event => { setQuery(event.target.value); } }), _jsx("button", { type: "submit", className: "matrix-studio-primary", children: t('search') })] }), pending !== undefined ? (_jsxs("article", { className: "matrix-studio-result", "data-search-result": pending.excerpt, children: [_jsxs("div", { className: "matrix-studio-result-head", children: [_jsx(Glyph, { name: "search", size: 14 }), _jsx("strong", { children: pending.excerpt })] }), result?.status === 'unavailable' ? (_jsxs(_Fragment, { children: [_jsx("p", { "data-adapter": "unavailable", children: t('unavailable') }), _jsx("p", { className: "matrix-studio-hint", children: t('searchKeptLead') })] })) : null, kept ? (_jsxs("p", { className: "matrix-studio-kept", children: [_jsx(Glyph, { name: "check", size: 14 }), t('keptEvidence')] })) : (_jsxs("button", { type: "button", className: "matrix-studio-primary", onClick: () => { void keep(); }, children: [_jsx(Glyph, { name: "pin", size: 14 }), t('keepEvidence')] })), keepNotice !== undefined ? _jsx(Alert, { children: keepNotice }) : null] })) : null] }));
}
function CreatePage({ t, api, selected, controls, onAccept, }) {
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
    return (_jsxs("section", { className: "matrix-studio-page", "data-page": "create", children: [_jsxs("div", { className: "matrix-studio-meta", children: [_jsxs("span", { className: "matrix-studio-chip", "data-channel": work.channel, children: [_jsx(Glyph, { name: CHANNEL_GLYPH[work.channel], size: 13 }), t(CHANNEL_LABEL[work.channel])] }), _jsx("span", { className: "matrix-studio-status", "data-status": work.status, children: t(STATUS_LABEL[work.status]) })] }), _jsx(CreationCanvas, { t: t, work: work, title: title, actions: _jsx(WorkActions, { t: t, work: work, controls: controls }), completeTurn: api.completeTurn, onAccept: patch => onAccept(work.id, patch) })] }));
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