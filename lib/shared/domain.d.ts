/** Domain contract. Each level-1 module registers a descriptor; this file keeps the shared types. */
export type DomainId = 'media' | 'commerce' | 'office' | 'stock';
export type ChannelId = 'xhs' | 'wx';
export type PageId = 'config' | 'create' | 'board';
export declare const PAGES: readonly PageId[];
/** 公众号 has a data board. Other channels stay on config and create. */
export declare function pagesFor(channel: ChannelId): readonly PageId[];
export interface Domain {
    id: DomainId;
    enabled: boolean;
    /** Locale keys for future station names. Empty when the domain has channels. */
    stages: readonly string[];
    channels: readonly ChannelId[];
}
//# sourceMappingURL=domain.d.ts.map