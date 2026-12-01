/**
 * Host remote for the studio shell. Works are read from the active profile.
 * A harness session is bound when the host provides `ctx.sessions`. Listing works does not require one.
 */
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { AdapterOutcome } from '../shared/adapter.js';
import type { AcceptOutcome, Selection, TurnResult } from '../shared/patch.js';
import { type Evidence, type Patch, type Work, type WorkList } from '../shared/work.js';
import { WorkStore } from './store.js';
export declare class StudioRemote extends TypertRemoteService {
    readonly store: WorkStore;
    readonly profileDir: string | undefined;
    /** True when 提出块编辑 was installed on a host tool registry. */
    readonly patchToolRegistered: boolean;
    constructor(ctx: Context, config?: unknown);
    listWorks(): Promise<WorkList>;
    createWork(channel: string, accountId?: string): Promise<Work>;
    /** Migrate a version 1 official-account pair before the roster is read. */
    private prepareAccounts;
    /**
     * Bind a session onto a work that was saved before binding existed.
     * A work that already has an id is returned unchanged, so a restart does not mint a replacement log.
     */
    ensureSession(workId: string): Promise<Work>;
    addEvidence(workId: string, evidence: Evidence): Promise<Work>;
    renameWork(workId: string, title: string): Promise<Work>;
    deleteWork(workId: string): Promise<string>;
    acceptPatch(workId: string, patch: Patch): Promise<AcceptOutcome>;
    /**
     * The host can open an empty session log, but this package has no path that
     * submits a turn on a work's own session. The draft is left untouched.
     */
    completeTurn(workId: string, text: string, selection: Selection | null): Promise<TurnResult>;
    /**
     * Parse a patch payload that was already produced.
     * This is the path used when no tool registry was present. It does not submit a turn.
     */
    interpretTurn(payload: string): Promise<TurnResult>;
    callAdapter(channel: string, method: string, input: string): Promise<AdapterOutcome>;
}
//# sourceMappingURL=remote.d.ts.map