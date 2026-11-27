/** Registered domains. Only media can create works in this change. */
export type DomainId = 'media' | 'commerce' | 'office';
export type ChannelId = 'xhs' | 'wx';
export type PageId = 'config' | 'discover' | 'create';
export declare const PAGES: readonly PageId[];
export interface Domain {
    id: DomainId;
    enabled: boolean;
    /** Locale keys for future station names. Empty when the domain has channels. */
    stages: readonly string[];
    channels: readonly ChannelId[];
}
/**
 * Commerce and office station names are the ones registered when the studio
 * shell was planned. They are labels only: those domains have no channels.
 */
export declare const domains: readonly Domain[];
export declare function domainById(id: DomainId): Domain;
/** A work can be created only on a channel of an enabled domain. */
export declare function channelCreatable(channel: ChannelId): boolean;
//# sourceMappingURL=domain.d.ts.map