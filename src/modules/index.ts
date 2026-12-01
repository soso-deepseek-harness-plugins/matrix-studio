/** Level-1 modules. Catalog visibility is a separate table in the shell. */

import type { ChannelId, Domain, DomainId } from '../shared/domain.js'
import { commerceModule } from './commerce/module.js'
import { mediaModule } from './media/module.js'
import { officeModule } from './office/module.js'
import { stockModule } from './stock/module.js'

export const domainModules = [mediaModule, commerceModule, officeModule, stockModule] as const

/** Registry order. The shell chooses which of these entries the catalog draws. */
export const domains: readonly Domain[] = domainModules

export function domainById(id: DomainId): Domain {
  const found = domains.find(domain => domain.id === id)
  if (found === undefined) throw new Error(`unknown domain ${id}`)
  return found
}

/** A work can be created only on a channel of an enabled domain. */
export function channelCreatable(channel: ChannelId): boolean {
  return domains.some(domain => domain.enabled && domain.channels.includes(channel))
}
