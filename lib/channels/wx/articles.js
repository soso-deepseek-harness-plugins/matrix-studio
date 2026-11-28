/**
 * Public web search for Official Account articles.
 * A hit is kept only when its page opens and reads as an article.
 */
const ARTICLE_MARK = /js_content|rich_media_content|msg_title|activity-name/;
const OPEN_LIMIT = 8;
export function wechatUrlFromHref(href) {
    let value = decodeHref(href.trim());
    if (value.startsWith('//'))
        value = `https:${value}`;
    let parsed;
    try {
        parsed = new URL(value);
    }
    catch {
        return undefined;
    }
    const nested = parsed.searchParams.get('uddg');
    if (nested !== null)
        return wechatUrlFromHref(nested);
    if (parsed.protocol !== 'https:')
        return undefined;
    if (parsed.hostname !== 'mp.weixin.qq.com')
        return undefined;
    if (parsed.pathname !== '/s' && !parsed.pathname.startsWith('/s/'))
        return undefined;
    return parsed.toString();
}
export function hitsFromHtml(html) {
    const hits = [];
    const seen = new Set();
    const pattern = /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    for (const found of html.matchAll(pattern)) {
        const url = wechatUrlFromHref(found[1] ?? '');
        if (url === undefined || seen.has(url))
            continue;
        seen.add(url);
        hits.push({ title: strip(found[2] ?? ''), url, snippet: '' });
        if (hits.length >= OPEN_LIMIT)
            break;
    }
    return hits;
}
export async function searchPublicWeb(query, http) {
    const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(`site:mp.weixin.qq.com ${query}`)}`;
    const response = await http.get(url);
    return hitsFromHtml(response.text);
}
export function articleFromHtml(url, html, openedAt) {
    const sample = html.slice(0, 500_000);
    if (!ARTICLE_MARK.test(sample))
        return undefined;
    const title = decodeText(first(match(sample, /var\s+msg_title\s*=\s*"([^"]*)"/), match(sample, /property="og:title"\s+content="([^"]*)"/), match(sample, /id="activity-name"[^>]*>([\s\S]*?)<\//)));
    const body = strip(decodeText(first(match(sample, /id="js_content"[^>]*>([\s\S]*?)<\/div>/), match(sample, /property="og:description"\s+content="([^"]*)"/))));
    if (title.length === 0 && body.length === 0)
        return undefined;
    const excerpt = (body.length > 0 ? body : title).slice(0, 180);
    return {
        id: articleId(url),
        url,
        title: title.length > 0 ? title : excerpt.slice(0, 40),
        excerpt,
        publishedAt: publishedTime(sample) ?? openedAt,
    };
}
/** Evidence keeps the article URL, its time, and an excerpt. Blocks are not part of this record. */
export function evidenceFromArticle(note, id, openedAt) {
    return {
        id,
        source: note.source,
        capturedAt: note.publishedAt ?? openedAt,
        excerpt: note.excerpt,
    };
}
export function noteFromArticle(article) {
    return {
        id: article.id,
        title: article.title,
        source: article.url,
        excerpt: article.excerpt,
        publishedAt: article.publishedAt,
    };
}
function publishedTime(html) {
    const unix = match(html, /var\s+ct\s*=\s*"(\d{10})"/) ?? match(html, /publish_time\s*[:=]\s*"?(\d{10})"?/);
    if (unix === undefined)
        return undefined;
    const date = new Date(Number(unix) * 1000);
    if (Number.isNaN(date.getTime()))
        return undefined;
    return date.toISOString();
}
function articleId(url) {
    const parsed = new URL(url);
    const sn = parsed.searchParams.get('sn') ?? '';
    const path = parsed.pathname.split('/').filter(part => part.length > 0).pop() ?? '';
    const raw = sn.length > 0 ? sn : path;
    const cleaned = raw.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80);
    return cleaned.length > 0 ? cleaned : 'article';
}
function match(html, pattern) {
    const found = pattern.exec(html);
    const value = found?.[1];
    return value === undefined ? undefined : value;
}
function first(...values) {
    for (const value of values) {
        if (value !== undefined && value.trim().length > 0)
            return value;
    }
    return '';
}
function decodeHref(value) {
    return value.replaceAll('&amp;', '&');
}
function decodeText(value) {
    return value
        .replaceAll('&amp;', '&')
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&quot;', '"')
        .replaceAll('&#39;', "'")
        .replaceAll('&nbsp;', ' ')
        .trim();
}
function strip(value) {
    return decodeText(value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}
//# sourceMappingURL=articles.js.map