/**
 * Public web search for Official Account articles.
 * A hit is kept only when its page opens and reads as an article.
 */

import type { AdapterNote } from '../../../../shared/adapter.js'
import type { Evidence } from '../../../../shared/work.js'
import type { WxHttp } from './http.js'

export interface WebHit {
  title: string
  url: string
  snippet: string
}

export interface OpenedArticle {
  id: string
  url: string
  title: string
  excerpt: string
  publishedAt: string
}

const ARTICLE_MARK = /js_content|rich_media_content|msg_title|activity-name/
const OPEN_LIMIT = 8

export function wechatUrlFromHref(href: string): string | undefined {
  let value = decodeHref(href.trim())
  if (value.startsWith('//')) value = `https:${value}`
  let parsed: URL
  try {
    parsed = new URL(value)
  } catch {
    return undefined
  }
  const nested = parsed.searchParams.get('uddg')
  if (nested !== null) return wechatUrlFromHref(nested)
  if (parsed.protocol !== 'https:') return undefined
  if (parsed.hostname !== 'mp.weixin.qq.com') return undefined
  if (parsed.pathname !== '/s' && !parsed.pathname.startsWith('/s/')) return undefined
  return parsed.toString()
}

export function hitsFromHtml(html: string): WebHit[] {
  const hits: WebHit[] = []
  const seen = new Set<string>()
  const pattern = /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi
  for (const found of html.matchAll(pattern)) {
    const url = wechatUrlFromHref(found[1] ?? '')
    if (url === undefined || seen.has(url)) continue
    seen.add(url)
    hits.push({ title: strip(found[2] ?? ''), url, snippet: '' })
    if (hits.length >= OPEN_LIMIT) break
  }
  return hits
}

export async function searchPublicWeb(query: string, http: WxHttp): Promise<WebHit[]> {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(`site:mp.weixin.qq.com ${query}`)}`
  const response = await http.get(url)
  return hitsFromHtml(response.text)
}

export function articleFromHtml(url: string, html: string, openedAt: string): OpenedArticle | undefined {
  const sample = html.slice(0, 500_000)
  if (!ARTICLE_MARK.test(sample)) return undefined
  const title = decodeText(first(
    match(sample, /var\s+msg_title\s*=\s*"([^"]*)"/),
    match(sample, /property="og:title"\s+content="([^"]*)"/),
    match(sample, /id="activity-name"[^>]*>([\s\S]*?)<\//),
  ))
  const body = strip(decodeText(first(
    match(sample, /id="js_content"[^>]*>([\s\S]*?)<\/div>/),
    match(sample, /property="og:description"\s+content="([^"]*)"/),
  )))
  if (title.length === 0 && body.length === 0) return undefined
  const excerpt = (body.length > 0 ? body : title).slice(0, 180)
  return {
    id: articleId(url),
    url,
    title: title.length > 0 ? title : excerpt.slice(0, 40),
    excerpt,
    publishedAt: publishedTime(sample) ?? openedAt,
  }
}

/** Evidence keeps the article URL, its time, and an excerpt. Blocks are not part of this record. */
export function evidenceFromArticle(note: AdapterNote, id: string, openedAt: string): Evidence {
  return {
    id,
    source: note.source,
    capturedAt: note.publishedAt ?? openedAt,
    excerpt: note.excerpt,
  }
}

export function noteFromArticle(article: OpenedArticle): AdapterNote {
  return {
    id: article.id,
    title: article.title,
    source: article.url,
    excerpt: article.excerpt,
    publishedAt: article.publishedAt,
  }
}

function publishedTime(html: string): string | undefined {
  const unix = match(html, /var\s+ct\s*=\s*"(\d{10})"/) ?? match(html, /publish_time\s*[:=]\s*"?(\d{10})"?/)
  if (unix === undefined) return undefined
  const date = new Date(Number(unix) * 1000)
  if (Number.isNaN(date.getTime())) return undefined
  return date.toISOString()
}

function articleId(url: string): string {
  const parsed = new URL(url)
  const sn = parsed.searchParams.get('sn') ?? ''
  const path = parsed.pathname.split('/').filter(part => part.length > 0).pop() ?? ''
  const raw = sn.length > 0 ? sn : path
  const cleaned = raw.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80)
  return cleaned.length > 0 ? cleaned : 'article'
}

function match(html: string, pattern: RegExp): string | undefined {
  const found = pattern.exec(html)
  const value = found?.[1]
  return value === undefined ? undefined : value
}

function first(...values: Array<string | undefined>): string {
  for (const value of values) {
    if (value !== undefined && value.trim().length > 0) return value
  }
  return ''
}

function decodeHref(value: string): string {
  return value.replaceAll('&amp;', '&')
}

function decodeText(value: string): string {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&nbsp;', ' ')
    .trim()
}

function strip(value: string): string {
  return decodeText(value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
}
