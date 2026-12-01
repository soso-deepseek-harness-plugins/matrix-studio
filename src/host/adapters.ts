/** Route a shell request to the channel adapter. */

import type { AdapterMethod, AdapterOutcome, ChannelAdapter } from '../shared/adapter.js'
import { unavailable } from '../shared/adapter.js'
import { xhsAdapter } from '../modules/media/channels/xhs/adapter.js'
import { wxAdapter } from '../modules/media/channels/wx/adapter.js'

const METHODS = new Set<AdapterMethod>([
  'installStatus', 'loginStatus', 'search', 'read', 'deliver', 'install', 'startLogin', 'logout', 'board',
])

function isMethod(value: string): value is AdapterMethod {
  return (METHODS as Set<string>).has(value)
}

export function invokeAdapter(adapter: ChannelAdapter, method: string, input = ''): Promise<AdapterOutcome> {
  if (!isMethod(method)) return Promise.resolve(unavailable())
  switch (method) {
    case 'installStatus': return adapter.installStatus()
    case 'loginStatus': return adapter.loginStatus(input)
    case 'search': return adapter.search(input)
    case 'read': return adapter.read(input)
    case 'deliver': return adapter.deliver(input)
    case 'install': return adapter.install()
    case 'startLogin': return adapter.startLogin(input)
    case 'logout': return adapter.logout()
    case 'board': return adapter.board(input)
  }
}

export function dispatchAdapter(channel: string, method: string, input = ''): Promise<AdapterOutcome> {
  if (channel !== 'xhs' && channel !== 'wx') return Promise.resolve(unavailable())
  return invokeAdapter(channel === 'xhs' ? xhsAdapter : wxAdapter, method, input)
}
