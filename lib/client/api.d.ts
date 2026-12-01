/** What the centre panel asks the host to do. The web client does not touch the filesystem. */
import type { AdapterMethod, AdapterOutcome } from '../shared/adapter.js';
import type { ChannelId } from '../shared/domain.js';
import type { AcceptOutcome, Selection, TurnResult } from '../shared/patch.js';
import type { Evidence, Patch, Work, WorkList } from '../shared/work.js';
export interface StudioApi {
    listWorks(): Promise<WorkList>;
    createWork(channel: ChannelId, accountId?: string): Promise<Work>;
    /** Bind a harness session when this work does not have one yet. The transcript stays on the host. */
    ensureSession(workId: string): Promise<Work>;
    /** Attach one evidence record. Block text and revision stay as stored. */
    addEvidence(workId: string, evidence: Evidence): Promise<Work>;
    /** Replace the title. Block text, revision, status, and evidence stay as stored. */
    renameWork(workId: string, title: string): Promise<Work>;
    deleteWork(workId: string): Promise<void>;
    /** Write one accepted patch. A stale base revision does not change the file. */
    acceptPatch(workId: string, patch: Patch): Promise<AcceptOutcome>;
    /**
     * Ask the host to run one turn for this work.
     * When the host cannot submit that turn, the result is unavailable and the draft is unchanged.
     */
    completeTurn(workId: string, text: string, selection: Selection | undefined): Promise<TurnResult>;
    callAdapter(channel: ChannelId, method: AdapterMethod, input?: string): Promise<AdapterOutcome>;
}
//# sourceMappingURL=api.d.ts.map