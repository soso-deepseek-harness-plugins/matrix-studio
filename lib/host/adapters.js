/** Route a shell request to the channel adapter. Both channels are unavailable in this change. */
import { unavailable } from '../shared/adapter.js';
import { xhsAdapter } from '../channels/xhs/adapter.js';
import { wxAdapter } from '../channels/wx/adapter.js';
const METHODS = new Set(['installStatus', 'loginStatus', 'search', 'read', 'deliver']);
function isMethod(value) {
    return METHODS.has(value);
}
export function dispatchAdapter(channel, method, input = '') {
    if ((channel !== 'xhs' && channel !== 'wx') || !isMethod(method))
        return Promise.resolve(unavailable());
    const adapter = channel === 'xhs' ? xhsAdapter : wxAdapter;
    switch (method) {
        case 'installStatus': return adapter.installStatus();
        case 'loginStatus': return adapter.loginStatus();
        case 'search': return adapter.search(input);
        case 'read': return adapter.read(input);
        case 'deliver': return adapter.deliver(input);
    }
}
//# sourceMappingURL=adapters.js.map