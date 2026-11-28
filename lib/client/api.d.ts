/** What the centre panel asks the host to do. The web client does not touch the filesystem. */
import type { AdapterMethod, AdapterOutcome } from '../shared/adapter.js';
import type { ChannelId } from '../shared/domain.js';
import type { Evidence, Work, WorkList } from '../shared/work.js';
export interface StudioApi {
    listWorks(): Promise<WorkList>;
    createWork(channel: ChannelId): Promise<Work>;
    /** Attach one evidence record. Block text and revision stay as stored. */
    addEvidence(workId: string, evidence: Evidence): Promise<Work>;
    /** Replace the title. Block text, revision, status, and evidence stay as stored. */
    renameWork(workId: string, title: string): Promise<Work>;
    deleteWork(workId: string): Promise<void>;
    callAdapter(channel: ChannelId, method: AdapterMethod, input?: string): Promise<AdapterOutcome>;
}
//# sourceMappingURL=api.d.ts.map