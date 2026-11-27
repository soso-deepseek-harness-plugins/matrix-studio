// @vitest-environment happy-dom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { StudioApi } from '../src/client/api.ts'
import { en, zh, type StudioKey } from '../src/client/locales.ts'
import { COMPACT_MIN_PX } from '../src/client/layout.ts'
import { Studio, StudioMain } from '../src/client/Studio.tsx'
import { createBlock, newWork, withEvidence, type Evidence, type Work } from '../src/shared/work.ts'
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
      works.push(work)
      return structuredClone(work)
    },
    async addEvidence(workId: string, evidence: Evidence) {
      const index = works.findIndex(work => work.id === workId)
      if (index < 0) throw new Error('missing work')
      const next = withEvidence(works[index], evidence)
      works[index] = next
      return structuredClone(next)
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
        addEvidence={api.addEvidence}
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

  it('shows station names for a disabled domain and does not create a work', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '电商'))
    expect(view.host.textContent).toContain('候选池')
    expect(view.host.textContent).toContain('不能新建作品')
    expect(buttonNamed(view.host, '新作品')).toBeUndefined()
    expect(buttonNamed(view.host, '配置')).toBeUndefined()
    expect(buttonNamed(view.host, '发现')).toBeUndefined()
    expect(buttonNamed(view.host, '创作')).toBeUndefined()
    expect(api.created).toEqual([])
    await click(buttonNamed(view.host, '上班'))
    expect(view.host.textContent).toContain('素材入库')
    expect(buttonNamed(view.host, '新作品')).toBeUndefined()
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

  it('shows the English station names for a disabled domain', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('en')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, 'Commerce'))
    expect(view.host.textContent).toContain('Candidate pool')
    expect(view.host.textContent).toContain('A work cannot be created')
  })
})
