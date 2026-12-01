/**
 * One work belongs to one channel. A patch is data until a later change accepts it.
 * Ordinary save writes the blocks it is given and does not bump revisions.
 */

import type { ChannelId } from './domain.js'

export const WORK_VERSION = 1

export type WorkStatus = '创作中' | '待确认' | '已交付' | '待复核'

export const WORK_STATUSES: readonly WorkStatus[] = ['创作中', '待确认', '已交付', '待复核']

export const XHS_KINDS = ['cover', 'title', 'paragraph', 'tags'] as const
export const WX_KINDS = ['cover', 'title', 'digest', 'paragraph', 'source'] as const

const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{0,80}$/

export const WORK_TITLE_MAX = 80

export interface Block {
  id: string
  kind: string
  revision: number
  text: string
}

export interface Evidence {
  id: string
  source: string
  capturedAt: string
  excerpt: string
}

export interface Patch {
  blockId: string
  baseRevision: number
  replacement: string
}

/** Official draft id returned after a successful write. The secret store does not hold this. */
export interface DeliveryReceipt {
  draftId: string
}

export interface Work {
  version: typeof WORK_VERSION
  id: string
  channel: ChannelId
  status: WorkStatus
  title: string
  blocks: Block[]
  evidence: Evidence[]
  /**
   * Harness session bound to this work.
   * Absent on files written before binding existed. The transcript stays in the host session.
   */
  sessionId?: string
  /** Present after a draft write. Absent on works that have not been delivered. */
  receipt?: DeliveryReceipt
  /** Official account this work belongs to. Xiaohongshu works omit it. */
  accountId?: string
}

export class WorkStoreError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'WorkStoreError'
  }
}

export interface WorkFileError {
  id: string
  message: string
}

export interface WorkList {
  works: Work[]
  errors: WorkFileError[]
}

export function createWorkId(): string {
  return globalThis.crypto.randomUUID()
}

export function assertWorkId(id: string): string {
  if (!ID_PATTERN.test(id)) throw new WorkStoreError('invalid work id')
  return id
}

export function assertSessionId(id: unknown): string {
  return readId(id, 'session id')
}

export function createBlock(id: string, kind: string, text: string): Block {
  return { id, kind, revision: 1, text }
}

/** A new work records the channel and starts in 创作中. Revisions are untouched because there are no blocks yet. */
export function newWork(channel: ChannelId, id = createWorkId(), title = ''): Work {
  return {
    version: WORK_VERSION,
    id,
    channel,
    status: '创作中',
    title,
    blocks: [],
    evidence: [],
  }
}

/**
 * Append evidence and copy blocks so their text and revision stay the same.
 * This does not write the file.
 */
export function withEvidence(work: Work, evidence: Evidence): Work {
  return {
    ...work,
    blocks: work.blocks.map(block => ({ ...block })),
    evidence: [...work.evidence, { ...evidence }],
  }
}

/** Replace the status. Block text, revision, title, and evidence stay as they were. */
export function withStatus(work: Work, status: WorkStatus): Work {
  return {
    ...work,
    status,
    blocks: work.blocks.map(block => ({ ...block })),
    evidence: work.evidence.map(item => ({ ...item })),
  }
}

/** Record a draft id and mark the work delivered. Block text and revision stay as they were. */
export function withDelivery(work: Work, draftId: string): Work {
  return {
    ...withStatus(work, '已交付'),
    receipt: { draftId: readDraftId(draftId) },
  }
}

/** Replace the title. Block text, revision, status, and evidence stay as they were. */
export function withTitle(work: Work, title: string): Work {
  const next = title.trim()
  if (next.length > WORK_TITLE_MAX) throw new WorkStoreError('invalid title')
  return {
    ...work,
    title: next,
    blocks: work.blocks.map(block => ({ ...block })),
    evidence: work.evidence.map(item => ({ ...item })),
  }
}

/** A patch record. Creating one does not read or write a work. */
export function createPatch(blockId: string, baseRevision: number, replacement: string): Patch {
  return { blockId, baseRevision, replacement }
}

/** Record which official account owns the work. Block text and revision stay as they were. */
export function withAccount(work: Work, accountId: string): Work {
  return {
    ...work,
    accountId: readId(accountId, 'account id'),
    blocks: work.blocks.map(block => ({ ...block })),
    evidence: work.evidence.map(item => ({ ...item })),
  }
}

/** Record the harness session id. Block text, revision, and evidence stay as they were. */
export function withSession(work: Work, sessionId: string): Work {
  return {
    ...work,
    sessionId: assertSessionId(sessionId),
    blocks: work.blocks.map(block => ({ ...block })),
    evidence: work.evidence.map(item => ({ ...item })),
  }
}

export function parseWork(input: unknown): Work {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new WorkStoreError('work must be an object')
  }
  const raw = input as Record<string, unknown>
  if (raw.version !== WORK_VERSION) throw new WorkStoreError('invalid version')
  const id = readId(raw.id, 'work id')
  const channel = readChannel(raw.channel)
  const status = readStatus(raw.status)
  if (typeof raw.title !== 'string') throw new WorkStoreError('invalid title')
  if (raw.accountId !== undefined && channel !== 'wx') throw new WorkStoreError('invalid account')
  const accountId = raw.accountId === undefined ? undefined : readId(raw.accountId, 'account id')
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
  }
}

function readDraftId(value: string): string {
  const draftId = value.trim()
  if (draftId.length === 0 || draftId.length > 128 || /\s/.test(draftId)) {
    throw new WorkStoreError('invalid receipt')
  }
  return draftId
}

function parseReceipt(value: unknown): DeliveryReceipt {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new WorkStoreError('invalid receipt')
  }
  const draftId = (value as { draftId?: unknown }).draftId
  if (typeof draftId !== 'string') throw new WorkStoreError('invalid receipt')
  return { draftId: readDraftId(draftId) }
}

function readId(value: unknown, label: string): string {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new WorkStoreError(`invalid ${label}`)
  return value
}

function readChannel(value: unknown): ChannelId {
  if (value === 'xhs' || value === 'wx') return value
  throw new WorkStoreError('invalid channel')
}

function readStatus(value: unknown): WorkStatus {
  if (typeof value === 'string' && (WORK_STATUSES as readonly string[]).includes(value)) return value as WorkStatus
  throw new WorkStoreError('invalid status')
}

function parseBlocks(value: unknown, channel: ChannelId): Block[] {
  if (!Array.isArray(value)) throw new WorkStoreError('blocks must be a list')
  const kinds = channel === 'xhs' ? new Set<string>(XHS_KINDS) : new Set<string>(WX_KINDS)
  const seen = new Set<string>()
  return value.map(item => {
    if (item === null || typeof item !== 'object' || Array.isArray(item)) throw new WorkStoreError('invalid block')
    const raw = item as Record<string, unknown>
    const id = readId(raw.id, 'block id')
    if (seen.has(id)) throw new WorkStoreError('duplicate block id')
    seen.add(id)
    if (typeof raw.kind !== 'string' || !kinds.has(raw.kind)) throw new WorkStoreError('invalid block kind')
    if (typeof raw.revision !== 'number' || !Number.isInteger(raw.revision) || raw.revision < 1) {
      throw new WorkStoreError('invalid revision')
    }
    if (typeof raw.text !== 'string') throw new WorkStoreError('invalid block text')
    return { id, kind: raw.kind, revision: raw.revision, text: raw.text }
  })
}

function parseEvidence(value: unknown): Evidence[] {
  if (!Array.isArray(value)) throw new WorkStoreError('evidence must be a list')
  const seen = new Set<string>()
  return value.map(item => {
    if (item === null || typeof item !== 'object' || Array.isArray(item)) throw new WorkStoreError('invalid evidence')
    const raw = item as Record<string, unknown>
    const id = readId(raw.id, 'evidence id')
    if (seen.has(id)) throw new WorkStoreError('duplicate evidence id')
    seen.add(id)
    if (typeof raw.source !== 'string' || raw.source.length === 0) throw new WorkStoreError('invalid evidence source')
    if (typeof raw.capturedAt !== 'string' || raw.capturedAt.length === 0) throw new WorkStoreError('invalid captured time')
    if (typeof raw.excerpt !== 'string') throw new WorkStoreError('invalid excerpt')
    return { id, source: raw.source, capturedAt: raw.capturedAt, excerpt: raw.excerpt }
  })
}
