/** Wire the WeChat adapter to this profile's secret file, draft defaults, and work store. */

import { createWxAdapter } from '../modules/media/channels/wx/adapter.js'
import type { ChannelAdapter } from '../shared/adapter.js'
import { clearWxMpCredentials, readWxMpCredentials, writeWxMpCredentials } from './secrets.js'
import { listWorks, readWork, saveWork, type WorkStore } from './store.js'
import { readBoardCache, writeBoardCache } from './wx-files.js'
import { accountDirectoryFor } from './wx-directory.js'

export function wxAdapterFor(profileDir: string | undefined, store: WorkStore): ChannelAdapter {
  return createWxAdapter({
    ...(profileDir === undefined ? {} : {
      accounts: accountDirectoryFor(profileDir, store.worksDir),
      mpVault: {
        read: () => readWxMpCredentials(profileDir),
        write: credentials => writeWxMpCredentials(profileDir, credentials),
        clear: () => clearWxMpCredentials(profileDir),
      },
      cache: {
        read: () => readBoardCache(profileDir),
        write: value => writeBoardCache(profileDir, value),
      },
    }),
    ...(store.worksDir === undefined ? {} : {
      works: {
        read: id => readWork(store.worksDir as string, id),
        save: work => saveWork(store.worksDir as string, work),
        list: async () => (await listWorks(store.worksDir as string)).works,
      },
    }),
  })
}
