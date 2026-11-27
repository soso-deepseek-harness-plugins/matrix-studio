/** WeChat Official Account adapter placeholder. It answers locally and does not open a socket. */
import { unavailable } from '../../shared/adapter.js';
const pending = () => Promise.resolve(unavailable());
export const wxAdapter = {
    installStatus: pending,
    loginStatus: pending,
    search: () => pending(),
    read: () => pending(),
    deliver: () => pending(),
};
//# sourceMappingURL=adapter.js.map