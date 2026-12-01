/** Wire the WeChat adapter to this profile's secret file, draft defaults, and work store. */

import { createWxAdapter } from '../channels/wx/adapter.js'
import type { ChannelAdapter } from '../shared/adapter.js'
import { readWxCredentials, readWxMpCredentials, writeWxCredentials, writeWxMpCredentials } from './secrets.js'
import { listWorks, readWork, saveWork, type WorkStore } from './store.js'
import { readBoardCache, readWxSettings, writeBoardCache, writeWxSettings } from './wx-files.js'

export function wxAdapterFor(profileDir: string | undefined, store: WorkStore): ChannelAdapter {
  return createWxAdapter({
    ...(profileDir === undefined ? {} : {
      vault: {
        read: () => readWxCredentials(profileDir),
        write: credentials => writeWxCredentials(profileDir, credentials),
      },
      mpVault: {
        read: () => readWxMpCredentials(profileDir),
        write: credentials => writeWxMpCredentials(profileDir, credentials),
      },
      settings: {
        read: () => readWxSettings(profileDir),
        write: settings => writeWxSettings(profileDir, settings),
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
