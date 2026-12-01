/** Route a shell request to the channel adapter. */
import { unavailable } from '../shared/adapter.js';
import { xhsAdapter } from '../modules/media/channels/xhs/adapter.js';
import { wxAdapter } from '../modules/media/channels/wx/adapter.js';
const METHODS = new Set([
    'installStatus', 'loginStatus', 'search', 'read', 'deliver', 'install', 'startLogin', 'logout', 'board',
]);
function isMethod(value) {
    return METHODS.has(value);
}
export function invokeAdapter(adapter, method, input = '') {
    if (!isMethod(method))
        return Promise.resolve(unavailable());
    switch (method) {
        case 'installStatus': return adapter.installStatus();
        case 'loginStatus': return adapter.loginStatus(input);
        case 'search': return adapter.search(input);
        case 'read': return adapter.read(input);
        case 'deliver': return adapter.deliver(input);
        case 'install': return adapter.install();
        case 'startLogin': return adapter.startLogin(input);
        case 'logout': return adapter.logout();
        case 'board': return adapter.board(input);
    }
}
export function dispatchAdapter(channel, method, input = '') {
    if (channel !== 'xhs' && channel !== 'wx')
        return Promise.resolve(unavailable());
    return invokeAdapter(channel === 'xhs' ? xhsAdapter : wxAdapter, method, input);
}
//# sourceMappingURL=adapters.js.map