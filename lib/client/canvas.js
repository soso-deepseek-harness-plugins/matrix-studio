import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Creation canvas. The note is a pure rendering of the work's blocks.
 * A patch stays beside its block until the user accepts or rejects it.
 */
import { useState } from 'react';
import { selectionFor, visiblePatches, } from '../shared/patch.js';
import { arrangeBlocks } from '../shared/render.js';
import { Glyph } from './glyphs.js';
export function CreationCanvas({ t, work, title, actions, completeTurn, onAccept, }) {
    const [boundId, setBoundId] = useState(work.id);
    const [selectedId, setSelectedId] = useState(undefined);
    const [draft, setDraft] = useState('');
    const [lines, setLines] = useState([]);
    const [pending, setPending] = useState([]);
    const [notice, setNotice] = useState(undefined);
    const [sending, setSending] = useState(false);
    if (work.id !== boundId) {
        setBoundId(work.id);
        setSelectedId(undefined);
        setDraft('');
        setLines([]);
        setPending([]);
        setNotice(undefined);
    }
    const arranged = arrangeBlocks(work.channel, work.blocks);
    const selectedBlock = selectedId === undefined
        ? undefined
        : work.blocks.find(block => block.id === selectedId);
    const quote = selectedBlock === undefined ? undefined : selectionFor(selectedBlock);
    function choose(blockId) {
        if (!work.blocks.some(item => item.id === blockId))
            return;
        setSelectedId(blockId);
        setNotice(undefined);
    }
    function clearSelection() {
        setSelectedId(undefined);
    }
    async function send(event) {
        event.preventDefault();
        const text = draft.trim();
        if (text.length === 0 || sending)
            return;
        const attachment = quote;
        setSending(true);
        setNotice(undefined);
        setLines(current => [...current, { role: 'user', text, ...(attachment !== undefined ? { selection: attachment } : {}) }]);
        try {
            const result = await completeTurn(work.id, text, attachment);
            if (result.unavailable !== undefined) {
                setNotice(t('turnUnavailable'));
                return;
            }
            const shown = visiblePatches(attachment, result.patches);
            if (result.prose.trim().length > 0) {
                setLines(current => [...current, { role: 'assistant', text: result.prose }]);
            }
            if (shown.length === 0)
                return;
            setPending(shown);
            setDraft('');
        }
        catch {
            setNotice(t('turnFailed'));
        }
        finally {
            setSending(false);
        }
    }
    async function accept(patch) {
        const outcome = await onAccept(patch);
        if (outcome.status !== 'accepted') {
            setNotice(t('stalePatch'));
            return;
        }
        setPending(current => current.filter(item => item.blockId !== patch.blockId || item.baseRevision !== patch.baseRevision));
        setNotice(undefined);
    }
    function reject(patch) {
        setPending(current => current.filter(item => item !== patch));
        setNotice(undefined);
    }
    return (_jsxs("div", { className: "matrix-studio-canvas", children: [_jsxs("article", { className: "matrix-studio-sheet", "aria-label": t('draft'), children: [_jsxs("div", { className: "matrix-studio-sheet-head", children: [_jsx("h2", { children: title }), actions] }), _jsx(Note, { t: t, work: work, arranged: arranged, selectedId: quote?.blockId, pending: pending, onChoose: choose, onAccept: accept, onReject: reject }), _jsxs("div", { className: "matrix-studio-evidence-block", children: [_jsx("h3", { children: t('evidence') }), work.evidence.length > 0 ? (_jsx("ul", { className: "matrix-studio-evidence", "aria-label": t('evidence'), children: work.evidence.map(item => (_jsxs("li", { children: [_jsx(Glyph, { name: "pin", size: 13 }), _jsx("span", { children: item.excerpt })] }, item.id))) })) : _jsx("p", { className: "matrix-studio-hint", children: t('noEvidence') })] })] }), _jsxs("form", { className: "matrix-studio-talk", "aria-label": t('talk'), onSubmit: event => { void send(event); }, children: [_jsx("p", { className: "matrix-studio-hint", "data-bound-session": work.sessionId ?? '', children: work.sessionId === undefined ? t('sessionMissing') : t('boundSession', { id: work.sessionId }) }), _jsx("div", { className: "matrix-studio-transcript", "aria-label": t('transcript'), children: lines.map((line, index) => (_jsx("p", { "data-role": line.role, "data-block-id": line.selection?.blockId ?? '', "data-revision": line.selection !== undefined ? String(line.selection.revision) : '', "data-quote": line.selection?.quote ?? '', children: line.text }, `${line.role}-${index}`))) }), quote !== undefined ? (_jsxs("span", { className: "matrix-studio-quote", "data-selection": quote.blockId, "data-revision": quote.revision, "data-quote": quote.quote, children: [_jsx("span", { children: quote.quote }), _jsx("button", { type: "button", onClick: clearSelection, children: t('clearSelection') })] })) : (_jsx("span", { className: "matrix-studio-hint", "data-selection": "none", children: t('noBlockSelected') })), _jsxs("label", { className: "matrix-studio-ask", children: [_jsx("span", { children: t('askBlock') }), _jsx("textarea", { "aria-label": t('askBlock'), placeholder: t('askPlaceholder'), rows: 3, value: draft, onChange: event => { setDraft(event.target.value); } })] }), _jsx("div", { className: "matrix-studio-actions", children: _jsx("button", { type: "submit", className: "matrix-studio-primary", disabled: sending, children: t('sendTurn') }) }), notice !== undefined ? _jsx("p", { role: "alert", className: "matrix-studio-alert", children: _jsx("span", { children: notice }) }) : null] })] }));
}
function Note({ t, work, arranged, selectedId, pending, onChoose, onAccept, onReject, }) {
    const blocks = [
        arranged.cover,
        arranged.title,
        arranged.digest,
        ...arranged.paragraphs,
        arranged.tags,
    ].filter((block) => block !== undefined);
    return (_jsxs("div", { className: "matrix-studio-note", "data-layout": work.channel, children: [arranged.cover !== undefined ? (_jsx("div", { className: "matrix-studio-cover", "data-kind": "cover", children: _jsx(BlockView, { t: t, block: arranged.cover, selected: selectedId === arranged.cover.id, pending: pending, onChoose: onChoose, onAccept: onAccept, onReject: onReject }) })) : null, blocks.filter(block => block.kind !== 'cover').map(block => (_jsx(BlockView, { t: t, block: block, selected: selectedId === block.id, pending: pending, onChoose: onChoose, onAccept: onAccept, onReject: onReject }, block.id))), blocks.length === 0 ? _jsx("p", { className: "matrix-studio-hint", children: t('noBlocks') }) : null] }));
}
function BlockView({ t, block, selected, pending, onChoose, onAccept, onReject, }) {
    const patch = pending.find(item => item.blockId === block.id);
    const stale = patch !== undefined && patch.baseRevision !== block.revision;
    const Tag = block.kind === 'title' ? 'h3' : 'div';
    return (_jsxs(Tag, { className: "matrix-studio-block-wrap", "data-kind": block.kind, children: [_jsx("button", { type: "button", className: "matrix-studio-block", "data-block-id": block.id, "data-kind": block.kind, "data-revision": block.revision, "aria-pressed": selected, "aria-label": block.text.length > 0 ? undefined : t('emptyCover'), onClick: () => { onChoose(block.id); }, children: block.text }), patch !== undefined ? (_jsxs("div", { className: "matrix-studio-suggest", "data-suggest": block.id, "data-state": stale ? 'stale' : 'pending', children: [_jsx("p", { children: patch.replacement }), stale ? _jsx("p", { className: "matrix-studio-hint", children: t('stalePatch') }) : null, _jsxs("span", { className: "matrix-studio-actions", children: [_jsx("button", { type: "button", className: "matrix-studio-primary", "data-action": "accept", "data-block-id": block.id, onClick: () => { void onAccept(patch); }, children: t('acceptPatch') }), _jsx("button", { type: "button", "data-action": "reject", "data-block-id": block.id, onClick: () => { onReject(patch); }, children: t('rejectPatch') })] })] })) : null] }));
}
//# sourceMappingURL=canvas.js.map