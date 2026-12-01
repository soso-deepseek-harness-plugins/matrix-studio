/**
 * Client face of the host `studio` remote.
 * The web profile does not pre-mount third-party namespaces, so this contribution
 * is what creates `remote.studio`.
 */
import type { RemoteResult, TypertRemoteContribution, TypertRemoteNamespace } from '@deepseek-ai/dsh-typert-protocol'
import type { AdapterOutcome } from '../shared/adapter.js'
import type { AcceptOutcome, Selection, TurnResult } from '../shared/patch.js'
import type { Evidence, Patch, Work, WorkList } from '../shared/work.js'

function strictCodec(typeSymbol: string, parse: (value: unknown) => unknown): TypertRemoteContribution['descriptors'][number]['result'] {
  return {
    mode: 'strict',
    typeSymbol,
    create: () => ({ parse }),
    jsonSchema: { description: typeSymbol },
  }
}

declare module '@deepseek-ai/dsh-typert-protocol' {
  interface TypertRemoteMap {
    'studio/listWorks'(signal?: AbortSignal): Promise<RemoteResult<WorkList>>
    'studio/createWork'(channel: string, accountId: string, signal?: AbortSignal): Promise<RemoteResult<Work>>
    'studio/ensureSession'(workId: string, signal?: AbortSignal): Promise<RemoteResult<Work>>
    'studio/addEvidence'(workId: string, evidence: Evidence, signal?: AbortSignal): Promise<RemoteResult<Work>>
    'studio/renameWork'(workId: string, title: string, signal?: AbortSignal): Promise<RemoteResult<Work>>
    'studio/deleteWork'(workId: string, signal?: AbortSignal): Promise<RemoteResult<string>>
    'studio/acceptPatch'(workId: string, patch: Patch, signal?: AbortSignal): Promise<RemoteResult<AcceptOutcome>>
    'studio/completeTurn'(
      workId: string,
      text: string,
      selection: Selection | null,
      signal?: AbortSignal,
    ): Promise<RemoteResult<TurnResult>>
    'studio/interpretTurn'(payload: string, signal?: AbortSignal): Promise<RemoteResult<TurnResult>>
    'studio/callAdapter'(
      channel: string,
      method: string,
      input: string,
      signal?: AbortSignal,
    ): Promise<RemoteResult<AdapterOutcome>>
  }

  interface TypertRemoteNamespaceMap {
    studio: TypertRemoteNamespace<'studio'>
  }
}

const stringCodec = strictCodec('string', value => {
  if (typeof value !== 'string') throw new Error('matrix-studio: remote argument must be a string')
  return value
})

const identity = (typeSymbol: string) => strictCodec(typeSymbol, value => value)

const patchCodec = strictCodec('matrix-studio#Patch', (value): Patch => {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('matrix-studio: patch must be an object')
  }
  const raw = value as Record<string, unknown>
  if (typeof raw.blockId !== 'string' || raw.blockId.length === 0) throw new Error('matrix-studio: patch block is missing')
  if (typeof raw.baseRevision !== 'number' || !Number.isInteger(raw.baseRevision) || raw.baseRevision < 1) {
    throw new Error('matrix-studio: patch revision is missing')
  }
  if (typeof raw.replacement !== 'string') throw new Error('matrix-studio: patch text is missing')
  return { blockId: raw.blockId, baseRevision: raw.baseRevision, replacement: raw.replacement }
})

const selectionCodec = strictCodec('matrix-studio#Selection', (value): Selection | null => {
  if (value === null) return null
  if (value === undefined || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('matrix-studio: selection must be an object')
  }
  const raw = value as Record<string, unknown>
  if (typeof raw.blockId !== 'string' || raw.blockId.length === 0) throw new Error('matrix-studio: selection block is missing')
  if (typeof raw.quote !== 'string') throw new Error('matrix-studio: selection quote is missing')
  if (typeof raw.revision !== 'number' || !Number.isInteger(raw.revision) || raw.revision < 1) {
    throw new Error('matrix-studio: selection revision is missing')
  }
  return { blockId: raw.blockId, quote: raw.quote, revision: raw.revision }
})

const evidenceCodec = strictCodec('matrix-studio#Evidence', (value): Evidence => {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('matrix-studio: evidence must be an object')
  }
  const raw = value as Record<string, unknown>
  if (typeof raw.id !== 'string' || raw.id.length === 0) throw new Error('matrix-studio: evidence id is missing')
  if (typeof raw.source !== 'string' || raw.source.length === 0) throw new Error('matrix-studio: evidence source is missing')
  if (typeof raw.capturedAt !== 'string' || raw.capturedAt.length === 0) throw new Error('matrix-studio: evidence time is missing')
  if (typeof raw.excerpt !== 'string') throw new Error('matrix-studio: evidence excerpt is missing')
  return { id: raw.id, source: raw.source, capturedAt: raw.capturedAt, excerpt: raw.excerpt }
})

/** Mount this before reading `ctx.remote.studio`. Nothing else publishes the namespace. */
export const studioRemote: TypertRemoteContribution = {
  package: 'matrix-studio',
  descriptors: [{
    id: 'matrix-studio#studio/listWorks',
    service: 'studio',
    namespace: 'studio',
    method: 'listWorks',
    invocation: { kind: 'direct' },
    parameters: [],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#WorkList'),
  }, {
    id: 'matrix-studio#studio/createWork',
    service: 'studio',
    namespace: 'studio',
    method: 'createWork',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'channel', wire: 'channel', source: 'json', codec: stringCodec },
      { name: 'accountId', wire: 'accountId', source: 'json', codec: stringCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#Work'),
  }, {
    id: 'matrix-studio#studio/ensureSession',
    service: 'studio',
    namespace: 'studio',
    method: 'ensureSession',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#Work'),
  }, {
    id: 'matrix-studio#studio/addEvidence',
    service: 'studio',
    namespace: 'studio',
    method: 'addEvidence',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
      { name: 'evidence', wire: 'evidence', source: 'json', codec: evidenceCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#Work'),
  }, {
    id: 'matrix-studio#studio/renameWork',
    service: 'studio',
    namespace: 'studio',
    method: 'renameWork',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
      { name: 'title', wire: 'title', source: 'json', codec: stringCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#Work'),
  }, {
    id: 'matrix-studio#studio/deleteWork',
    service: 'studio',
    namespace: 'studio',
    method: 'deleteWork',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: stringCodec,
  }, {
    id: 'matrix-studio#studio/acceptPatch',
    service: 'studio',
    namespace: 'studio',
    method: 'acceptPatch',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
      { name: 'patch', wire: 'patch', source: 'json', codec: patchCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#AcceptOutcome'),
  }, {
    id: 'matrix-studio#studio/completeTurn',
    service: 'studio',
    namespace: 'studio',
    method: 'completeTurn',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
      { name: 'text', wire: 'text', source: 'json', codec: stringCodec },
      { name: 'selection', wire: 'selection', source: 'json', codec: selectionCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#TurnResult'),
  }, {
    id: 'matrix-studio#studio/interpretTurn',
    service: 'studio',
    namespace: 'studio',
    method: 'interpretTurn',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'payload', wire: 'payload', source: 'json', codec: stringCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#TurnResult'),
  }, {
    id: 'matrix-studio#studio/callAdapter',
    service: 'studio',
    namespace: 'studio',
    method: 'callAdapter',
    invocation: { kind: 'direct' },
    parameters: [
      { name: 'channel', wire: 'channel', source: 'json', codec: stringCodec },
      { name: 'method', wire: 'method', source: 'json', codec: stringCodec },
      { name: 'input', wire: 'input', source: 'json', codec: stringCodec },
    ],
    cancellation: { parameter: 'signal' },
    result: identity('matrix-studio#AdapterOutcome'),
  }],
}
