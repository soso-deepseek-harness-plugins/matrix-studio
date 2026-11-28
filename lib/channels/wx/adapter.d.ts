/**
 * WeChat Official Account adapter.
 * Secrets are read from a vault. Search uses public web results and keeps only articles that open.
 */
import type { ChannelAdapter } from '../../shared/adapter.js';
import { type Work } from '../../shared/work.js';
import { type WebHit } from './articles.js';
import { type WxCredentials } from './credentials.js';
import { type WxHttp } from './http.js';
export interface WxVault {
    read(): Promise<WxCredentials | undefined>;
    write(credentials: WxCredentials): Promise<void>;
}
export interface WxWorks {
    read(id: string): Promise<Work>;
    save(work: Work): Promise<Work>;
}
export interface WxDeps {
    vault?: WxVault;
    works?: WxWorks;
    http?: WxHttp;
    search?: (query: string) => Promise<WebHit[]>;
    open?: (url: string) => Promise<string | undefined>;
    now?: () => string;
}
export declare function createWxAdapter(deps?: WxDeps): ChannelAdapter;
export declare const wxAdapter: ChannelAdapter;
//# sourceMappingURL=adapter.d.ts.map