/** Route a shell request to the channel adapter. */
import type { AdapterOutcome, ChannelAdapter } from '../shared/adapter.js';
export declare function invokeAdapter(adapter: ChannelAdapter, method: string, input?: string): Promise<AdapterOutcome>;
export declare function dispatchAdapter(channel: string, method: string, input?: string): Promise<AdapterOutcome>;
//# sourceMappingURL=adapters.d.ts.map