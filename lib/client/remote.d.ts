/**
 * Client face of the host `studio` remote.
 * The web profile does not pre-mount third-party namespaces, so this contribution
 * is what creates `remote.studio`.
 */
import type { RemoteResult, TypertRemoteContribution, TypertRemoteNamespace } from '@deepseek-ai/dsh-typert-protocol';
import type { AdapterOutcome } from '../shared/adapter.js';
import type { AcceptOutcome, Selection, TurnResult } from '../shared/patch.js';
import type { Evidence, Patch, Work, WorkList } from '../shared/work.js';
declare module '@deepseek-ai/dsh-typert-protocol' {
    interface TypertRemoteMap {
        'studio/listWorks'(signal?: AbortSignal): Promise<RemoteResult<WorkList>>;
        'studio/createWork'(channel: string, accountId: string, signal?: AbortSignal): Promise<RemoteResult<Work>>;
        'studio/ensureSession'(workId: string, signal?: AbortSignal): Promise<RemoteResult<Work>>;
        'studio/addEvidence'(workId: string, evidence: Evidence, signal?: AbortSignal): Promise<RemoteResult<Work>>;
        'studio/renameWork'(workId: string, title: string, signal?: AbortSignal): Promise<RemoteResult<Work>>;
        'studio/deleteWork'(workId: string, signal?: AbortSignal): Promise<RemoteResult<string>>;
        'studio/acceptPatch'(workId: string, patch: Patch, signal?: AbortSignal): Promise<RemoteResult<AcceptOutcome>>;
        'studio/completeTurn'(workId: string, text: string, selection: Selection | null, signal?: AbortSignal): Promise<RemoteResult<TurnResult>>;
        'studio/interpretTurn'(payload: string, signal?: AbortSignal): Promise<RemoteResult<TurnResult>>;
        'studio/callAdapter'(channel: string, method: string, input: string, signal?: AbortSignal): Promise<RemoteResult<AdapterOutcome>>;
    }
    interface TypertRemoteNamespaceMap {
        studio: TypertRemoteNamespace<'studio'>;
    }
}
/** Mount this before reading `ctx.remote.studio`. Nothing else publishes the namespace. */
export declare const studioRemote: TypertRemoteContribution;
//# sourceMappingURL=remote.d.ts.map