/** Route a shell request to the channel adapter. Both channels are unavailable in this change. */

import type { AdapterMethod, AdapterOutcome } from '../shared/adapter.js'
import { unavailable } from '../shared/adapter.js'
import { xhsAdapter } from '../channels/xhs/adapter.js'
import { wxAdapter } from '../channels/wx/adapter.js'

const METHODS = new Set<AdapterMethod>(['installStatus', 'loginStatus', 'search', 'read', 'deliver'])

function isMethod(value: string): value is AdapterMethod {
  return (METHODS as Set<string>).has(value)
}

export function dispatchAdapter(channel: string, method: string, input = ''): Promise<AdapterOutcome> {
  if ((channel !== 'xhs' && channel !== 'wx') || !isMethod(method)) return Promise.resolve(unavailable())
  const adapter = channel === 'xhs' ? xhsAdapter : wxAdapter
  switch (method) {
    case 'installStatus': return adapter.installStatus()
    case 'loginStatus': return adapter.loginStatus()
    case 'search': return adapter.search(input)
    case 'read': return adapter.read(input)
    case 'deliver': return adapter.deliver(input)
  }
}
