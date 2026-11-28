/**
 * One JSON file per work. The write lands by renaming a temp file in the same directory.
 * A bad file is reported and the rest of the directory is kept.
 */
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { ChannelId } from '../shared/domain.js'
import { channelCreatable } from '../shared/domain.js'
import { findSecret, SecretFieldError } from '../shared/secret.js'
import {
  assertWorkId,
  newWork,
  parseWork,
  withEvidence,
  withTitle,
  WorkStoreError,
  type Evidence,
  type Work,
  type WorkFileError,
  type WorkList,
} from '../shared/work.js'

export type { WorkList }

export async function saveWork(worksDir: string, input: unknown): Promise<Work> {
  const secret = findSecret(input)
  if (secret !== undefined) throw new SecretFieldError(secret)
  const work = parseWork(input)
  await mkdir(worksDir, { recursive: true })
  const target = join(worksDir, `${work.id}.json`)
  const temp = join(worksDir, `.${work.id}.${process.pid}.${Date.now()}.tmp`)
  await writeFile(temp, `${JSON.stringify(work, null, 2)}\n`, { mode: 0o600 })
  try {
    await rename(temp, target)
  } catch (error) {
    await rm(temp, { force: true })
    throw error
  }
  return work
}

export async function readWork(worksDir: string, id: string): Promise<Work> {
  const text = await readFile(join(worksDir, `${id}.json`), 'utf8')
  const work = parseWork(JSON.parse(text) as unknown)
  if (work.id !== id) throw new WorkStoreError('id does not match file')
  return work
}

export async function listWorks(worksDir: string): Promise<WorkList> {
  let names: string[]
  try {
    names = await readdir(worksDir)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { works: [], errors: [] }
    throw error
  }
  const works: Work[] = []
  const errors: WorkFileError[] = []
  for (const name of names.sort()) {
    if (!name.endsWith('.json') || name.startsWith('.') || name.includes('..')) continue
    const id = name.slice(0, -'.json'.length)
    try {
      works.push(await readWork(worksDir, id))
    } catch (error) {
      errors.push({ id, message: error instanceof Error ? error.message : 'unreadable' })
    }
  }
  return { works, errors }
}

export class WorkStore {
  constructor(readonly worksDir: string | undefined) {}

  async list(): Promise<WorkList> {
    if (this.worksDir === undefined) return { works: [], errors: [] }
    return listWorks(this.worksDir)
  }

  async create(channel: ChannelId): Promise<Work> {
    if (!channelCreatable(channel)) throw new WorkStoreError('domain-disabled')
    if (this.worksDir === undefined) throw new WorkStoreError('no-profile')
    return saveWork(this.worksDir, newWork(channel))
  }

  /**
   * Keep a source on the work. Block text and revision numbers stay as they were.
   */
  async addEvidence(workId: string, evidence: Evidence): Promise<Work> {
    if (this.worksDir === undefined) throw new WorkStoreError('no-profile')
    const current = await readWork(this.worksDir, workId)
    return saveWork(this.worksDir, withEvidence(current, evidence))
  }

  /** Change the title only. Channel, status, blocks, and evidence stay on disk as stored. */
  async rename(workId: string, title: string): Promise<Work> {
    if (this.worksDir === undefined) throw new WorkStoreError('no-profile')
    const current = await readWork(this.worksDir, assertWorkId(workId))
    return saveWork(this.worksDir, withTitle(current, title))
  }

  async remove(workId: string): Promise<void> {
    if (this.worksDir === undefined) throw new WorkStoreError('no-profile')
    const id = assertWorkId(workId)
    await readWork(this.worksDir, id)
    await rm(join(this.worksDir, `${id}.json`))
  }
}
