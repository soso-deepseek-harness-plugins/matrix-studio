/**
 * Xiaohongshu adapter. The five capability methods plus install, QR login, and logout
 * all go through xiaohongshu-skill. Pages never see the command lines.
 */
import { type ChannelAdapter } from '../../../../shared/adapter.js';
import { type XhsCli } from './cli.js';
export declare function createXhsAdapter(cli: XhsCli): ChannelAdapter;
export declare const xhsAdapter: ChannelAdapter;
//# sourceMappingURL=adapter.d.ts.map