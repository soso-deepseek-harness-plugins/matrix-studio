// @vitest-environment happy-dom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import type { StudioApi } from '../src/client/api.ts'
import { zh, type StudioKey } from '../src/client/locales.ts'
import { Studio } from '../src/client/Studio.tsx'
import type { AdapterNote, AdapterOutcome } from '../src/shared/adapter.ts'
import { acceptPatch } from '../src/shared/patch.ts'
import { createBlock, createPatch, newWork, withEvidence, type Work } from '../src/shared/work.ts'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const APP_SECRET = '0123456789abcdef0123456789abcdef'

function translate(key: StudioKey, params?: Record<string, unknown>): string {
  let text: string = zh[key]
  if (params !== undefined) {
    for (const [name, value] of Object.entries(params)) text = text.replaceAll(`{${name}}`, String(value))
  }
  return text
}

function wxWork(): Work {
  const work = newWork('wx', 'wx1', '给家里挑洗碗机')
  work.sessionId = 'session-wx'
  work.blocks = [
    createBlock('title', 'title', '给家里挑洗碗机'),
    createBlock('p1', 'paragraph', '嵌入宽度不够。'),
  ]
  return work
}

function memoryApi(
  initial: Work[],
  callAdapter: StudioApi['callAdapter'],
): StudioApi & { works: Work[]; calls: string[] } {
  const works = initial.map(work => structuredClone(work))
  const calls: string[] = []
  return {
    works,
    calls,
    async listWorks() {
      return { works: works.map(work => structuredClone(work)), errors: [] }
    },
    async createWork(channel) {
      const work = newWork(channel, `made-${works.length + 1}`, '')
      work.sessionId = `session-${work.id}`
      works.push(work)
      return structuredClone(work)
    },
    async ensureSession(workId) {
      const found = works.find(work => work.id === workId)
      if (found === undefined) throw new Error('missing work')
      return structuredClone(found)
    },
    async addEvidence(workId, evidence) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      const next = withEvidence(works[index], evidence)
      works[index] = next
      return structuredClone(next)
    },
    async renameWork(workId, title) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      const next = { ...structuredClone(works[index]), title }
      works[index] = next
      return structuredClone(next)
    },
    async deleteWork() { /* unused */ },
    async acceptPatch(workId, patch) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      const outcome = acceptPatch(works[index], patch)
      if (outcome.status === 'accepted') works[index] = outcome.work
      return outcome.status === 'accepted'
        ? { status: 'accepted' as const, work: structuredClone(outcome.work) }
        : outcome
    },
    async completeTurn() {
      return { prose: '', patches: [createPatch('p1', 1, '先看宽度。')] }
    },
    async callAdapter(channel, method, input = '') {
      calls.push(`${channel}:${method}:${input}`)
      return callAdapter(channel, method, input)
    },
  }
}

function mount(node: React.ReactNode): { host: HTMLDivElement; root: Root } {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const root = createRoot(host)
  act(() => { root.render(node) })
  return { host, root }
}

async function flush(): Promise<void> {
  await act(async () => { await Promise.resolve() })
  await act(async () => { await Promise.resolve() })
}

function buttonNamed(host: ParentNode, name: string): HTMLButtonElement | undefined {
  return [...host.querySelectorAll('button')].find(button => button.textContent?.trim() === name)
}

async function click(button: HTMLButtonElement | undefined): Promise<void> {
  await act(async () => {
    button?.click()
    await Promise.resolve()
  })
}

async function typeInto(input: HTMLInputElement | null, value: string): Promise<void> {
  await act(async () => {
    if (input === null) return
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
    setter?.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

const article: AdapterNote = {
  id: 'articleSn1',
  title: '水槽量完再买',
  source: 'https://mp.weixin.qq.com/s?sn=articleSn1',
  excerpt: '嵌入宽度不够。',
  publishedAt: '2023-11-14T22:13:20.000Z',
}

function readyProbe(): AdapterOutcome {
  return { status: 'ready', loggedIn: true, reason: 'ok', appIdMask: '••••abcd', secretMask: '••••cdef' }
}

describe('wechat channel pages', () => {
  const roots: Root[] = []
  afterEach(() => {
    for (const root of roots) act(() => { root.unmount() })
    roots.length = 0
    document.body.innerHTML = ''
  })

  it('saves credentials as a mask and states a failed probe', async () => {
    const api = memoryApi([], async (_channel, method, input = '') => {
      if (method === 'loginStatus') return { status: 'unconfigured', loggedIn: false, reason: 'unconfigured' }
      if (method === 'startLogin') {
        expect(input).toContain(APP_SECRET)
        return { status: 'denied', loggedIn: false, reason: 'permission', appIdMask: '••••abcd', secretMask: '••••cdef' }
      }
      return { status: 'failed', failure: 'failed' }
    })
    const view = mount(<Studio t={translate} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '公众号'))
    await click(buttonNamed(view.host, '配置'))
    await flush()
    await typeInto(view.host.querySelector('[aria-label="AppID"]'), 'wx1234567890abcd')
    await typeInto(view.host.querySelector('[aria-label="AppSecret"]'), APP_SECRET)
    await click(buttonNamed(view.host, '保存'))
    await flush()
    expect(view.host.querySelector('[data-secret-mask="••••cdef"]')?.textContent).toContain('只写')
    expect(view.host.querySelector('[data-probe="permission"]')?.textContent).toContain('不能写草稿')
    expect(view.host.textContent).not.toContain(APP_SECRET)
    expect((view.host.querySelector('[aria-label="AppSecret"]') as HTMLInputElement).value).toBe('')
    expect(api.works).toEqual([])
  })

  it('hides draft delivery when the probe failed', async () => {
    const api = memoryApi([wxWork()], async (_channel, method) => {
      if (method === 'loginStatus') {
        return { status: 'denied', loggedIn: false, reason: 'credentials', appIdMask: '••••abcd', secretMask: '••••cdef' }
      }
      return { status: 'failed', failure: 'failed' }
    })
    const view = mount(<Studio t={translate} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '公众号'))
    await click(view.host.querySelector('[data-work-id="wx1"]') as HTMLButtonElement)
    await flush()
    expect(view.host.querySelector('[data-action="write-draft"]')).toBeNull()
    expect(view.host.querySelector('[data-draft="closed"]')?.textContent).toContain('不能写入草稿箱')
    expect(api.calls.some(call => call.startsWith('wx:deliver'))).toBe(false)
  })

  it('asks for a cover before writing and sends the upload once a cover is chosen', async () => {
    const api = memoryApi([wxWork()], async (_channel, method, input = '') => {
      if (method === 'loginStatus') return readyProbe()
      if (method === 'deliver') {
        const next = { ...structuredClone(api.works[0]), status: '已交付' as const, receipt: { draftId: 'DRAFT1' } }
        api.works[0] = next
        expect(input).toContain('cover.jpg')
        expect(input).not.toContain(APP_SECRET)
        return { status: 'ready', reason: 'ok', work: structuredClone(next) }
      }
      return { status: 'failed', failure: 'failed' }
    })
    const view = mount(<Studio t={translate} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '公众号'))
    await click(view.host.querySelector('[data-work-id="wx1"]') as HTMLButtonElement)
    await flush()
    const write = view.host.querySelector('[data-action="write-draft"]') as HTMLButtonElement
    expect(write.disabled).toBe(false)
    await click(write)
    await flush()
    expect(view.host.querySelector('[data-draft="needs-cover"]')?.textContent).toContain('封面')
    expect(api.calls.some(call => call.startsWith('wx:deliver'))).toBe(false)
    const input = view.host.querySelector('[data-action="upload-cover"]') as HTMLInputElement
    const file = new File(['jpeg'], 'cover.jpg', { type: 'image/jpeg' })
    await act(async () => {
      Object.defineProperty(input, 'files', { configurable: true, value: { 0: file, length: 1, item: () => file } })
      input.dispatchEvent(new Event('change', { bubbles: true }))
      await Promise.resolve()
    })
    await flush()
    expect(view.host.querySelector('[data-cover="chosen"]')).toBeTruthy()
    await click(view.host.querySelector('[data-action="write-draft"]') as HTMLButtonElement)
    await flush()
    expect(api.calls.some(call => call.startsWith('wx:deliver'))).toBe(true)
    expect(api.works[0].status).toBe('已交付')
    expect(api.works[0].receipt).toEqual({ draftId: 'DRAFT1' })
    expect(view.host.querySelector('[data-draft="done"]')?.textContent).toContain('DRAFT1')
    expect(view.host.textContent).not.toContain(APP_SECRET)
  })

  it('keeps draft writing closed while a patch is unaccepted', async () => {
    const api = memoryApi([wxWork()], async (_channel, method) => {
      if (method === 'loginStatus') return readyProbe()
      return { status: 'failed', failure: 'failed' }
    })
    const view = mount(<Studio t={translate} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '公众号'))
    await click(view.host.querySelector('[data-work-id="wx1"]') as HTMLButtonElement)
    await flush()
    const area = view.host.querySelector('textarea')
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set
      setter?.call(area, '这段再短一点')
      area?.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await click(buttonNamed(view.host, '调整这段'))
    await flush()
    const write = view.host.querySelector('[data-action="write-draft"]') as HTMLButtonElement
    expect(write.disabled).toBe(true)
    expect(view.host.textContent).toContain('还有未接受的修改')
    await click(write)
    expect(api.calls.some(call => call.startsWith('wx:deliver'))).toBe(false)
    expect(api.works[0].status).toBe('创作中')
    expect(api.works[0].blocks.find(block => block.id === 'p1')?.revision).toBe(1)
  })

  it('lists an opened article, keeps it as evidence, and can start a drafting work from it', async () => {
    const api = memoryApi([wxWork()], async (_channel, method) => {
      if (method === 'loginStatus') return readyProbe()
      if (method === 'search') {
        return {
          status: 'ok',
          notes: [
            article,
            { ...article, id: 'articleSn2', title: '另一篇', excerpt: '另一段摘录', source: 'https://mp.weixin.qq.com/s?sn=articleSn2' },
          ],
        }
      }
      return { status: 'failed', failure: 'failed' }
    })
    const view = mount(<Studio t={translate} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '公众号'))
    await click(view.host.querySelector('[data-work-id="wx1"]') as HTMLButtonElement)
    await click(buttonNamed(view.host, '发现'))
    await flush()
    expect(view.host.textContent).toContain('只列出能打开的公众号文章')
    const search = view.host.querySelector('[data-page="discover"] input') as HTMLInputElement
    await typeInto(search, '水槽')
    await click(buttonNamed(view.host, '搜索'))
    await flush()
    expect(view.host.querySelector('[data-published="2023-11-14T22:13:20.000Z"]')).toBeTruthy()
    expect(view.host.textContent).toContain('嵌入宽度不够')
    await click(view.host.querySelector('[data-action="keep-note"]') as HTMLButtonElement)
    await flush()
    expect(api.works[0].evidence[0]).toMatchObject({
      source: article.source,
      capturedAt: article.publishedAt,
      excerpt: '嵌入宽度不够。',
    })
    expect(api.works[0].blocks[0].revision).toBe(1)
    expect(api.works[0].status).toBe('创作中')
    await click(view.host.querySelector('[data-note-id="articleSn2"] [data-action="create-note"]') as HTMLButtonElement)
    await flush()
    const created = api.works.find(work => work.id !== 'wx1')
    expect(created?.channel).toBe('wx')
    expect(created?.status).toBe('创作中')
    expect(created?.evidence[0]).toMatchObject({ source: 'https://mp.weixin.qq.com/s?sn=articleSn2', excerpt: '另一段摘录' })
    expect(created?.blocks).toEqual([])
    expect(view.host.querySelector('[data-page="create"]')?.textContent).toContain('创作中')
  })

  it('keeps the search box and an empty list when nothing opens', async () => {
    const api = memoryApi([], async (_channel, method) => {
      if (method === 'search') return { status: 'ok', notes: [] }
      if (method === 'loginStatus') return { status: 'unconfigured', loggedIn: false, reason: 'unconfigured' }
      return { status: 'failed', failure: 'failed' }
    })
    const view = mount(<Studio t={translate} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '公众号'))
    await click(buttonNamed(view.host, '发现'))
    await flush()
    const search = view.host.querySelector('[data-page="discover"] input') as HTMLInputElement
    await typeInto(search, '没有的文章')
    await click(buttonNamed(view.host, '搜索'))
    await flush()
    expect(view.host.querySelector('[data-page="discover"] input')).toBeTruthy()
    expect(view.host.textContent).toContain('没有找到能打开的公众号文章')
    expect(view.host.querySelector('[data-note-id]')).toBeNull()
  })
})
