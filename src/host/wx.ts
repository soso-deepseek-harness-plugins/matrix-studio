/** Wire the WeChat adapter to this profile's secret file and work store. */

import { createWxAdapter } from '../channels/wx/adapter.js'
import type { ChannelAdapter } from '../shared/adapter.js'
import { readWxCredentials, writeWxCredentials } from './secrets.js'
import { readWork, saveWork, type WorkStore } from './store.js'

export function wxAdapterFor(profileDir: string | undefined, store: WorkStore): ChannelAdapter {
  return createWxAdapter({
    ...(profileDir === undefined ? {} : {
      vault: {
        read: () => readWxCredentials(profileDir),
        write: credentials => writeWxCredentials(profileDir, credentials),
      },
    }),
    ...(store.worksDir === undefined ? {} : {
      works: {
        read: id => readWork(store.worksDir as string, id),
        save: work => saveWork(store.worksDir as string, work),
      },
    }),
  })
}
