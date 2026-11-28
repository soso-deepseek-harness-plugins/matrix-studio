/** Wire the WeChat adapter to this profile's secret file and work store. */
import { createWxAdapter } from '../channels/wx/adapter.js';
import { readWxCredentials, writeWxCredentials } from './secrets.js';
import { readWork, saveWork } from './store.js';
export function wxAdapterFor(profileDir, store) {
    return createWxAdapter({
        ...(profileDir === undefined ? {} : {
            vault: {
                read: () => readWxCredentials(profileDir),
                write: credentials => writeWxCredentials(profileDir, credentials),
            },
        }),
        ...(store.worksDir === undefined ? {} : {
            works: {
                read: id => readWork(store.worksDir, id),
                save: work => saveWork(store.worksDir, work),
            },
        }),
    });
}
//# sourceMappingURL=wx.js.map