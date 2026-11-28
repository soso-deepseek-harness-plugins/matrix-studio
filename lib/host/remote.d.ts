/**
 * Host remote for the studio shell. Works are read from the active profile.
 * No session service is required.
 */
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { AdapterOutcome } from '../shared/adapter.js';
import { type Evidence, type Work, type WorkList } from '../shared/work.js';
import { WorkStore } from './store.js';
export declare class StudioRemote extends TypertRemoteService {
    readonly store: WorkStore;
    readonly profileDir: string | undefined;
    constructor(ctx: Context, config?: unknown);
    listWorks(): Promise<WorkList>;
    createWork(channel: string): Promise<Work>;
    addEvidence(workId: string, evidence: Evidence): Promise<Work>;
    renameWork(workId: string, title: string): Promise<Work>;
    deleteWork(workId: string): Promise<string>;
    callAdapter(channel: string, method: string, input: string): Promise<AdapterOutcome>;
}
//# sourceMappingURL=remote.d.ts.map