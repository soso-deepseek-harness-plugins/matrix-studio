/**
 * WeChat Official Account adapter.
 * Secrets are read from a vault. Search uses public web results and keeps only articles that open.
 */
import type { ChannelAdapter } from '../../shared/adapter.js';
import { type Work } from '../../shared/work.js';
import { type WebHit } from './articles.js';
import { type WxCredentials } from './credentials.js';
import { type WxHttp } from './http.js';
import { type WxDraftSettings } from './settings.js';
export interface WxVault {
    read(): Promise<WxCredentials | undefined>;
    write(credentials: WxCredentials): Promise<void>;
}
export interface WxWorks {
    read(id: string): Promise<Work>;
    save(work: Work): Promise<Work>;
    list?(): Promise<Work[]>;
}
export interface WxSettingsStore {
    read(): Promise<WxDraftSettings>;
    write(settings: WxDraftSettings): Promise<void>;
}
export interface WxCache {
    read(): Promise<unknown>;
    write(value: unknown): Promise<void>;
}
export interface WxDeps {
    vault?: WxVault;
    /** Mini-program AppID and AppSecret. The board is the only caller. */
    mpVault?: WxVault;
    settings?: WxSettingsStore;
    cache?: WxCache;
    works?: WxWorks;
    http?: WxHttp;
    search?: (query: string) => Promise<WebHit[]>;
    open?: (url: string) => Promise<string | undefined>;
    now?: () => string;
}
export declare function createWxAdapter(deps?: WxDeps): ChannelAdapter;
export declare const wxAdapter: ChannelAdapter;
//# sourceMappingURL=adapter.d.ts.map