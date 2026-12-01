/** Domain contract. Each level-1 module registers a descriptor; this file keeps the shared types. */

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
