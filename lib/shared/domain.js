/** Domain contract. Each level-1 module registers a descriptor; this file keeps the shared types. */
export const PAGES = ['config', 'create'];
/** 公众号 has a data board. Other channels stay on config and create. */
export function pagesFor(channel) {
    if (channel === 'wx')
        return ['config', 'create', 'board'];
    return PAGES;
}
//# sourceMappingURL=domain.js.map