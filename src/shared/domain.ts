/** Registered domains. Only media can create works. The others stay closed. */

export type DomainId = 'media' | 'commerce' | 'office' | 'stock'

export type ChannelId = 'xhs' | 'wx'

export type PageId = 'config' | 'create' | 'board'

export const PAGES: readonly PageId[] = ['config', 'create']

/** 公众号 has a data board. Other channels stay on config and create. */
export function pagesFor(channel: ChannelId): readonly PageId[] {
  if (channel === 'wx') return ['config', 'create', 'board']
  return PAGES
}

export interface Domain {
  id: DomainId
  enabled: boolean
  /** Locale keys for future station names. Empty when the domain has channels. */
  stages: readonly string[]
  channels: readonly ChannelId[]
}

/**
 * Commerce and office still carry the station names registered with the shell.
 * The catalog shows those names as level 2. None of these domains can create a work.
 */
export const domains: readonly Domain[] = [
  {
    id: 'media',
    enabled: true,
    stages: [],
    channels: ['wx', 'xhs'],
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
