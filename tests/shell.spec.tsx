// @vitest-environment happy-dom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { StudioApi } from '../src/client/api.ts'
import { en, zh, type StudioKey } from '../src/client/locales.ts'
import { COMPACT_MIN_PX } from '../src/client/layout.ts'
import { Studio, StudioMain } from '../src/client/Studio.tsx'
import { acceptPatch } from '../src/shared/patch.ts'
import { createBlock, newWork, withEvidence, type Evidence, type Patch, type Work } from '../src/shared/work.ts'
import type { ChannelId } from '../src/shared/domain.ts'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const dictionaries = { zh, en }

function translate(language: 'zh' | 'en') {
  const dict = dictionaries[language]
  return (key: StudioKey, params?: Record<string, unknown>) => {
    let text: string = dict[key]
    if (params !== undefined) {
      for (const [name, value] of Object.entries(params)) text = text.replaceAll(`{${name}}`, String(value))
    }
    return text
  }
}

function memoryApi(initial: Work[] = [], errors: { id: string; message: string }[] = []): StudioApi & {
  created: ChannelId[]
  works: Work[]
} {
  const works = initial.map(work => structuredClone(work))
  const api = {
    created: [] as ChannelId[],
    works,
    async listWorks() {
      return { works: works.map(work => structuredClone(work)), errors: [...errors] }
    },
    async createWork(channel: ChannelId) {
      api.created.push(channel)
      const work = newWork(channel, `made-${api.created.length}`, '')
      work.sessionId = `session-${work.id}`
      works.push(work)
      return structuredClone(work)
    },
    async ensureSession(workId: string) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      if (works[index].sessionId !== undefined) return structuredClone(works[index])
      const next = { ...structuredClone(works[index]), sessionId: `session-${workId}` }
      works[index] = next
      return structuredClone(next)
    },
    async addEvidence(workId: string, evidence: Evidence) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      const next = withEvidence(works[index], evidence)
      works[index] = next
      return structuredClone(next)
    },
    async renameWork(workId: string, title: string) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      const next = { ...structuredClone(works[index]), title: title.trim() }
      works[index] = next
      return structuredClone(next)
    },
    async deleteWork(workId: string) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      works.splice(index, 1)
    },
    async acceptPatch(workId: string, patch: Patch) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      const outcome = acceptPatch(works[index], patch)
      if (outcome.status === 'accepted') works[index] = outcome.work
      return outcome.status === 'accepted'
        ? { status: 'accepted' as const, work: structuredClone(outcome.work) }
        : outcome
    },
    async completeTurn() {
      return { prose: '', patches: [], unavailable: 'no-work-turn' as const }
    },
    async callAdapter() {
      return { status: 'unavailable', reason: 'adapter-unavailable' }
    },
  }
  return api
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
}

function buttonNamed(host: ParentNode, name: string): HTMLButtonElement | undefined {
  return [...host.querySelectorAll('button')].find(button => button.textContent?.trim() === name)
}

async function typeInto(input: HTMLInputElement | null, value: string): Promise<void> {
  await act(async () => {
    if (input === null) return
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
    setter?.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

async function click(button: HTMLButtonElement | undefined): Promise<void> {
  await act(async () => {
    button?.click()
    await Promise.resolve()
  })
}

describe('studio shell', () => {
  const roots: Root[] = []
  afterEach(() => {
    for (const root of roots) act(() => { root.unmount() })
    roots.length = 0
    document.body.innerHTML = ''
    vi.unstubAllGlobals()
  })

  it('opens the empty studio when no session is selected', async () => {
    const api = memoryApi()
    const view = mount(
      <StudioMain
        t={translate('zh')}
        listWorks={api.listWorks}
        createWork={api.createWork}
        ensureSession={api.ensureSession}
        addEvidence={api.addEvidence}
        renameWork={api.renameWork}
        deleteWork={api.deleteWork}
        acceptPatch={api.acceptPatch}
        completeTurn={api.completeTurn}
        callAdapter={api.callAdapter}
      />,
    )
    roots.push(view.root)
    await flush()
    const shell = view.host.querySelector('[data-studio="shell"]')
    expect(shell?.getAttribute('data-session')).toBe('none')
    expect(shell?.textContent).toContain('矩阵工坊')
    expect(view.host.querySelector('[data-empty="works"]')?.textContent).toBe('还没有作品')
    expect(buttonNamed(view.host, '配置')).toBeTruthy()
    expect(buttonNamed(view.host, '发现')).toBeTruthy()
    expect(buttonNamed(view.host, '创作')).toBeTruthy()
    const tabs = [...view.host.querySelectorAll('.matrix-studio-sub [data-channel]')]
    expect(tabs.map(tab => tab.getAttribute('data-channel'))).toEqual(['wx', 'xhs'])
  })

  it('switches the three pages without changing the selected work', async () => {
    const work = newWork('xhs', 'work1', '先量水槽')
    work.status = '创作中'
    work.blocks = [createBlock('block1', 'title', '先量水槽')]
    const api = memoryApi([work])
    const view = mount(<Studio t={translate('zh')} api={api} width={COMPACT_MIN_PX} />)
    roots.push(view.root)
    await flush()
    const row = view.host.querySelector('[data-work-id="work1"]') as HTMLButtonElement
    await click(row)
    expect(row.getAttribute('aria-current')).toBe('true')
    expect(row.textContent).toContain('创作中')
    await click(buttonNamed(view.host, '发现'))
    expect(view.host.querySelector('[data-page="discover"]')).toBeTruthy()
    expect(view.host.querySelector('[aria-current="true"]')?.textContent).toContain('先量水槽')
    await click(buttonNamed(view.host, '配置'))
    expect(view.host.querySelector('[data-page="config"]')?.textContent).toContain('不会写进作品状态')
    await flush()
    expect(view.host.querySelector('[data-page="config"]')?.textContent).toContain('没有发起外部请求')
    expect(view.host.querySelector('[aria-current="true"]')?.textContent).toContain('创作中')
    await click(buttonNamed(view.host, '创作'))
    expect(view.host.querySelector('[data-page="create"]')?.textContent).toContain('创作中')
    expect(api.created).toEqual([])
  })

  it('stacks the list above the pages and keeps the page names', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={COMPACT_MIN_PX - 1} />)
    roots.push(view.root)
    await flush()
    const shell = view.host.querySelector('[data-studio="shell"]')
    expect(shell?.getAttribute('data-layout')).toBe('stack')
    const list = view.host.querySelector('.matrix-studio-list')
    const desk = view.host.querySelector('.matrix-studio-desk')
    expect(list).toBeTruthy()
    expect(desk).toBeTruthy()
    expect(list!.compareDocumentPosition(desk!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(buttonNamed(view.host, '配置')).toBeTruthy()
    expect(buttonNamed(view.host, '发现')).toBeTruthy()
    expect(buttonNamed(view.host, '创作')).toBeTruthy()
  })

  it('shows only a later notice for closed domains and does not create a work', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    for (const name of ['电商', '办公', '股票']) {
      await click(buttonNamed(view.host, name))
      expect(view.host.querySelector('[data-domain-state="soon"]')?.textContent?.trim()).toBe('稍后开放')
      expect(view.host.textContent).not.toContain('候选池')
      expect(view.host.textContent).not.toContain('素材入库')
      expect(view.host.textContent).not.toContain('站名')
      expect(buttonNamed(view.host, '新作品')).toBeUndefined()
      expect(buttonNamed(view.host, '配置')).toBeUndefined()
      expect(buttonNamed(view.host, '发现')).toBeUndefined()
      expect(buttonNamed(view.host, '创作')).toBeUndefined()
    }
    expect(view.host.querySelector('[data-domain="stock"]')).toBeTruthy()
    expect(api.created).toEqual([])
  })

  it('creates a work on the enabled channel and reports a corrupt file', async () => {
    const fetchSpy = vi.fn(() => { throw new Error('external request') })
    vi.stubGlobal('fetch', fetchSpy)
    const api = memoryApi([], [{ id: 'broken', message: 'invalid' }])
    const view = mount(<Studio t={translate('en')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    expect(view.host.textContent).toContain('Matrix Studio')
    expect(view.host.textContent).toContain('Cannot read work broken')
    await click(buttonNamed(view.host, 'New work'))
    expect(api.created).toEqual(['xhs'])
    expect(view.host.textContent).toContain('Drafting')
    expect(view.host.textContent).toContain('Xiaohongshu')
    await click(buttonNamed(view.host, 'Discover'))
    await typeInto(view.host.querySelector('input'), '水槽')
    await click(buttonNamed(view.host, 'Search'))
    expect(view.host.querySelector('[data-adapter="unavailable"]')?.textContent).toContain('no external request')
    expect(buttonNamed(view.host, 'Keep as evidence')).toBeTruthy()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('keeps a search on the selected work and leaves block revision unchanged', async () => {
    const fetchSpy = vi.fn(() => { throw new Error('external request') })
    vi.stubGlobal('fetch', fetchSpy)
    const work = newWork('xhs', 'work1', '先量水槽')
    work.blocks = [createBlock('block1', 'paragraph', '原文')]
    const api = memoryApi([work])
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '发现'))
    await typeInto(view.host.querySelector('input'), '水槽宽度')
    await click(buttonNamed(view.host, '搜索'))
    expect(view.host.querySelector('[data-adapter="unavailable"]')).toBeTruthy()
    await click(buttonNamed(view.host, '收为证据'))
    expect(view.host.textContent).toContain('先选择一篇作品')
    expect(api.works[0].evidence).toEqual([])
    expect(api.works[0].blocks[0].revision).toBe(1)
    await click(view.host.querySelector('[data-work-id="work1"]') as HTMLButtonElement)
    await click(buttonNamed(view.host, '收为证据'))
    expect(view.host.textContent).toContain('已留下')
    expect(api.works[0].evidence).toHaveLength(1)
    expect(api.works[0].evidence[0]).toMatchObject({ source: 'xhs', excerpt: '水槽宽度' })
    expect(api.works[0].blocks).toEqual([{ id: 'block1', kind: 'paragraph', revision: 1, text: '原文' }])
    expect(api.works[0].status).toBe('创作中')
    await click(buttonNamed(view.host, '创作'))
    expect(view.host.querySelector('[aria-label="证据"]')?.textContent).toContain('水槽宽度')
    expect(view.host.querySelector('[data-page="create"]')?.textContent).toContain('创作中')
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('shows the English later notice for closed domains', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('en')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, 'Commerce'))
    expect(view.host.textContent).toContain('Opens later')
    expect(view.host.textContent).not.toContain('Candidate pool')
    await click(buttonNamed(view.host, 'Stocks'))
    expect(view.host.querySelector('[data-domain="stock"]')).toBeTruthy()
    expect(view.host.querySelector('[data-domain-state="soon"]')?.textContent).toContain('Opens later')
    expect(buttonNamed(view.host, 'New work')).toBeUndefined()
  })

  it('renames a work without touching its blocks and deletes it after confirmation', async () => {
    const work = newWork('xhs', 'work1', '先量水槽')
    work.blocks = [createBlock('block1', 'paragraph', '原文')]
    work.evidence = [{
      id: 'evidence1',
      source: 'xhs',
      capturedAt: '2026-11-27T00:00:00.000Z',
      excerpt: '水槽宽度',
    }]
    const api = memoryApi([work])
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(view.host.querySelector('[data-action="edit"]') as HTMLButtonElement)
    const input = view.host.querySelector('input')
    expect(input?.getAttribute('aria-label')).toBe('作品名称')
    expect(input?.value).toBe('先量水槽')
    await typeInto(input, '  改过的标题  ')
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('改过的标题')
    await click(buttonNamed(view.host, '取消'))
    expect(view.host.querySelector('[data-work-id="work1"]')?.textContent).toContain('先量水槽')
    expect(api.works[0].title).toBe('先量水槽')
    await click(view.host.querySelector('[data-action="edit"]') as HTMLButtonElement)
    await typeInto(view.host.querySelector('input'), '改过的标题')
    await click(buttonNamed(view.host, '保存'))
    expect(view.host.querySelector('[data-work-id="work1"]')?.textContent).toContain('改过的标题')
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('改过的标题')
    expect(api.works[0].title).toBe('改过的标题')
    expect(api.works[0].status).toBe('创作中')
    expect(api.works[0].blocks).toEqual([{ id: 'block1', kind: 'paragraph', revision: 1, text: '原文' }])
    expect(api.works[0].evidence.map(item => item.excerpt)).toEqual(['水槽宽度'])
    await click(view.host.querySelector('[data-action="delete"]') as HTMLButtonElement)
    expect(buttonNamed(view.host, '确认删除')).toBeTruthy()
    expect(api.works).toHaveLength(1)
    await click(buttonNamed(view.host, '取消'))
    expect(view.host.querySelector('[data-work-id="work1"]')).toBeTruthy()
    await click(view.host.querySelector('[data-action="delete"]') as HTMLButtonElement)
    await click(buttonNamed(view.host, '确认删除'))
    expect(view.host.querySelector('[data-work-id="work1"]')).toBeNull()
    expect(view.host.textContent).toContain('还没有作品')
    expect(api.works).toEqual([])
  })
})
