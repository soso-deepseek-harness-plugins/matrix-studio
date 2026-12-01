/** Registered domains. Only media can create works. The others stay closed. */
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
/**
 * Commerce and office still carry the station names registered with the shell.
 * The catalog shows those names as level 2. None of these domains can create a work.
 */
export declare const domains: readonly Domain[];
export declare function domainById(id: DomainId): Domain;
/** A work can be created only on a channel of an enabled domain. */
export declare function channelCreatable(channel: ChannelId): boolean;
//# sourceMappingURL=domain.d.ts.map