/**
 * Host remote for the studio shell. Works are read from the active profile.
 * No session service is required.
 */
import type { Context } from '@deepseek-ai/cordis'
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol'
import type { ChannelId } from '../shared/domain.js'
import type { AdapterOutcome } from '../shared/adapter.js'
import { WorkStoreError, type Evidence, type Work, type WorkList } from '../shared/work.js'
import { dispatchAdapter } from './adapters.js'
import { profileDirectory, worksDirectory } from './profile.js'
import { ensureSecretStore } from './secrets.js'
import { WorkStore } from './store.js'

function configuredProfile(config: unknown): string | undefined {
  if (config === null || typeof config !== 'object') return undefined
  const dir = (config as { profileDir?: unknown }).profileDir
  return typeof dir === 'string' && dir.length > 0 ? dir : undefined
}

function asChannel(value: string): ChannelId {
  if (value === 'xhs' || value === 'wx') return value
  throw new WorkStoreError('invalid channel')
}

export class StudioRemote extends TypertRemoteService {
  readonly store: WorkStore
  readonly profileDir: string | undefined

  constructor(ctx: Context, config?: unknown) {
    super(ctx, 'studio')
    this.profileDir = configuredProfile(config) ?? profileDirectory(ctx)
    this.store = new WorkStore(this.profileDir === undefined ? undefined : worksDirectory(this.profileDir))
    if (this.profileDir !== undefined) {
      void ensureSecretStore(this.profileDir).catch(() => undefined)
    }
  }

  @Remote
  async listWorks(): Promise<WorkList> {
    return this.store.list()
  }

  @Remote
  async createWork(channel: string): Promise<Work> {
    return this.store.create(asChannel(channel))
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
  async callAdapter(channel: string, method: string, input: string): Promise<AdapterOutcome> {
    return dispatchAdapter(channel, method, input)
  }
}
