/**
 * Defaults applied when a work is written into the official draft box.
 * These are not secrets. An empty source URL means the draft field stays blank.
 */
export interface WxDraftSettings {
    author: string;
    contentSourceUrl: string;
    openComment: boolean;
    fansOnlyComment: boolean;
}
export declare const EMPTY_DRAFT_SETTINGS: WxDraftSettings;
/** Keep an http(s) URL. Anything else becomes empty so the draft field is omitted. */
export declare function normalizeSourceUrl(value: string): string;
/**
 * Read a settings object from a login payload.
 * A non-empty source URL that is not http(s) is refused so it is not stored.
 */
export declare function parseDraftSettings(value: unknown): {
    ok: true;
    settings: WxDraftSettings;
} | {
    ok: false;
};
/** A stored file. Missing or foreign fields fall back to the empty defaults. */
export declare function settingsFromFile(value: unknown): WxDraftSettings;
//# sourceMappingURL=settings.d.ts.map