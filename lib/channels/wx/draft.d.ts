/**
 * Draft write uploads the user's cover, then adds one draft.
 * No cover means no request. The draft id is the only value kept on the work.
 */
import type { Work } from '../../shared/work.js';
import { type WxHttp } from './http.js';
import { type ProbeCode } from './probe.js';
export interface CoverBytes {
    filename: string;
    mime: string;
    bytes: Uint8Array;
}
export interface DraftFields {
    title: string;
    digest: string;
    content: string;
}
export type DraftFailure = {
    ok: false;
    code: ProbeCode | 'cover' | 'empty';
    detail?: string;
};
export declare function articleFields(work: Work): DraftFields | undefined;
export declare function coverFromPayload(value: unknown): CoverBytes | undefined;
export declare function uploadCover(http: WxHttp, accessToken: string, cover: CoverBytes): Promise<{
    ok: true;
    mediaId: string;
} | DraftFailure>;
export declare function addDraft(http: WxHttp, accessToken: string, fields: DraftFields, thumbMediaId: string): Promise<{
    ok: true;
    draftId: string;
} | DraftFailure>;
//# sourceMappingURL=draft.d.ts.map