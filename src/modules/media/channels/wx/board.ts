/**
 * Official-account and mini-program datacube reads.
 * Figures are for yesterday and the six days before it. Today is not queried.
 * A successful day is cached. Payment is not requested: there is no merchant certificate.
 */

import type { BoardArticle, BoardPageStat, BoardReport, MiniSlice, OfficialSlice } from '../../../../shared/board.js'
import type { Work } from '../../../../shared/work.js'
import type { WxCredentials } from './credentials.js'
import { parseJson, type WxHttp } from './http.js'
import { explainWechatError, fetchToken, type ProbeCode } from './probe.js'

const USER_SUMMARY = 'https://api.weixin.qq.com/datacube/getusersummary'
const USER_CUMULATE = 'https://api.weixin.qq.com/datacube/getusercumulate'
const ARTICLE_SUMMARY = 'https://api.weixin.qq.com/datacube/getarticlesummary'
const VISIT_TREND = 'https://api.weixin.qq.com/datacube/getweanalysisappiddailyvisittrend'
const DAILY_RETAIN = 'https://api.weixin.qq.com/datacube/getweanalysisappiddailyretaininfo'
const VISIT_PAGE = 'https://api.weixin.qq.com/datacube/getweanalysisappidvisitpage'

const BOARD_DAYS = 7
const ARTICLE_LIMIT = 20
const PAGE_LIMIT = 8
const DRAFT_LIMIT = 5

export interface VisitDay {
  sessionCount: number
  visitPv: number
  visitUv: number
  visitUvNew: number
  stayTimeUv: number
  stayTimeSession: number
  visitDepth: number
}

export interface OfficialBucket {
  appId: string
  users?: { begin: string; end: string; newUser: number; cancelUser: number; cumulateUser: number }
  articles: Record<string, BoardArticle[]>
}

export interface BoardCache {
  version: 2
  /** Keyed by account id. A cache written before accounts existed is read into the AppID key. */
  official: Record<string, OfficialBucket>
  miniAppId: string
  visits: Record<string, VisitDay>
  retain?: { date: string; retainNew?: number; retainActive?: number }
  pages?: { date: string; list: BoardPageStat[] }
}

type Failure = { ok: false; code: ProbeCode; detail?: string }
type Pull<T> = { ok: true; value: T } | Failure

export function emptyCache(): BoardCache {
  return { version: 2, official: {}, miniAppId: '', visits: {} }
}

export function cacheFrom(value: unknown): BoardCache {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return emptyCache()
  const raw = value as Record<string, unknown>
  if (raw.version === 1) return cacheFromLegacy(raw)
  if (raw.version !== 2) return emptyCache()
  return {
    version: 2,
    official: officialBuckets(raw.official),
    miniAppId: typeof raw.miniAppId === 'string' ? raw.miniAppId : '',
    visits: recordOf(raw.visits, visitDay),
    ...(validRetain(raw.retain) ? { retain: raw.retain } : {}),
    ...(validPages(raw.pages) ? { pages: raw.pages } : {}),
  }
}

/** Calendar dates in Beijing, oldest first, ending yesterday. */
export function boardDates(now: Date, days = BOARD_DAYS): string[] {
  const dates: string[] = []
  for (let offset = days; offset >= 1; offset -= 1) {
    dates.push(beijingDay(new Date(now.getTime() - offset * 24 * 60 * 60 * 1000)))
  }
  return dates
}

export function beijingDay(instant: Date): string {
  return new Date(instant.getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10)
}

export function compactDay(ymd: string): string {
  return ymd.replaceAll('-', '')
}

export async function collectBoard(options: {
  http: WxHttp
  now: Date
  refresh: boolean
  /** Selects one official bucket. Omitted, the bucket key is the AppID. */
  accountId?: string
  official?: WxCredentials
  mini?: WxCredentials
  works: readonly Work[]
  cache: BoardCache
}): Promise<{ report: BoardReport; cache: BoardCache }> {
  const dates = boardDates(options.now)
  const begin = dates[0] ?? beijingDay(options.now)
  const end = dates[dates.length - 1] ?? begin
  const cache = cloneCache(options.cache)
  const official = await officialSlice(options, cache, dates, begin, end)
  const mini = await miniSlice(options, cache, dates, end)
  return {
    report: { begin, end, official, mini },
    cache,
  }
}

export function readUserSummary(body: unknown): { newUser: number; cancelUser: number } | undefined {
  const list = successList(body)
  if (list === undefined) return undefined
  let newUser = 0
  let cancelUser = 0
  for (const item of list) {
    newUser += num(item.new_user)
    cancelUser += num(item.cancel_user)
  }
  return { newUser, cancelUser }
}

export function readCumulate(body: unknown): number | undefined {
  const list = successList(body)
  if (list === undefined) return undefined
  let latest = ''
  let total = 0
  for (const item of list) {
    const date = typeof item.ref_date === 'string' ? item.ref_date : ''
    if (date >= latest) {
      latest = date
      total = num(item.cumulate_user)
    }
  }
  return total
}

export function readArticles(body: unknown): BoardArticle[] | undefined {
  const list = successList(body)
  if (list === undefined) return undefined
  const articles: BoardArticle[] = []
  for (const item of list) {
    const title = typeof item.title === 'string' ? item.title.trim().slice(0, 80) : ''
    if (title.length === 0) continue
    articles.push({
      title,
      readUser: num(item.int_page_read_user),
      readCount: num(item.int_page_read_count),
      oriReadCount: num(item.ori_page_read_count),
      shareCount: num(item.share_count),
      favCount: num(item.add_to_fav_count),
    })
  }
  return articles
}

export function readVisit(body: unknown): VisitDay | undefined {
  const list = successList(body)
  const item = list?.[0]
  if (list === undefined || item === undefined) return list === undefined ? undefined : emptyVisit()
  return {
    sessionCount: num(item.session_cnt),
    visitPv: num(item.visit_pv),
    visitUv: num(item.visit_uv),
    visitUvNew: num(item.visit_uv_new),
    stayTimeUv: num(item.stay_time_uv),
    stayTimeSession: num(item.stay_time_session),
    visitDepth: num(item.visit_depth),
  }
}

export function readRetain(body: unknown): { retainNew?: number; retainActive?: number } | undefined {
  if (failureOf(body) !== undefined) return undefined
  const record = asRecord(body)
  if (record === undefined) return undefined
  return {
    ...rateField(record.visit_uv_new, 'retainNew'),
    ...rateField(record.visit_uv, 'retainActive'),
  }
}

export function readPages(body: unknown): BoardPageStat[] | undefined {
  const list = successList(body)
  if (list === undefined) return undefined
  return list
    .map(item => ({
      path: typeof item.page_path === 'string' ? item.page_path.trim().slice(0, 120) : '',
      pv: num(item.page_visit_pv),
      uv: num(item.page_visit_uv),
    }))
    .filter(item => item.path.length > 0)
    .sort((a, b) => b.pv - a.pv)
    .slice(0, PAGE_LIMIT)
}

export function mergeArticles(days: readonly BoardArticle[][]): BoardArticle[] {
  const byTitle = new Map<string, BoardArticle>()
  for (const list of days) {
    for (const article of list) {
      const prev = byTitle.get(article.title)
      if (prev === undefined) {
        byTitle.set(article.title, { ...article })
        continue
      }
      prev.readUser += article.readUser
      prev.readCount += article.readCount
      prev.oriReadCount += article.oriReadCount
      prev.shareCount += article.shareCount
      prev.favCount += article.favCount
    }
  }
  return [...byTitle.values()].sort((a, b) => b.readCount - a.readCount).slice(0, ARTICLE_LIMIT)
}

function officialSlice(
  options: { http: WxHttp; refresh: boolean; accountId?: string; official?: WxCredentials; works: readonly Work[] },
  cache: BoardCache,
  dates: readonly string[],
  begin: string,
  end: string,
): Promise<OfficialSlice> {
  const drafts = draftFacts(options.works, options.accountId)
  if (options.official === undefined) {
    return Promise.resolve({ status: 'unconfigured', reason: 'unconfigured', newUser: 0, cancelUser: 0, cumulateUser: 0, articles: [], ...drafts })
  }
  const key = options.accountId ?? options.official.appId
  const bucket = bucketFor(cache, key, options.official.appId)
  return pullOfficial(options.http, options.official, bucket, dates, begin, end, options.refresh, drafts)
}

function bucketFor(cache: BoardCache, key: string, appId: string): OfficialBucket {
  const current = cache.official[key]
  if (current !== undefined && current.appId === appId) return current
  const fresh: OfficialBucket = { appId, articles: {} }
  cache.official[key] = fresh
  return fresh
}

async function pullOfficial(
  http: WxHttp,
  credentials: WxCredentials,
  bucket: OfficialBucket,
  dates: readonly string[],
  begin: string,
  end: string,
  refresh: boolean,
  drafts: { draftCount: number; draftIds: string[] },
): Promise<OfficialSlice> {
  const cachedUsers = !refresh && bucket.users?.begin === begin && bucket.users.end === end ? bucket.users : undefined
  const articlesReady = !refresh && dates.every(date => bucket.articles[date] !== undefined)
  if (cachedUsers !== undefined && articlesReady) {
    return {
      status: 'ok',
      newUser: cachedUsers.newUser,
      cancelUser: cachedUsers.cancelUser,
      cumulateUser: cachedUsers.cumulateUser,
      articles: mergeArticles(dates.map(date => bucket.articles[date] ?? [])),
      ...drafts,
    }
  }
  const token = await fetchToken(http, credentials)
  if (!token.ok) {
    return { status: 'denied', reason: token.code, ...(token.detail !== undefined ? { detail: token.detail } : {}), newUser: 0, cancelUser: 0, cumulateUser: 0, articles: [], ...drafts }
  }
  let users = cachedUsers
  if (users === undefined) {
    const summary = await post(http, token.accessToken, USER_SUMMARY, { begin_date: begin, end_date: end })
    if (!summary.ok) return deniedOfficial(summary, drafts)
    const read = readUserSummary(summary.value)
    if (read === undefined) return deniedOfficial({ ok: false, code: 'network' }, drafts)
    const cumulate = await post(http, token.accessToken, USER_CUMULATE, { begin_date: begin, end_date: end })
    if (!cumulate.ok) return deniedOfficial(cumulate, drafts)
    const total = readCumulate(cumulate.value)
    if (total === undefined) return deniedOfficial({ ok: false, code: 'network' }, drafts)
    users = { begin, end, newUser: read.newUser, cancelUser: read.cancelUser, cumulateUser: total }
    bucket.users = users
  }
  const articlesByDay: BoardArticle[][] = []
  for (const date of dates) {
    const hit = !refresh ? bucket.articles[date] : undefined
    if (hit !== undefined) {
      articlesByDay.push(hit)
      continue
    }
    const summary = await post(http, token.accessToken, ARTICLE_SUMMARY, { begin_date: date, end_date: date })
    if (!summary.ok) return deniedOfficial(summary, drafts)
    const articles = readArticles(summary.value)
    if (articles === undefined) return deniedOfficial({ ok: false, code: 'network' }, drafts)
    bucket.articles[date] = articles
    articlesByDay.push(articles)
  }
  return {
    status: 'ok',
    newUser: users.newUser,
    cancelUser: users.cancelUser,
    cumulateUser: users.cumulateUser,
    articles: mergeArticles(articlesByDay),
    ...drafts,
  }
}

function miniSlice(
  options: { http: WxHttp; refresh: boolean; mini?: WxCredentials },
  cache: BoardCache,
  dates: readonly string[],
  end: string,
): Promise<MiniSlice> {
  if (options.mini === undefined) return Promise.resolve(emptyMini('unconfigured', 'unconfigured'))
  if (cache.miniAppId !== options.mini.appId) {
    cache.miniAppId = options.mini.appId
    cache.visits = {}
    cache.retain = undefined
    cache.pages = undefined
  }
  return pullMini(options.http, options.mini, cache, dates, end, options.refresh)
}

async function pullMini(
  http: WxHttp,
  credentials: WxCredentials,
  cache: BoardCache,
  dates: readonly string[],
  end: string,
  refresh: boolean,
): Promise<MiniSlice> {
  const visitsReady = !refresh && dates.every(date => cache.visits[date] !== undefined)
  const retainDate = dates.length > 1 ? dates[dates.length - 2] ?? end : end
  const retainReady = !refresh && cache.retain?.date === retainDate
  const pagesReady = !refresh && cache.pages?.date === end
  if (visitsReady && retainReady && pagesReady && cache.retain !== undefined && cache.pages !== undefined) {
    const days = dates.map(date => cache.visits[date] ?? emptyVisit())
    return visitReport(days, cache.retain, cache.pages.list)
  }
  const token = await fetchToken(http, credentials)
  if (!token.ok) return emptyMini('denied', token.code, token.detail)
  const days: VisitDay[] = []
  for (const date of dates) {
    const hit = !refresh ? cache.visits[date] : undefined
    if (hit !== undefined) {
      days.push(hit)
      continue
    }
    const compact = compactDay(date)
    const trend = await post(http, token.accessToken, VISIT_TREND, { begin_date: compact, end_date: compact })
    if (!trend.ok) return emptyMini('denied', trend.code, trend.detail)
    const visit = readVisit(trend.value)
    if (visit === undefined) return emptyMini('denied', 'network')
    cache.visits[date] = visit
    days.push(visit)
  }
  let retain = retainReady ? cache.retain : undefined
  if (retain === undefined) {
    const compact = compactDay(retainDate)
    const body = await post(http, token.accessToken, DAILY_RETAIN, { begin_date: compact, end_date: compact })
    if (!body.ok) return emptyMini('denied', body.code, body.detail)
    const read = readRetain(body.value)
    if (read === undefined) return emptyMini('denied', 'network')
    retain = { date: retainDate, ...read }
    cache.retain = retain
  }
  let pages = !refresh && cache.pages?.date === end ? cache.pages.list : undefined
  if (pages === undefined) {
    const compact = compactDay(end)
    const body = await post(http, token.accessToken, VISIT_PAGE, { begin_date: compact, end_date: compact })
    if (!body.ok) return emptyMini('denied', body.code, body.detail)
    const read = readPages(body.value)
    if (read === undefined) return emptyMini('denied', 'network')
    pages = read
    cache.pages = { date: end, list: pages }
  }
  return visitReport(days, retain, pages)
}

function visitReport(
  days: readonly VisitDay[],
  retain: { retainNew?: number; retainActive?: number },
  pages: BoardPageStat[],
): MiniSlice {
  return {
    status: 'ok',
    sessionCount: sum(days, day => day.sessionCount),
    visitPv: sum(days, day => day.visitPv),
    visitUv: sum(days, day => day.visitUv),
    visitUvNew: sum(days, day => day.visitUvNew),
    stayTimeUv: weighted(days, day => day.stayTimeUv, day => day.visitUv),
    stayTimeSession: weighted(days, day => day.stayTimeSession, day => day.sessionCount),
    visitDepth: weighted(days, day => day.visitDepth, day => day.sessionCount),
    ...(retain.retainNew !== undefined ? { retainNew: retain.retainNew } : {}),
    ...(retain.retainActive !== undefined ? { retainActive: retain.retainActive } : {}),
    pages,
  }
}

function draftFacts(works: readonly Work[], accountId?: string): { draftCount: number; draftIds: string[] } {
  const matched = works.filter(work => (
    work.channel === 'wx'
    && work.receipt !== undefined
    && (accountId === undefined || work.accountId === accountId)
  ))
  const draftIds = matched.map(work => work.receipt?.draftId ?? '').filter(id => id.length > 0).slice(0, DRAFT_LIMIT)
  return { draftCount: matched.length, draftIds }
}

async function post(http: WxHttp, token: string, url: string, body: unknown): Promise<Pull<unknown>> {
  try {
    const response = await http.postJson(`${url}?access_token=${encodeURIComponent(token)}`, body)
    const parsed = parseJson(response.text)
    const failed = failureOf(parsed)
    if (failed !== undefined) return { ok: false, ...failed }
    return { ok: true, value: parsed }
  } catch {
    return { ok: false, code: 'network' }
  }
}

function deniedOfficial(failed: Failure, drafts: { draftCount: number; draftIds: string[] }): OfficialSlice {
  return {
    status: 'denied',
    reason: failed.code,
    ...(failed.detail !== undefined ? { detail: failed.detail } : {}),
    newUser: 0,
    cancelUser: 0,
    cumulateUser: 0,
    articles: [],
    ...drafts,
  }
}

function emptyMini(status: 'unconfigured' | 'denied', reason: string, detail?: string): MiniSlice {
  return {
    status,
    reason,
    ...(detail !== undefined && detail.length > 0 ? { detail } : {}),
    sessionCount: 0,
    visitPv: 0,
    visitUv: 0,
    visitUvNew: 0,
    stayTimeUv: 0,
    stayTimeSession: 0,
    visitDepth: 0,
    pages: [],
  }
}

function emptyVisit(): VisitDay {
  return { sessionCount: 0, visitPv: 0, visitUv: 0, visitUvNew: 0, stayTimeUv: 0, stayTimeSession: 0, visitDepth: 0 }
}

function successList(body: unknown): Array<Record<string, unknown>> | undefined {
  if (failureOf(body) !== undefined) return undefined
  const record = asRecord(body)
  if (record === undefined || !Array.isArray(record.list)) return undefined
  return record.list.filter((item): item is Record<string, unknown> => item !== null && typeof item === 'object' && !Array.isArray(item))
}

function failureOf(body: unknown): { code: ProbeCode; detail?: string } | undefined {
  const record = asRecord(body)
  if (record === undefined) return { code: 'network' }
  if (typeof record.errcode !== 'number' || record.errcode === 0) return undefined
  const errmsg = typeof record.errmsg === 'string' ? record.errmsg : ''
  return explainWechatError(record.errcode, errmsg)
}

function rateField(value: unknown, key: 'retainNew' | 'retainActive'): Partial<Pick<MiniSlice, 'retainNew' | 'retainActive'>> {
  if (!Array.isArray(value)) return {}
  let whole = 0
  let part: number | undefined
  for (const item of value) {
    const record = asRecord(item)
    if (record === undefined) continue
    if (record.key === 0) whole = num(record.value)
    if (record.key === 1) part = num(record.value)
  }
  if (part === undefined || whole <= 0) return {}
  return { [key]: Math.round((part / whole) * 100) }
}

function sum(days: readonly VisitDay[], pick: (day: VisitDay) => number): number {
  return days.reduce((total, day) => total + pick(day), 0)
}

function weighted(days: readonly VisitDay[], pick: (day: VisitDay) => number, weight: (day: VisitDay) => number): number {
  let totalWeight = 0
  let total = 0
  for (const day of days) {
    const weightValue = weight(day)
    totalWeight += weightValue
    total += pick(day) * weightValue
  }
  if (totalWeight <= 0) return 0
  return Math.round((total / totalWeight) * 10) / 10
}

function cloneCache(cache: BoardCache): BoardCache {
  const official: Record<string, OfficialBucket> = {}
  for (const [key, bucket] of Object.entries(cache.official)) {
    official[key] = {
      appId: bucket.appId,
      ...(bucket.users !== undefined ? { users: { ...bucket.users } } : {}),
      articles: Object.fromEntries(Object.entries(bucket.articles).map(([date, list]) => [date, list.map(item => ({ ...item }))])),
    }
  }
  return {
    version: 2,
    official,
    miniAppId: cache.miniAppId,
    visits: Object.fromEntries(Object.entries(cache.visits).map(([date, day]) => [date, { ...day }])),
    ...(cache.retain !== undefined ? { retain: { ...cache.retain } } : {}),
    ...(cache.pages !== undefined ? { pages: { date: cache.pages.date, list: cache.pages.list.map(item => ({ ...item })) } } : {}),
  }
}

function cacheFromLegacy(raw: Record<string, unknown>): BoardCache {
  const appId = typeof raw.officialAppId === 'string' ? raw.officialAppId : ''
  const articles = recordOf(raw.articles, articleList)
  const users = validUsers(raw.users) ? raw.users : undefined
  const official: Record<string, OfficialBucket> = {}
  if (appId.length > 0) official[appId] = { appId, ...(users !== undefined ? { users } : {}), articles }
  return {
    version: 2,
    official,
    miniAppId: typeof raw.miniAppId === 'string' ? raw.miniAppId : '',
    visits: recordOf(raw.visits, visitDay),
    ...(validRetain(raw.retain) ? { retain: raw.retain } : {}),
    ...(validPages(raw.pages) ? { pages: raw.pages } : {}),
  }
}

function officialBuckets(value: unknown): Record<string, OfficialBucket> {
  const record = asRecord(value)
  if (record === undefined) return {}
  const official: Record<string, OfficialBucket> = {}
  for (const [key, item] of Object.entries(record)) {
    const bucket = asRecord(item)
    if (bucket === undefined || typeof bucket.appId !== 'string' || bucket.appId.length === 0) continue
    official[key] = {
      appId: bucket.appId,
      ...(validUsers(bucket.users) ? { users: bucket.users } : {}),
      articles: recordOf(bucket.articles, articleList),
    }
  }
  return official
}

function num(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined
  return value as Record<string, unknown>
}

function validUsers(value: unknown): value is NonNullable<OfficialBucket['users']> {
  const record = asRecord(value)
  return record !== undefined
    && typeof record.begin === 'string'
    && typeof record.end === 'string'
    && typeof record.newUser === 'number'
    && typeof record.cancelUser === 'number'
    && typeof record.cumulateUser === 'number'
}

function validRetain(value: unknown): value is NonNullable<BoardCache['retain']> {
  const record = asRecord(value)
  return record !== undefined && typeof record.date === 'string'
}

function validPages(value: unknown): value is NonNullable<BoardCache['pages']> {
  const record = asRecord(value)
  return record !== undefined && typeof record.date === 'string' && Array.isArray(record.list)
}

function articleList(value: unknown): BoardArticle[] | undefined {
  if (!Array.isArray(value)) return undefined
  const articles: BoardArticle[] = []
  for (const item of value) {
    const record = asRecord(item)
    if (record === undefined || typeof record.title !== 'string') return undefined
    articles.push({
      title: record.title,
      readUser: num(record.readUser),
      readCount: num(record.readCount),
      oriReadCount: num(record.oriReadCount),
      shareCount: num(record.shareCount),
      favCount: num(record.favCount),
    })
  }
  return articles
}

function visitDay(value: unknown): VisitDay | undefined {
  const record = asRecord(value)
  if (record === undefined || typeof record.sessionCount !== 'number') return undefined
  return {
    sessionCount: num(record.sessionCount),
    visitPv: num(record.visitPv),
    visitUv: num(record.visitUv),
    visitUvNew: num(record.visitUvNew),
    stayTimeUv: num(record.stayTimeUv),
    stayTimeSession: num(record.stayTimeSession),
    visitDepth: num(record.visitDepth),
  }
}

function recordOf<T>(value: unknown, read: (item: unknown) => T | undefined): Record<string, T> {
  const record = asRecord(value)
  if (record === undefined) return {}
  const next: Record<string, T> = {}
  for (const [key, item] of Object.entries(record)) {
    const parsed = read(item)
    if (parsed !== undefined) next[key] = parsed
  }
  return next
}
