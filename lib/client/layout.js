/** Panel width, not the browser window, picks the arrangement. */
export const COMPACT_MIN_PX = 720;
/**
 * Stack the work list above the page when the panel is below the compact threshold.
 * @param width - measured panel width in CSS pixels.
 */
export function layoutForWidth(width) {
    if (!Number.isFinite(width) || width < COMPACT_MIN_PX)
        return 'stack';
    return 'split';
}
//# sourceMappingURL=layout.js.map