/** Panel width, not the browser window, picks the arrangement. */
export declare const COMPACT_MIN_PX = 720;
export type StudioLayout = 'split' | 'stack';
/**
 * Stack the work list above the page when the panel is below the compact threshold.
 * @param width - measured panel width in CSS pixels.
 */
export declare function layoutForWidth(width: number): StudioLayout;
//# sourceMappingURL=layout.d.ts.map