/**
 * Two-step Xiaohongshu delivery. The first call only fills the form.
 * A submitted-but-unconfirmed result is stored as 待复核 and is not sent again.
 */
import type { AdapterOutcome, ChannelAdapter } from '../shared/adapter.js';
import type { WorkStore } from './store.js';
export declare function publishXhs(store: WorkStore, input: string, adapter?: Pick<ChannelAdapter, 'deliver' | 'loginStatus'>): Promise<AdapterOutcome>;
//# sourceMappingURL=xhs-publish.d.ts.map