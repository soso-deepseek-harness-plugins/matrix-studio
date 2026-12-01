/**
 * Public web search for Official Account articles.
 * A hit is kept only when its page opens and reads as an article.
 */
import type { AdapterNote } from '../../../../shared/adapter.js';
import type { Evidence } from '../../../../shared/work.js';
import type { WxHttp } from './http.js';
export interface WebHit {
    title: string;
    url: string;
    snippet: string;
}
export interface OpenedArticle {
    id: string;
    url: string;
    title: string;
    excerpt: string;
    publishedAt: string;
}
export declare function wechatUrlFromHref(href: string): string | undefined;
export declare function hitsFromHtml(html: string): WebHit[];
export declare function searchPublicWeb(query: string, http: WxHttp): Promise<WebHit[]>;
export declare function articleFromHtml(url: string, html: string, openedAt: string): OpenedArticle | undefined;
/** Evidence keeps the article URL, its time, and an excerpt. Blocks are not part of this record. */
export declare function evidenceFromArticle(note: AdapterNote, id: string, openedAt: string): Evidence;
export declare function noteFromArticle(article: OpenedArticle): AdapterNote;
//# sourceMappingURL=articles.d.ts.map