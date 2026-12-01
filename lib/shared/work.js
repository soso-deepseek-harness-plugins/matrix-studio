/**
 * One work belongs to one channel. A patch is data until a later change accepts it.
 * Ordinary save writes the blocks it is given and does not bump revisions.
 */
export const WORK_VERSION = 1;
export const WORK_STATUSES = ['创作中', '待确认', '已交付', '待复核'];
export const XHS_KINDS = ['cover', 'title', 'paragraph', 'tags'];
export const WX_KINDS = ['cover', 'title', 'digest', 'paragraph', 'source'];
const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{0,80}$/;
export const WORK_TITLE_MAX = 80;
export class WorkStoreError extends Error {
    constructor(message) {
        super(message);
        this.name = 'WorkStoreError';
    }
}
export function createWorkId() {
    return globalThis.crypto.randomUUID();
}
export function assertWorkId(id) {
    if (!ID_PATTERN.test(id))
        throw new WorkStoreError('invalid work id');
    return id;
}
export function assertSessionId(id) {
    return readId(id, 'session id');
}
export function createBlock(id, kind, text) {
    return { id, kind, revision: 1, text };
}
/** A new work records the channel and starts in 创作中. Revisions are untouched because there are no blocks yet. */
export function newWork(channel, id = createWorkId(), title = '') {
    return {
        version: WORK_VERSION,
        id,
        channel,
        status: '创作中',
        title,
        blocks: [],
        evidence: [],
    };
}
/**
 * Append evidence and copy blocks so their text and revision stay the same.
 * This does not write the file.
 */
export function withEvidence(work, evidence) {
    return {
        ...work,
        blocks: work.blocks.map(block => ({ ...block })),
        evidence: [...work.evidence, { ...evidence }],
    };
}
/** Replace the status. Block text, revision, title, and evidence stay as they were. */
export function withStatus(work, status) {
    return {
        ...work,
        status,
        blocks: work.blocks.map(block => ({ ...block })),
        evidence: work.evidence.map(item => ({ ...item })),
    };
}
/** Record a draft id and mark the work delivered. Block text and revision stay as they were. */
export function withDelivery(work, draftId) {
    return {
        ...withStatus(work, '已交付'),
        receipt: { draftId: readDraftId(draftId) },
    };
}
/** Replace the title. Block text, revision, status, and evidence stay as they were. */
export function withTitle(work, title) {
    const next = title.trim();
    if (next.length > WORK_TITLE_MAX)
        throw new WorkStoreError('invalid title');
    return {
        ...work,
        title: next,
        blocks: work.blocks.map(block => ({ ...block })),
        evidence: work.evidence.map(item => ({ ...item })),
    };
}
/** A patch record. Creating one does not read or write a work. */
export function createPatch(blockId, baseRevision, replacement) {
    return { blockId, baseRevision, replacement };
}
/** Record which official account owns the work. Block text and revision stay as they were. */
export function withAccount(work, accountId) {
    return {
        ...work,
        accountId: readId(accountId, 'account id'),
        blocks: work.blocks.map(block => ({ ...block })),
        evidence: work.evidence.map(item => ({ ...item })),
    };
}
/** Record the harness session id. Block text, revision, and evidence stay as they were. */
export function withSession(work, sessionId) {
    return {
        ...work,
        sessionId: assertSessionId(sessionId),
        blocks: work.blocks.map(block => ({ ...block })),
        evidence: work.evidence.map(item => ({ ...item })),
    };
}
export function parseWork(input) {
    if (input === null || typeof input !== 'object' || Array.isArray(input)) {
        throw new WorkStoreError('work must be an object');
    }
    const raw = input;
    if (raw.version !== WORK_VERSION)
        throw new WorkStoreError('invalid version');
    const id = readId(raw.id, 'work id');
    const channel = readChannel(raw.channel);
    const status = readStatus(raw.status);
    if (typeof raw.title !== 'string')
        throw new WorkStoreError('invalid title');
    if (raw.accountId !== undefined && channel !== 'wx')
        throw new WorkStoreError('invalid account');
    const accountId = raw.accountId === undefined ? undefined : readId(raw.accountId, 'account id');
    return {
        version: WORK_VERSION,
        id,
        channel,
        status,
        title: raw.title,
        blocks: parseBlocks(raw.blocks, channel),
        evidence: parseEvidence(raw.evidence),
        ...(raw.sessionId === undefined ? {} : { sessionId: assertSessionId(raw.sessionId) }),
        ...(raw.receipt === undefined ? {} : { receipt: parseReceipt(raw.receipt) }),
        ...(accountId !== undefined ? { accountId } : {}),
    };
}
function readDraftId(value) {
    const draftId = value.trim();
    if (draftId.length === 0 || draftId.length > 128 || /\s/.test(draftId)) {
        throw new WorkStoreError('invalid receipt');
    }
    return draftId;
}
function parseReceipt(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
        throw new WorkStoreError('invalid receipt');
    }
    const draftId = value.draftId;
    if (typeof draftId !== 'string')
        throw new WorkStoreError('invalid receipt');
    return { draftId: readDraftId(draftId) };
}
function readId(value, label) {
    if (typeof value !== 'string' || !ID_PATTERN.test(value))
        throw new WorkStoreError(`invalid ${label}`);
    return value;
}
function readChannel(value) {
    if (value === 'xhs' || value === 'wx')
        return value;
    throw new WorkStoreError('invalid channel');
}
function readStatus(value) {
    if (typeof value === 'string' && WORK_STATUSES.includes(value))
        return value;
    throw new WorkStoreError('invalid status');
}
function parseBlocks(value, channel) {
    if (!Array.isArray(value))
        throw new WorkStoreError('blocks must be a list');
    const kinds = channel === 'xhs' ? new Set(XHS_KINDS) : new Set(WX_KINDS);
    const seen = new Set();
    return value.map(item => {
        if (item === null || typeof item !== 'object' || Array.isArray(item))
            throw new WorkStoreError('invalid block');
        const raw = item;
        const id = readId(raw.id, 'block id');
        if (seen.has(id))
            throw new WorkStoreError('duplicate block id');
        seen.add(id);
        if (typeof raw.kind !== 'string' || !kinds.has(raw.kind))
            throw new WorkStoreError('invalid block kind');
        if (typeof raw.revision !== 'number' || !Number.isInteger(raw.revision) || raw.revision < 1) {
            throw new WorkStoreError('invalid revision');
        }
        if (typeof raw.text !== 'string')
            throw new WorkStoreError('invalid block text');
        return { id, kind: raw.kind, revision: raw.revision, text: raw.text };
    });
}
function parseEvidence(value) {
    if (!Array.isArray(value))
        throw new WorkStoreError('evidence must be a list');
    const seen = new Set();
    return value.map(item => {
        if (item === null || typeof item !== 'object' || Array.isArray(item))
            throw new WorkStoreError('invalid evidence');
        const raw = item;
        const id = readId(raw.id, 'evidence id');
        if (seen.has(id))
            throw new WorkStoreError('duplicate evidence id');
        seen.add(id);
        if (typeof raw.source !== 'string' || raw.source.length === 0)
            throw new WorkStoreError('invalid evidence source');
        if (typeof raw.capturedAt !== 'string' || raw.capturedAt.length === 0)
            throw new WorkStoreError('invalid captured time');
        if (typeof raw.excerpt !== 'string')
            throw new WorkStoreError('invalid excerpt');
        return { id, source: raw.source, capturedAt: raw.capturedAt, excerpt: raw.excerpt };
    });
}
//# sourceMappingURL=work.js.map