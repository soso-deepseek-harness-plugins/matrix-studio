import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import { apply, inject } from '../src/host/index.ts'
import { readWork, saveWork } from '../src/host/store.ts'
import { createBlock, createPatch } from '../src/shared/work.ts'
import { MemorySessions } from './harness.ts'

const previous = {
  home: process.env.DSH_HOME,
  profile: process.env.DSH_PROFILE,
}

afterEach(() => {
  restore('DSH_HOME', previous.home)
  restore('DSH_PROFILE', previous.profile)
  vi.unstubAllGlobals()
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
    const urls: string[] = []
    vi.stubGlobal('fetch', (input: string | URL) => {
      urls.push(String(input))
      return Promise.resolve(new Response('<html></html>', { status: 200 }))
    })
    const remote = apply(new Context())
    expect(remote.profileDir).toBeUndefined()
    expect(await remote.listWorks()).toEqual({ works: [], errors: [] })
    expect(await remote.callAdapter('xhs', 'search', '水槽')).toMatchObject({ failure: 'not-installed' })
    expect(await remote.callAdapter('wx', 'loginStatus')).toMatchObject({ status: 'unconfigured', loggedIn: false })
    const found = await remote.callAdapter('wx', 'search', '水槽')
    expect(found).toMatchObject({ status: 'ok', notes: [] })
    expect(urls.some(url => url.includes('api.weixin.qq.com'))).toBe(false)
    expect(urls.join('\n')).not.toContain('mass')
  })

  it('reloads saved works from the profile after a new host instance', async () => {
    delete process.env.DSH_HOME
    const profile = await mkdtemp(join(tmpdir(), 'matrix-studio-profile-'))
    try {
      const firstCtx = new Context()
      new MemorySessions(firstCtx)
      const first = apply(firstCtx, { profileDir: profile })
      const created = await first.createWork('wx')
      expect(created.sessionId).toBe('session-1')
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
        sessionId: 'session-1',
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

  it('refuses a turn when the host cannot submit one, and still accepts a patch', async () => {
    const profile = await mkdtemp(join(tmpdir(), 'matrix-studio-profile-'))
    try {
      const ctx = new Context()
      new MemorySessions(ctx)
      const remote = apply(ctx, { profileDir: profile })
      const created = await remote.createWork('xhs')
      const worksDir = join(profile, 'matrix-studio', 'works')
      await saveWork(worksDir, {
        ...created,
        blocks: [createBlock('block1', 'paragraph', '原文')],
      })
      const turned = await remote.completeTurn(created.id, '再口语一点', {
        blockId: 'block1',
        quote: '原文',
        revision: 1,
      })
      expect(turned).toEqual({ prose: '', patches: [], unavailable: 'no-work-turn' })
      expect((await readWork(worksDir, created.id)).blocks[0]).toEqual({
        id: 'block1',
        kind: 'paragraph',
        revision: 1,
        text: '原文',
      })
      const accepted = await remote.acceptPatch(created.id, createPatch('block1', 1, '新的一段'))
      expect(accepted).toMatchObject({
        status: 'accepted',
        work: { blocks: [{ id: 'block1', revision: 2, text: '新的一段' }] },
      })
      const stale = await remote.acceptPatch(created.id, createPatch('block1', 1, '旧补丁'))
      expect(stale).toEqual({ status: 'stale' })
      expect((await readWork(worksDir, created.id)).blocks[0].revision).toBe(2)
    } finally {
      await rm(profile, { recursive: true, force: true })
    }
  })
})
