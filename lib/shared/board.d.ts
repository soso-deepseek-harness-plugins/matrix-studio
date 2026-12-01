/**
 * Numbers the data board can show.
 * They come from WeChat's datacube APIs and from drafts stored on this machine.
 * Payment is not here: this profile has no merchant certificate.
 */
export interface BoardArticle {
    title: string;
    readUser: number;
    readCount: number;
    oriReadCount: number;
    shareCount: number;
    favCount: number;
}
export interface BoardPageStat {
    path: string;
    pv: number;
    uv: number;
}
export interface OfficialSlice {
    status: 'ok' | 'unconfigured' | 'denied';
    reason?: string;
    detail?: string;
    newUser: number;
    cancelUser: number;
    cumulateUser: number;
    articles: BoardArticle[];
    draftCount: number;
    draftIds: string[];
}
export interface MiniSlice {
    status: 'ok' | 'unconfigured' | 'denied';
    reason?: string;
    detail?: string;
    sessionCount: number;
    visitPv: number;
    visitUv: number;
    visitUvNew: number;
    stayTimeUv: number;
    stayTimeSession: number;
    visitDepth: number;
    /** Next-day retain for new visitors, as a whole percent. Absent when the day has no cohort. */
    retainNew?: number;
    /** Next-day retain for active visitors, as a whole percent. */
    retainActive?: number;
    pages: BoardPageStat[];
}
export interface BoardReport {
    begin: string;
    end: string;
    official: OfficialSlice;
    mini: MiniSlice;
}
//# sourceMappingURL=board.d.ts.map