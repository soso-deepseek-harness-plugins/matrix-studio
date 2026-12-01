/** Panel width, not the browser window, picks the arrangement. */
export declare const COMPACT_MIN_PX = 720;
export type StudioLayout = 'split' | 'stack';
/**
 * Put the catalog above the workspace when the panel is below the compact threshold.
 * At or above it, the catalog sits to the left of the workspace.
 * @param width - measured panel width in CSS pixels.
 */
export declare function layoutForWidth(width: number): StudioLayout;
//# sourceMappingURL=layout.d.ts.map