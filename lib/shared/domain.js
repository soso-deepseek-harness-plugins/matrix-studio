/** Registered domains. Only media can create works in this change. */
export const PAGES = ['config', 'discover', 'create'];
/**
 * Commerce and office station names are the ones registered when the studio
 * shell was planned. They are labels only: those domains have no channels.
 */
export const domains = [
    {
        id: 'media',
        enabled: true,
        stages: [],
        channels: ['xhs', 'wx'],
    },
    {
        id: 'commerce',
        enabled: false,
        stages: [
            'stageCommercePool',
            'stageCommerceScreen',
            'stageCommerceComments',
            'stageCommerceDecision',
            'stageCommerceListing',
            'stageCommerceImages',
        ],
        channels: [],
    },
    {
        id: 'office',
        enabled: false,
        stages: [
            'stageOfficeInbox',
            'stageOfficePoints',
            'stageOfficeDraft',
            'stageOfficeDeck',
            'stageOfficeExport',
        ],
        channels: [],
    },
];
export function domainById(id) {
    const found = domains.find(domain => domain.id === id);
    if (found === undefined)
        throw new Error(`unknown domain ${id}`);
    return found;
}
/** A work can be created only on a channel of an enabled domain. */
export function channelCreatable(channel) {
    return domains.some(domain => domain.enabled && domain.channels.includes(channel));
}
//# sourceMappingURL=domain.js.map