import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Centre-column shell. It does not read a chat session: the left-sidebar row
 * opens this panel on its own. Config and discover are page state, not work state.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { domains } from '../shared/domain.js';
import { createWorkId } from '../shared/work.js';
import { layoutForWidth } from './layout.js';
import { ensureStyles } from './styles.js';
const DOMAIN_LABEL = {
    media: 'domainMedia',
    commerce: 'domainCommerce',
    office: 'domainOffice',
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
const STATUS_LABEL = {
    创作中: 'statusDrafting',
    待确认: 'statusPending',
    已交付: 'statusDelivered',
    待复核: 'statusReview',
};
/** Centre page. The slot passes locale `t` and the remote methods; a session id is not required. */
export function StudioMain({ t, listWorks, createWork, addEvidence, callAdapter }) {
    const api = useMemo(() => ({ listWorks, createWork, addEvidence, callAdapter }), [listWorks, createWork, addEvidence, callAdapter]);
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
    const domain = domains.find(item => item.id === domainId);
    const visible = works.filter(work => work.channel === channel);
    const selected = visible.find(work => work.id === selectedId);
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
        setSelectedId(current => {
            const work = works.find(item => item.id === current);
            return work?.channel === next ? current : undefined;
        });
    }
    const rootClass = host === 'main' ? 'matrix-studio matrix-studio-main' : 'matrix-studio';
    return (_jsxs("div", { ref: rootRef, className: rootClass, "data-studio": "shell", "data-layout": layout, "data-domain": activeDomain.id, "data-session": "none", children: [_jsxs("div", { className: "matrix-studio-bar", role: "tablist", "aria-label": t('panel'), children: [_jsx("span", { className: "matrix-studio-brand", children: t('panel') }), domains.map(item => (_jsx("button", { type: "button", role: "tab", "aria-selected": item.id === activeDomain.id, onClick: () => { setDomainId(item.id); }, children: t(DOMAIN_LABEL[item.id]) }, item.id)))] }), activeDomain.enabled ? (_jsx(EnabledDomain, { t: t, api: api, channel: channel, page: page, visible: visible, selected: selected, selectedId: selectedId, loading: loading, errors: errors, notice: notice, onChannel: chooseChannel, onPage: setPage, onSelect: setSelectedId, onCreate: () => { void create(); }, onKeep: keepEvidence })) : (_jsxs("section", { children: [_jsx("p", { children: t('disabledDomain') }), _jsx("ol", { className: "matrix-studio-stages", "aria-label": t('stages'), children: activeDomain.stages.map(stage => _jsx("li", { children: t(stage) }, stage)) })] }))] }));
}
function EnabledDomain(props) {
    const { t, channel, page, visible, selected, loading, errors, notice } = props;
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: "matrix-studio-sub", role: "tablist", "aria-label": t('domainMedia'), children: ['xhs', 'wx'].map(item => (_jsx("button", { type: "button", role: "tab", "aria-selected": item === channel, onClick: () => { props.onChannel(item); }, children: t(CHANNEL_LABEL[item]) }, item))) }), _jsxs("div", { className: "matrix-studio-split", children: [_jsxs("div", { className: "matrix-studio-list", role: "list", "aria-label": t('works'), children: [loading ? _jsx("p", { className: "matrix-studio-muted", children: t('loading') }) : null, !loading && visible.length === 0 ? (_jsx("p", { className: "matrix-studio-muted", "data-empty": "works", children: t('emptyWorks') })) : null, visible.map(work => (_jsxs("button", { type: "button", role: "listitem", className: "matrix-studio-work", "data-work-id": work.id, "aria-current": work.id === props.selectedId ? 'true' : undefined, onClick: () => { props.onSelect(work.id); }, children: [_jsx("span", { children: work.title.length > 0 ? work.title : t('untitled') }), _jsxs("small", { children: [t(STATUS_LABEL[work.status]), " \u00B7 ", t(CHANNEL_LABEL[work.channel])] })] }, work.id))), errors.map(error => (_jsx("p", { role: "alert", children: t('corruptWork', { id: error.id }) }, error.id))), notice !== undefined ? _jsx("p", { role: "alert", children: notice }) : null, loading ? null : _jsx("button", { type: "button", onClick: props.onCreate, children: t('newWork') })] }), _jsxs("div", { className: "matrix-studio-desk", children: [_jsx("div", { className: "matrix-studio-pages", role: "tablist", "aria-label": t('pages'), children: ['config', 'discover', 'create'].map(item => (_jsx("button", { type: "button", role: "tab", "data-page-tab": item, "aria-selected": item === page, onClick: () => { props.onPage(item); }, children: t(PAGE_LABEL[item]) }, item))) }), _jsx(PageBody, { t: t, api: props.api, channel: channel, page: page, selected: selected, onKeep: props.onKeep })] })] })] }));
}
function PageBody({ t, api, channel, page, selected, onKeep, }) {
    if (page === 'config')
        return _jsx(ConfigPage, { t: t, api: api, channel: channel });
    if (page === 'discover') {
        return _jsx(DiscoverPage, { t: t, api: api, channel: channel, selected: selected, onKeep: onKeep });
    }
    return _jsx(CreatePage, { t: t, selected: selected });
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
    return (_jsxs("section", { "data-page": "config", children: [_jsx("p", { children: t('configLead') }), _jsxs("p", { children: [t('install'), ": ", install?.status === 'unavailable' ? t('unavailable') : install?.reason] }), _jsxs("p", { children: [t('login'), ": ", login?.status === 'unavailable' ? t('unavailable') : login?.reason] })] }));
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
    return (_jsxs("section", { "data-page": "discover", children: [_jsx("p", { children: t('discoverLead') }), _jsxs("form", { onSubmit: event => { void onSubmit(event); }, children: [_jsx("input", { "aria-label": t('searchQuery'), value: query, onChange: event => { setQuery(event.target.value); } }), _jsx("button", { type: "submit", children: t('search') })] }), pending !== undefined ? (_jsxs("article", { className: "matrix-studio-result", "data-search-result": pending.excerpt, children: [_jsx("p", { children: pending.excerpt }), result?.status === 'unavailable' ? (_jsxs(_Fragment, { children: [_jsx("p", { "data-adapter": "unavailable", children: t('unavailable') }), _jsx("p", { children: t('searchKeptLead') })] })) : null, kept ? _jsx("p", { children: t('keptEvidence') }) : (_jsx("button", { type: "button", onClick: () => { void keep(); }, children: t('keepEvidence') })), keepNotice !== undefined ? _jsx("p", { role: "alert", children: keepNotice }) : null] })) : null] }));
}
function CreatePage({ t, selected }) {
    return (_jsxs("section", { "data-page": "create", children: [_jsx("p", { children: t('createLead') }), selected === undefined ? _jsx("p", { className: "matrix-studio-muted", children: t('noSelection') }) : (_jsxs(_Fragment, { children: [_jsx("strong", { children: selected.title.length > 0 ? selected.title : t('untitled') }), _jsx("p", { children: t(CHANNEL_LABEL[selected.channel]) }), _jsx("p", { children: t(STATUS_LABEL[selected.status]) }), selected.evidence.length > 0 ? (_jsx("ul", { "aria-label": t('evidence'), children: selected.evidence.map(item => _jsx("li", { children: item.excerpt }, item.id)) })) : null] }))] }));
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