import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { xhsAdapter } from '../src/modules/media/channels/xhs/adapter.ts'
import { wxAdapter } from '../src/modules/media/channels/wx/adapter.ts'
import { dispatchAdapter } from '../src/host/adapters.ts'
import type { AdapterMethod } from '../src/shared/adapter.ts'

const methods: AdapterMethod[] = ['installStatus', 'loginStatus', 'search', 'read', 'deliver', 'install', 'startLogin', 'logout']

describe('channel adapters', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('does not call WeChat or spawn a process when WeChat has nothing to send', async () => {
    const urls: string[] = []
    vi.stubGlobal('fetch', (input: string | URL) => {
      urls.push(String(input))
      return Promise.resolve(new Response('<html></html>', { status: 200 }))
    })
    expect(await wxAdapter.loginStatus()).toMatchObject({ status: 'unconfigured', loggedIn: false })
    expect(await wxAdapter.search('')).toEqual({ status: 'ok', notes: [] })
    expect(await wxAdapter.deliver('')).toMatchObject({ status: 'failed' })
    expect(urls).toEqual([])
    const found = await wxAdapter.search('水槽')
    expect(found).toMatchObject({ status: 'ok', notes: [] })
    expect(urls.some(url => url.includes('api.weixin.qq.com'))).toBe(false)
    expect(urls.join('\n')).not.toContain('mass')
    expect(await xhsAdapter.search('水槽')).toMatchObject({ failure: 'not-installed' })
    expect(await xhsAdapter.installStatus()).toMatchObject({ installed: false, failure: 'not-installed' })
    expect(await dispatchAdapter('wx', 'loginStatus')).toMatchObject({ status: 'unconfigured' })
    expect(await dispatchAdapter('missing', 'search')).toMatchObject({ status: 'unavailable' })
    for (const file of ['src/modules/media/channels/wx/adapter.ts', 'src/host/adapters.ts', 'src/modules/media/channels/xhs/adapter.ts', 'src/modules/media/channels/xhs/cli.ts']) {
      const source = readFileSync(join(process.cwd(), file), 'utf8')
      expect(source).not.toMatch(/node:(?:http|https|net)/)
      expect(source).not.toContain('fetch(')
    }
    const wxSource = readFileSync(join(process.cwd(), 'src/modules/media/channels/wx/adapter.ts'), 'utf8')
    expect(wxSource).not.toContain('child_process')
    expect(methods).toContain('search')
  })
})
