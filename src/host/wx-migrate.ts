/**
 * Turn a single official-account pair into the first roster entry.
 * Running again does not create a second account or move works that already have one.
 */
import { cacheFrom, type BoardCache } from '../modules/media/channels/wx/board.js'
import type { WxCredentials } from '../modules/media/channels/wx/credentials.js'
import { withAccount, type Work } from '../shared/work.js'
import { listWorks, saveWork } from './store.js'
import { readBoardCache, readWxSettings, writeBoardCache } from './wx-files.js'
import {
  blankAccount,
  createAccountId,
  readRoster,
  writeRoster,
  type WxAccount,
  type WxRoster,
} from './wx-accounts.js'
import { sealWxAccountsEnvelope, writeWxAccountSecret } from './secrets.js'
import { readFile } from 'node:fs/promises'
import { secretFile } from './profile.js'

export async function migrateWxAccounts(profileDir: string, worksDir: string | undefined): Promise<WxRoster> {
  const envelope = await readEnvelope(profileDir)
  if (envelope === 'bad') return readRoster(profileDir)
  let roster = await readRoster(profileDir)
  const legacyPair = envelope?.version === 1 ? pairFrom(envelope.wx) : undefined
  if (legacyPair !== undefined && roster.legacyAccountId === undefined && roster.accounts.length === 0) {
    const settings = await readWxSettings(profileDir)
    const account = { ...blankAccount(createAccountId(), '公众号', legacyPair), ...settings, appId: legacyPair.appId, label: '公众号' }
    roster = { ...roster, legacyAccountId: account.id, accounts: [account] }
    await writeRoster(profileDir, roster)
    await writeWxAccountSecret(profileDir, account.id, legacyPair)
    roster = await moveBoardCache(profileDir, roster, account, legacyPair.appId)
  } else if (envelope?.version === 1 && legacyPair === undefined) {
    await sealWxAccountsEnvelope(profileDir)
  }
  if (!roster.worksMigrated && worksDir !== undefined) {
    const target = roster.legacyAccountId ?? roster.accounts[0]?.id
    if (target !== undefined) {
      await stampWorks(worksDir, target)
      roster = { ...roster, worksMigrated: true }
      await writeRoster(profileDir, roster)
    }
  }
  return roster
}

/** The first account created after unbound works exist receives those works once. */
export async function adoptUnassignedWorks(profileDir: string, worksDir: string | undefined, accountId: string): Promise<void> {
  const roster = await readRoster(profileDir)
  if (roster.worksMigrated || worksDir === undefined) return
  await stampWorks(worksDir, accountId)
  await writeRoster(profileDir, { ...roster, worksMigrated: true })
}

async function stampWorks(worksDir: string, accountId: string): Promise<void> {
  const listed = await listWorks(worksDir)
  for (const work of listed.works) {
    if (work.channel !== 'wx' || work.accountId !== undefined) continue
    await saveWork(worksDir, withAccount(work, accountId))
  }
}

async function moveBoardCache(profileDir: string, roster: WxRoster, account: WxAccount, appId: string): Promise<WxRoster> {
  const raw = await readBoardCache(profileDir)
  const cache = cacheFrom(raw)
  const source = cache.official[appId] ?? cache.official[account.id]
  if (source === undefined && !hasLegacyFigures(raw)) return roster
  const bucket = source ?? legacyBucket(raw, appId)
  const next: BoardCache = {
    ...cache,
    official: { ...cache.official, [account.id]: { ...bucket, appId } },
  }
  if (next.official[appId] !== undefined && appId !== account.id) {
    const official = { ...next.official }
    delete official[appId]
    next.official = official
  }
  await writeBoardCache(profileDir, next)
  return roster
}

async function readEnvelope(profileDir: string): Promise<Record<string, unknown> | 'bad' | undefined> {
  try {
    const parsed = JSON.parse(await readFile(secretFile(profileDir), 'utf8')) as unknown
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return 'bad'
    const version = (parsed as { version?: unknown }).version
    if (version !== 1 && version !== 2) return 'bad'
    return parsed as Record<string, unknown>
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined
    return 'bad'
  }
}

function pairFrom(value: unknown): WxCredentials | undefined {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined
  const record = value as { appId?: unknown; appSecret?: unknown }
  if (typeof record.appId !== 'string' || typeof record.appSecret !== 'string') return undefined
  const appId = record.appId.trim()
  const appSecret = record.appSecret.trim()
  if (appId.length === 0 || appSecret.length === 0) return undefined
  return { appId, appSecret }
}

function hasLegacyFigures(value: unknown): boolean {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false
  const raw = value as { version?: unknown; users?: unknown; articles?: unknown }
  return raw.version === 1 && (raw.users !== undefined || raw.articles !== undefined)
}

function legacyBucket(value: unknown, appId: string): BoardCache['official'][string] {
  const cache = cacheFrom(value)
  return cache.official[appId] ?? { appId, articles: {} }
}

export function worksForAccount(works: readonly Work[], accountId: string): Work[] {
  return works.filter(work => work.channel === 'wx' && work.accountId === accountId)
}
