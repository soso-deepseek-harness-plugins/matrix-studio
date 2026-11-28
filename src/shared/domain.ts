/** Registered domains. Only media can create works. The others stay closed. */

export type DomainId = 'media' | 'commerce' | 'office' | 'stock'

export type ChannelId = 'xhs' | 'wx'

export type PageId = 'config' | 'discover' | 'create'

export const PAGES: readonly PageId[] = ['config', 'discover', 'create']

export interface Domain {
  id: DomainId
  enabled: boolean
  /** Locale keys for future station names. Empty when the domain has channels. */
  stages: readonly string[]
  channels: readonly ChannelId[]
}

/**
 * Commerce and office still carry the station names registered with the shell.
 * Closed domains do not show those names, and none of them can create a work.
 */
export const domains: readonly Domain[] = [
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
  {
    id: 'stock',
    enabled: false,
    stages: [],
    channels: [],
  },
]

export function domainById(id: DomainId): Domain {
  const found = domains.find(domain => domain.id === id)
  if (found === undefined) throw new Error(`unknown domain ${id}`)
  return found
}

/** A work can be created only on a channel of an enabled domain. */
export function channelCreatable(channel: ChannelId): boolean {
  return domains.some(domain => domain.enabled && domain.channels.includes(channel))
}
