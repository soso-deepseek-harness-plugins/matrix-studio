/**
 * Official-account and mini-program datacube reads.
 * Figures are for yesterday and the six days before it. Today is not queried.
 * A successful day is cached. Payment is not requested: there is no merchant certificate.
 */
import type { BoardArticle, BoardPageStat, BoardReport } from '../../../../shared/board.js';
import type { Work } from '../../../../shared/work.js';
import type { WxCredentials } from './credentials.js';
import { type WxHttp } from './http.js';
export interface VisitDay {
    sessionCount: number;
    visitPv: number;
    visitUv: number;
    visitUvNew: number;
    stayTimeUv: number;
    stayTimeSession: number;
    visitDepth: number;
}
export interface OfficialBucket {
    appId: string;
    users?: {
        begin: string;
        end: string;
        newUser: number;
        cancelUser: number;
        cumulateUser: number;
    };
    articles: Record<string, BoardArticle[]>;
}
export interface BoardCache {
    version: 2;
    /** Keyed by account id. A cache written before accounts existed is read into the AppID key. */
    official: Record<string, OfficialBucket>;
    miniAppId: string;
    visits: Record<string, VisitDay>;
    retain?: {
        date: string;
        retainNew?: number;
        retainActive?: number;
    };
    pages?: {
        date: string;
        list: BoardPageStat[];
    };
}
export declare function emptyCache(): BoardCache;
export declare function cacheFrom(value: unknown): BoardCache;
/** Calendar dates in Beijing, oldest first, ending yesterday. */
export declare function boardDates(now: Date, days?: number): string[];
export declare function beijingDay(instant: Date): string;
export declare function compactDay(ymd: string): string;
export declare function collectBoard(options: {
    http: WxHttp;
    now: Date;
    refresh: boolean;
    /** Selects one official bucket. Omitted, the bucket key is the AppID. */
    accountId?: string;
    official?: WxCredentials;
    mini?: WxCredentials;
    works: readonly Work[];
    cache: BoardCache;
}): Promise<{
    report: BoardReport;
    cache: BoardCache;
}>;
export declare function readUserSummary(body: unknown): {
    newUser: number;
    cancelUser: number;
} | undefined;
export declare function readCumulate(body: unknown): number | undefined;
export declare function readArticles(body: unknown): BoardArticle[] | undefined;
export declare function readVisit(body: unknown): VisitDay | undefined;
export declare function readRetain(body: unknown): {
    retainNew?: number;
    retainActive?: number;
} | undefined;
export declare function readPages(body: unknown): BoardPageStat[] | undefined;
export declare function mergeArticles(days: readonly BoardArticle[][]): BoardArticle[];
//# sourceMappingURL=board.d.ts.map