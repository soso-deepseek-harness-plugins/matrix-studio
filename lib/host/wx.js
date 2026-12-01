/** Wire the WeChat adapter to this profile's secret file, draft defaults, and work store. */
import { createWxAdapter } from '../modules/media/channels/wx/adapter.js';
import { clearWxMpCredentials, readWxMpCredentials, writeWxMpCredentials } from './secrets.js';
import { listWorks, readWork, saveWork } from './store.js';
import { readBoardCache, writeBoardCache } from './wx-files.js';
import { accountDirectoryFor } from './wx-directory.js';
export function wxAdapterFor(profileDir, store) {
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
                read: id => readWork(store.worksDir, id),
                save: work => saveWork(store.worksDir, work),
                list: async () => (await listWorks(store.worksDir)).works,
            },
        }),
    });
}
//# sourceMappingURL=wx.js.map