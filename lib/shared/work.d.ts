/**
 * One work belongs to one channel. A patch is data until a later change accepts it.
 * Ordinary save writes the blocks it is given and does not bump revisions.
 */
import type { ChannelId } from './domain.js';
export declare const WORK_VERSION = 1;
export type WorkStatus = '创作中' | '待确认' | '已交付' | '待复核';
export declare const WORK_STATUSES: readonly WorkStatus[];
export declare const XHS_KINDS: readonly ["cover", "title", "paragraph", "tags"];
export declare const WX_KINDS: readonly ["cover", "title", "digest", "paragraph", "source"];
export declare const WORK_TITLE_MAX = 80;
export interface Block {
    id: string;
    kind: string;
    revision: number;
    text: string;
}
export interface Evidence {
    id: string;
    source: string;
    capturedAt: string;
    excerpt: string;
}
export interface Patch {
    blockId: string;
    baseRevision: number;
    replacement: string;
}
/** Official draft id returned after a successful write. The secret store does not hold this. */
export interface DeliveryReceipt {
    draftId: string;
}
export interface Work {
    version: typeof WORK_VERSION;
    id: string;
    channel: ChannelId;
    status: WorkStatus;
    title: string;
    blocks: Block[];
    evidence: Evidence[];
    /**
     * Harness session bound to this work.
     * Absent on files written before binding existed. The transcript stays in the host session.
     */
    sessionId?: string;
    /** Present after a draft write. Absent on works that have not been delivered. */
    receipt?: DeliveryReceipt;
    /** Official account this work belongs to. Xiaohongshu works omit it. */
    accountId?: string;
}
export declare class WorkStoreError extends Error {
    constructor(message: string);
}
export interface WorkFileError {
    id: string;
    message: string;
}
export interface WorkList {
    works: Work[];
    errors: WorkFileError[];
}
export declare function createWorkId(): string;
export declare function assertWorkId(id: string): string;
export declare function assertSessionId(id: unknown): string;
export declare function createBlock(id: string, kind: string, text: string): Block;
/** A new work records the channel and starts in 创作中. Revisions are untouched because there are no blocks yet. */
export declare function newWork(channel: ChannelId, id?: string, title?: string): Work;
/**
 * Append evidence and copy blocks so their text and revision stay the same.
 * This does not write the file.
 */
export declare function withEvidence(work: Work, evidence: Evidence): Work;
/** Replace the status. Block text, revision, title, and evidence stay as they were. */
export declare function withStatus(work: Work, status: WorkStatus): Work;
/** Record a draft id and mark the work delivered. Block text and revision stay as they were. */
export declare function withDelivery(work: Work, draftId: string): Work;
/** Replace the title. Block text, revision, status, and evidence stay as they were. */
export declare function withTitle(work: Work, title: string): Work;
/** A patch record. Creating one does not read or write a work. */
export declare function createPatch(blockId: string, baseRevision: number, replacement: string): Patch;
/** Record which official account owns the work. Block text and revision stay as they were. */
export declare function withAccount(work: Work, accountId: string): Work;
/** Record the harness session id. Block text, revision, and evidence stay as they were. */
export declare function withSession(work: Work, sessionId: string): Work;
export declare function parseWork(input: unknown): Work;
//# sourceMappingURL=work.d.ts.map