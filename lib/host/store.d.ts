import type { ChannelId } from '../shared/domain.js';
import { type Evidence, type Work, type WorkList } from '../shared/work.js';
export type { WorkList };
export declare function saveWork(worksDir: string, input: unknown): Promise<Work>;
export declare function readWork(worksDir: string, id: string): Promise<Work>;
export declare function listWorks(worksDir: string): Promise<WorkList>;
export declare class WorkStore {
    readonly worksDir: string | undefined;
    constructor(worksDir: string | undefined);
    list(): Promise<WorkList>;
    create(channel: ChannelId): Promise<Work>;
    /**
     * Keep a source on the work. Block text and revision numbers stay as they were.
     */
    addEvidence(workId: string, evidence: Evidence): Promise<Work>;
    /** Change the title only. Channel, status, blocks, and evidence stay on disk as stored. */
    rename(workId: string, title: string): Promise<Work>;
    remove(workId: string): Promise<void>;
}
//# sourceMappingURL=store.d.ts.map