/**
 * Host remote for the studio shell. Works are read from the active profile.
 * A harness session is bound when the host provides `ctx.sessions`. Listing works does not require one.
 */
import type { Context } from '@deepseek-ai/cordis'
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol'
import type { ChannelId } from '../shared/domain.js'
import type { AdapterOutcome } from '../shared/adapter.js'
import type { AcceptOutcome, Selection, TurnResult } from '../shared/patch.js'
import { WorkStoreError, type Evidence, type Patch, type Work, type WorkList } from '../shared/work.js'
import type { WxRoster } from './wx-accounts.js'
import { migrateWxAccounts } from './wx-migrate.js'
import { dispatchAdapter, invokeAdapter } from './adapters.js'
import { wxAdapterFor } from './wx.js'
import { publishXhs } from './xhs-publish.js'
import { profileDirectory, worksDirectory } from './profile.js'
import { ensureSecretStore } from './secrets.js'
import { openSession, registerPatchTool } from './session.js'
import { readWork, WorkStore } from './store.js'
import { turnFromPayload, unavailableTurn } from './turn.js'

function configuredProfile(config: unknown): string | undefined {
  if (config === null || typeof config !== 'object') return undefined
  const dir = (config as { profileDir?: unknown }).profileDir
  return typeof dir === 'string' && dir.length > 0 ? dir : undefined
}

function decodePayload(payload: string): unknown {
  try {
    return JSON.parse(payload) as unknown
  } catch {
    return payload
  }
}

function asChannel(value: string): ChannelId {
  if (value === 'xhs' || value === 'wx') return value
  throw new WorkStoreError('invalid channel')
}

export class StudioRemote extends TypertRemoteService {
  readonly store: WorkStore
  readonly profileDir: string | undefined
  /** True when 提出块编辑 was installed on a host tool registry. */
  readonly patchToolRegistered: boolean

  constructor(ctx: Context, config?: unknown) {
    super(ctx, 'studio')
    this.profileDir = configuredProfile(config) ?? profileDirectory(ctx)
    this.store = new WorkStore(this.profileDir === undefined ? undefined : worksDirectory(this.profileDir))
    this.patchToolRegistered = registerPatchTool(ctx)
    if (this.profileDir !== undefined) {
      void ensureSecretStore(this.profileDir).catch(() => undefined)
    }
  }

  @Remote
  async listWorks(): Promise<WorkList> {
    const roster = await this.prepareAccounts()
    const listed = await this.store.list()
    if (roster === undefined || !roster.worksMigrated) return listed
    const known = new Set(roster.accounts.map(account => account.id))
    const works: Work[] = []
    const errors = [...listed.errors]
    for (const work of listed.works) {
      if (work.channel === 'wx' && (work.accountId === undefined || !known.has(work.accountId))) {
        errors.push({ id: work.id, message: 'invalid account' })
        continue
      }
      works.push(work)
    }
    return { works, errors }
  }

  @Remote
  async createWork(channel: string, accountId = ''): Promise<Work> {
    const sessionId = openSession(this.ctx)
    const id = accountId.trim()
    const account = id.length > 0 ? id : undefined
    if (channel === 'wx' && this.profileDir !== undefined) {
      const roster = await this.prepareAccounts()
      const known = roster?.accounts.some(item => item.id === account) === true
      if (account !== undefined && !known) throw new WorkStoreError('invalid account')
      if (account === undefined && roster !== undefined && roster.worksMigrated && roster.accounts.length > 0) {
        throw new WorkStoreError('invalid account')
      }
    }
    const work = await this.store.create(asChannel(channel), channel === 'wx' ? account : undefined)
    return this.store.attachSession(work.id, sessionId)
  }

  /** Migrate a version 1 official-account pair before the roster is read. */
  private async prepareAccounts(): Promise<WxRoster | undefined> {
    if (this.profileDir === undefined) return undefined
    return migrateWxAccounts(this.profileDir, this.store.worksDir)
  }

  /**
   * Bind a session onto a work that was saved before binding existed.
   * A work that already has an id is returned unchanged, so a restart does not mint a replacement log.
   */
  @Remote
  async ensureSession(workId: string): Promise<Work> {
    if (this.store.worksDir === undefined) throw new WorkStoreError('no-profile')
    const current = await readWork(this.store.worksDir, workId)
    if (current.sessionId !== undefined) return current
    return this.store.attachSession(workId, openSession(this.ctx))
  }

  @Remote
  async addEvidence(workId: string, evidence: Evidence): Promise<Work> {
    return this.store.addEvidence(workId, evidence)
  }

  @Remote
  async renameWork(workId: string, title: string): Promise<Work> {
    return this.store.rename(workId, title)
  }

  @Remote
  async deleteWork(workId: string): Promise<string> {
    await this.store.remove(workId)
    return workId
  }

  @Remote
  async acceptPatch(workId: string, patch: Patch): Promise<AcceptOutcome> {
    return this.store.accept(workId, patch)
  }

  /**
   * The host can open an empty session log, but this package has no path that
   * submits a turn on a work's own session. The draft is left untouched.
   */
  @Remote
  async completeTurn(workId: string, text: string, selection: Selection | null): Promise<TurnResult> {
    void workId
    void text
    void selection
    return unavailableTurn()
  }

  /**
   * Parse a patch payload that was already produced.
   * This is the path used when no tool registry was present. It does not submit a turn.
   */
  @Remote
  async interpretTurn(payload: string): Promise<TurnResult> {
    return turnFromPayload(decodePayload(payload))
  }

  @Remote
  async callAdapter(channel: string, method: string, input: string): Promise<AdapterOutcome> {
    if (channel === 'xhs' && method === 'deliver') return publishXhs(this.store, input)
    if (channel === 'wx') return invokeAdapter(wxAdapterFor(this.profileDir, this.store), method, input)
    return dispatchAdapter(channel, method, input)
  }
}
