import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { xhsAdapter } from '../src/channels/xhs/adapter.ts'
import { wxAdapter } from '../src/channels/wx/adapter.ts'
import { dispatchAdapter } from '../src/host/adapters.ts'
import type { AdapterMethod, ChannelAdapter } from '../src/shared/adapter.ts'

const methods: AdapterMethod[] = ['installStatus', 'loginStatus', 'search', 'read', 'deliver']

async function callAll(adapter: ChannelAdapter): Promise<void> {
  expect(await adapter.installStatus()).toEqual({ status: 'unavailable', reason: 'adapter-unavailable' })
  expect(await adapter.loginStatus()).toEqual({ status: 'unavailable', reason: 'adapter-unavailable' })
  expect(await adapter.search('水槽')).toEqual({ status: 'unavailable', reason: 'adapter-unavailable' })
  expect(await adapter.read('note-1')).toEqual({ status: 'unavailable', reason: 'adapter-unavailable' })
  expect(await adapter.deliver('work1')).toEqual({ status: 'unavailable', reason: 'adapter-unavailable' })
}

describe('channel adapters', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns unavailable for Xiaohongshu and WeChat without an external request', async () => {
    const fetchSpy = vi.fn(() => {
      throw new Error('external request')
    })
    vi.stubGlobal('fetch', fetchSpy)
    await callAll(xhsAdapter)
    await callAll(wxAdapter)
    for (const method of methods) {
      expect(await dispatchAdapter('xhs', method, 'q')).toMatchObject({ status: 'unavailable' })
      expect(await dispatchAdapter('wx', method, 'q')).toMatchObject({ status: 'unavailable' })
    }
    expect(fetchSpy).not.toHaveBeenCalled()
    for (const file of ['src/channels/xhs/adapter.ts', 'src/channels/wx/adapter.ts', 'src/host/adapters.ts']) {
      const source = readFileSync(join(process.cwd(), file), 'utf8')
      expect(source).not.toMatch(/node:(?:http|https|net|child_process)/)
      expect(source).not.toContain('fetch(')
    }
  })
})
