import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import { apply, inject } from '../src/host/index.ts'
import { readWork, saveWork } from '../src/host/store.ts'
import { createBlock } from '../src/shared/work.ts'

const previous = {
  home: process.env.DSH_HOME,
  profile: process.env.DSH_PROFILE,
}

afterEach(() => {
  restore('DSH_HOME', previous.home)
  restore('DSH_PROFILE', previous.profile)
})

function restore(key: 'DSH_HOME' | 'DSH_PROFILE', value: string | undefined): void {
  if (value === undefined) delete process.env[key]
  else process.env[key] = value
}

describe('host plugin', () => {
  it('activates without a session and lists an empty studio', async () => {
    delete process.env.DSH_HOME
    delete process.env.DSH_PROFILE
    expect(inject).toEqual([])
    const remote = apply(new Context())
    expect(remote.profileDir).toBeUndefined()
    expect(await remote.listWorks()).toEqual({ works: [], errors: [] })
    expect(await remote.callAdapter('xhs', 'search', '水槽')).toMatchObject({ status: 'unavailable' })
  })

  it('reloads saved works from the profile after a new host instance', async () => {
    delete process.env.DSH_HOME
    const profile = await mkdtemp(join(tmpdir(), 'matrix-studio-profile-'))
    try {
      const first = apply(new Context(), { profileDir: profile })
      const created = await first.createWork('wx')
      expect(created.channel).toBe('wx')
      expect(created.status).toBe('创作中')
      const worksDir = join(profile, 'matrix-studio', 'works')
      await saveWork(worksDir, {
        ...created,
        blocks: [createBlock('block1', 'paragraph', '原文')],
      })
      const kept = await first.addEvidence(created.id, {
        id: 'evidence1',
        source: 'wx',
        capturedAt: '2026-11-27T00:00:00.000Z',
        excerpt: '水槽宽度',
      })
      expect(kept.evidence.map(item => item.excerpt)).toEqual(['水槽宽度'])
      expect(kept.blocks).toEqual([{ id: 'block1', kind: 'paragraph', revision: 1, text: '原文' }])
      expect(kept.status).toBe('创作中')
      const second = apply(new Context(), { profileDir: profile })
      const listed = await second.listWorks()
      expect(listed.errors).toEqual([])
      expect(listed.works.map(work => work.id)).toEqual([created.id])
      expect(await readWork(worksDir, created.id)).toMatchObject({
        channel: 'wx',
        status: '创作中',
        blocks: [{ id: 'block1', revision: 1, text: '原文' }],
        evidence: [{ id: 'evidence1', excerpt: '水槽宽度' }],
      })
      const renamed = await second.renameWork(created.id, '  水槽宽度  ')
      expect(renamed.title).toBe('水槽宽度')
      expect(renamed.blocks).toEqual([{ id: 'block1', kind: 'paragraph', revision: 1, text: '原文' }])
      expect(await second.deleteWork(created.id)).toBe(created.id)
      const third = apply(new Context(), { profileDir: profile })
      expect(await third.listWorks()).toEqual({ works: [], errors: [] })
    } finally {
      await rm(profile, { recursive: true, force: true })
    }
  })
})
