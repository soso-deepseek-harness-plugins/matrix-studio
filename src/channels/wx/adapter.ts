/** WeChat Official Account adapter placeholder. It answers locally and does not open a socket. */

import { unavailable, type ChannelAdapter } from '../../shared/adapter.js'

const pending = (): Promise<ReturnType<typeof unavailable>> => Promise.resolve(unavailable())

export const wxAdapter: ChannelAdapter = {
  installStatus: pending,
  loginStatus: pending,
  search: () => pending(),
  read: () => pending(),
  deliver: () => pending(),
}
