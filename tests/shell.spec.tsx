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

/** The disclosure triangle of a level-1 or level-2 node, found by its label text. */
function toggleNamed(host: ParentNode, name: string): HTMLButtonElement | undefined {
  return [...host.querySelectorAll<HTMLButtonElement>('[data-toggle]')]
    .find(button => {
      const label = button.getAttribute('aria-label') ?? ''
      return label.replace(/^(展开|收起|Expand |Collapse )/, '') === name
    })
}

/** A level-3 page row under one channel. Other channels may show the same page name. */
function channelPage(host: ParentNode, channel: ChannelId, page: string): HTMLButtonElement | undefined {
  const node = host.querySelector(`[data-node="${channel}"]`) as HTMLElement | null
  if (node === null) return undefined
  return [...node.querySelectorAll('button')].find(button => button.textContent?.trim() === page)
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
    const tree = [...view.host.querySelectorAll('.matrix-studio-tree > li')]
    expect(tree.map(node => node.getAttribute('data-node'))).toEqual(['media', 'stock', 'office', 'commerce'])
  })

  it('opens on media, expands Xiaohongshu, and selects create', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={COMPACT_MIN_PX} />)
    roots.push(view.root)
    await flush()
    const shell = view.host.querySelector('[data-studio="shell"]')
    expect(shell?.getAttribute('data-layout')).toBe('split')
    const catalog = view.host.querySelector('.matrix-studio-catalog')
    const desk = view.host.querySelector('.matrix-studio-desk')
    expect(catalog!.compareDocumentPosition(desk!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    const path = view.host.querySelector('[data-path]')
    expect(path?.getAttribute('data-path')).toBe('多媒体运营 / 小红书 / 创作')
    const media = view.host.querySelector('[data-node="media"]') as HTMLElement
    const channel = view.host.querySelector('[data-node="xhs"]') as HTMLElement
    expect(media.getAttribute('aria-expanded')).toBe('true')
    expect(channel.getAttribute('aria-expanded')).toBe('true')
    const leaves = [...view.host.querySelectorAll('[data-page-tab]')]
    expect(leaves.map(leaf => leaf.getAttribute('data-page-tab'))).toEqual(['config', 'discover', 'create'])
    expect(view.host.querySelector('[data-page-tab="create"]')?.getAttribute('aria-current')).toBe('true')
    expect(view.host.querySelector('[data-page="create"]')).toBeTruthy()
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
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('先量水槽')
    await click(buttonNamed(view.host, '发现'))
    expect(view.host.querySelector('[data-page="discover"]')).toBeTruthy()
    expect(view.host.querySelector('[data-current-work]')?.getAttribute('data-current-work')).toBe('work1')
    expect(view.host.querySelector('[data-work-id="work1"]')).toBeNull()
    await click(buttonNamed(view.host, '配置'))
    expect(view.host.querySelector('[data-page="config"]')?.textContent).toContain('不会写进作品状态')
    await flush()
    expect(view.host.querySelector('[data-page="config"]')?.textContent).toContain('没有发起外部请求')
    await click(buttonNamed(view.host, '创作'))
    expect(view.host.querySelector('[data-page="create"]')?.textContent).toContain('创作中')
    expect(api.created).toEqual([])
  })

  it('returns from an open canvas to the work table and keeps the selection', async () => {
    const work = newWork('xhs', 'work1', '先量水槽')
    work.blocks = [createBlock('block1', 'title', '先量水槽')]
    const api = memoryApi([work])
    const view = mount(<Studio t={translate('zh')} api={api} width={COMPACT_MIN_PX} />)
    roots.push(view.root)
    await flush()
    await click(view.host.querySelector('[data-work-id="work1"]') as HTMLButtonElement)
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('先量水槽')
    expect(view.host.querySelector('[data-work-id="work1"]')).toBeNull()
    await click(buttonNamed(view.host, '← 作品'))
    const row = view.host.querySelector('[data-work-id="work1"]')
    expect(row).toBeTruthy()
    expect(row?.getAttribute('aria-current')).toBe('true')
    expect(view.host.querySelector('[data-page="create"] h2')).toBeNull()
  })

  it('filters the board by status and clears the filter on a second click', async () => {
    const pending = newWork('xhs', 'work1', '通勤包一周')
    pending.status = '待确认'
    const drafting = newWork('xhs', 'work2', '先量水槽')
    drafting.status = '创作中'
    const api = memoryApi([pending, drafting])
    const view = mount(<Studio t={translate('zh')} api={api} width={COMPACT_MIN_PX} />)
    roots.push(view.root)
    await flush()
    const card = view.host.querySelector('[data-status-card="待确认"]') as HTMLButtonElement
    expect(card.textContent).toContain('1')
    await click(card)
    expect([...view.host.querySelectorAll('[data-work-id]')].map(node => node.getAttribute('data-work-id'))).toEqual(['work1'])
    expect(card.getAttribute('aria-pressed')).toBe('true')
    await click(card)
    expect([...view.host.querySelectorAll('[data-work-id]')].map(node => node.getAttribute('data-work-id'))).toEqual(['work1', 'work2'])
    expect(card.getAttribute('aria-pressed')).toBe('false')
  })

  it('stacks the catalog above the workspace and keeps the path', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={COMPACT_MIN_PX - 1} />)
    roots.push(view.root)
    await flush()
    const shell = view.host.querySelector('[data-studio="shell"]')
    expect(shell?.getAttribute('data-layout')).toBe('stack')
    const catalog = view.host.querySelector('.matrix-studio-catalog')
    const desk = view.host.querySelector('.matrix-studio-desk')
    expect(catalog).toBeTruthy()
    expect(desk).toBeTruthy()
    expect(catalog!.compareDocumentPosition(desk!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 小红书 / 创作')
    expect(buttonNamed(view.host, '配置')).toBeTruthy()
    expect(buttonNamed(view.host, '发现')).toBeTruthy()
    expect(buttonNamed(view.host, '创作')).toBeTruthy()
  })

  it('shows the registered stage names under closed domains without a page or new work', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    for (const [name, stage, node] of [['电商', '候选池', 'commerce'], ['办公', '素材入库', 'office']] as const) {
      const before = view.host.querySelector('[data-path]')?.getAttribute('data-path')
      const newWorkBefore = buttonNamed(view.host, '新作品') !== undefined
      await click(buttonNamed(view.host, name))
      expect(buttonNamed(view.host, stage)).toBeTruthy()
      expect(view.host.querySelector(`[data-node="${node}"] [data-page-tab]`)).toBeNull()
      expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe(before)
      expect(buttonNamed(view.host, '新作品') !== undefined).toBe(newWorkBefore)
      await click(buttonNamed(view.host, stage))
      expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe(`${name} / ${stage}`)
      expect(view.host.querySelector('[data-domain-state="soon"]')?.textContent?.trim()).toBe('稍后开放')
      // The workspace offers no channel pages or new work. Other branches of the
      // catalog keep their own pages open.
      const desk = view.host.querySelector('.matrix-studio-desk') as HTMLElement
      expect(buttonNamed(desk, '配置')).toBeUndefined()
      expect(buttonNamed(desk, '发现')).toBeUndefined()
      expect(buttonNamed(desk, '创作')).toBeUndefined()
      expect(buttonNamed(desk, '新作品')).toBeUndefined()
    }
    expect(api.created).toEqual([])
  })

  it('shows 股票 without a second level and keeps it closed', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '股票'))
    expect(view.host.querySelector('[data-domain="stock"]')).toBeTruthy()
    expect(view.host.querySelector('[data-node="stock"]')?.getAttribute('aria-expanded')).toBeNull()
    expect(view.host.querySelector('[data-domain-state="soon"]')?.textContent?.trim()).toBe('稍后开放')
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('股票')
    const desk = view.host.querySelector('.matrix-studio-desk') as HTMLElement
    expect(buttonNamed(desk, '新作品')).toBeUndefined()
    expect(buttonNamed(desk, '配置')).toBeUndefined()
    expect(api.created).toEqual([])
  })

  it('expands channels independently and opens the page last used on that channel', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '公众号'))
    expect(view.host.querySelector('[data-node="wx"]')?.getAttribute('aria-expanded')).toBe('true')
    // Opening 公众号 leaves 小红书 open: the catalog is not an accordion.
    expect(view.host.querySelector('[data-node="xhs"]')?.getAttribute('aria-expanded')).toBe('true')
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 公众号 / 创作')
    await click(channelPage(view.host, 'wx', '发现'))
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 公众号 / 发现')
    await click(buttonNamed(view.host, '小红书'))
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 小红书 / 创作')
    await click(buttonNamed(view.host, '公众号'))
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 公众号 / 发现')
    await click(toggleNamed(view.host, '多媒体运营'))
    expect(view.host.querySelector('[data-node="media"]')?.getAttribute('aria-expanded')).toBe('false')
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 公众号 / 发现')
  })

  it('keeps every level-1 domain at one indent and toggles each on its own', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    const topLevel = [...view.host.querySelectorAll('.matrix-studio-tree > li')]
    expect(topLevel.map(node => node.getAttribute('data-node'))).toEqual(['media', 'stock', 'office', 'commerce'])
    // 股票, 办公, and 电商 are peers of 多媒体运营, not children of it.
    for (const node of ['stock', 'office', 'commerce']) {
      expect(view.host.querySelector(`[data-node="${node}"]`)?.parentElement?.classList.contains('matrix-studio-tree')).toBe(true)
    }
    expect(view.host.querySelector('[data-node="media"] > ul [data-node="stock"]')).toBeNull()
    expect(view.host.querySelector('[data-node="media"] > ul [data-node="office"]')).toBeNull()
    expect(view.host.querySelector('[data-node="media"] > ul [data-node="commerce"]')).toBeNull()
  })

  it('collapses a domain on a second click of its own triangle', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    expect(view.host.querySelector('[data-node="media"]')?.getAttribute('aria-expanded')).toBe('true')
    await click(toggleNamed(view.host, '多媒体运营'))
    expect(view.host.querySelector('[data-node="media"]')?.getAttribute('aria-expanded')).toBe('false')
    expect(view.host.querySelector('[data-node="xhs"]')).toBeNull()
    await click(toggleNamed(view.host, '多媒体运营'))
    expect(view.host.querySelector('[data-node="media"]')?.getAttribute('aria-expanded')).toBe('true')
    expect(view.host.querySelector('[data-node="xhs"]')).toBeTruthy()
    // The workspace never moved while the catalog was collapsed.
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 小红书 / 创作')
  })

  it('collapses a channel on a second click of its own triangle', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    expect(view.host.querySelector('[data-node="xhs"]')?.getAttribute('aria-expanded')).toBe('true')
    await click(toggleNamed(view.host, '小红书'))
    expect(view.host.querySelector('[data-node="xhs"]')?.getAttribute('aria-expanded')).toBe('false')
    expect(view.host.querySelector('[data-page-tab="create"]')).toBeNull()
    await click(toggleNamed(view.host, '小红书'))
    expect(view.host.querySelector('[data-node="xhs"]')?.getAttribute('aria-expanded')).toBe('true')
    expect(view.host.querySelector('[data-page-tab="create"]')?.getAttribute('aria-current')).toBe('true')
  })

  it('opens several domains at once without closing the others', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(toggleNamed(view.host, '办公'))
    expect(view.host.querySelector('[data-node="office"]')?.getAttribute('aria-expanded')).toBe('true')
    // 多媒体运营 stays expanded, including the open 小红书 branch.
    expect(view.host.querySelector('[data-node="media"]')?.getAttribute('aria-expanded')).toBe('true')
    expect(view.host.querySelector('[data-node="xhs"]')?.getAttribute('aria-expanded')).toBe('true')
    await click(toggleNamed(view.host, '电商'))
    expect(view.host.querySelector('[data-node="office"]')?.getAttribute('aria-expanded')).toBe('true')
    expect(view.host.querySelector('[data-node="commerce"]')?.getAttribute('aria-expanded')).toBe('true')
    expect(buttonNamed(view.host, '素材入库')).toBeTruthy()
    expect(buttonNamed(view.host, '候选池')).toBeTruthy()
    // Expanding an empty domain leaves the workspace where it was.
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 小红书 / 创作')
  })

  it('clears the selection and the canvas when the work is not on the new channel', async () => {
    const work = newWork('xhs', 'work1', '先量水槽')
    work.blocks = [createBlock('block1', 'paragraph', '原文')]
    const api = memoryApi([work])
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(view.host.querySelector('[data-work-id="work1"]') as HTMLButtonElement)
    await click(buttonNamed(view.host, '公众号'))
    expect(view.host.querySelector('[data-page="create"]')).toBeTruthy()
    expect(view.host.querySelector('[data-empty="works"]')?.textContent).toBe('还没有作品')
    await click(buttonNamed(view.host, '小红书'))
    expect(view.host.querySelector('[data-work-id="work1"]')).toBeTruthy()
    expect(view.host.querySelector('[data-work-id="work1"]')?.getAttribute('aria-current')).toBeNull()
  })

  it('keeps a work selected when its own channel is opened again', async () => {
    const work = newWork('wx', 'wx1', '给家里挑洗碗机')
    work.blocks = [createBlock('block1', 'paragraph', '原文')]
    const api = memoryApi([work])
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '公众号'))
    await click(view.host.querySelector('[data-work-id="wx1"]') as HTMLButtonElement)
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('给家里挑洗碗机')
    await click(buttonNamed(view.host, '公众号'))
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('给家里挑洗碗机')
    await click(view.host.querySelector('[data-action="back-to-works"]') as HTMLButtonElement)
    expect(view.host.querySelector('[data-work-id="wx1"]')?.getAttribute('aria-current')).toBe('true')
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
    await click(buttonNamed(view.host, '创作'))
    await click(view.host.querySelector('[data-work-id="work1"]') as HTMLButtonElement)
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('先量水槽')
    await click(buttonNamed(view.host, '发现'))
    await typeInto(view.host.querySelector('input'), '水槽宽度')
    await click(buttonNamed(view.host, '搜索'))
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

  it('creates from a note in discover, switches to create, and opens the canvas', async () => {
    const api = memoryApi()
    api.callAdapter = async () => ({
      status: 'ok',
      notes: [{ id: 'note1', title: '水槽量完再买', source: 'https://example.test/n1', excerpt: '嵌入宽度不够。' }],
    })
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '发现'))
    expect(view.host.querySelector('[data-work-id]')).toBeNull()
    await click(buttonNamed(view.host, '搜索'))
    await flush()
    await click(view.host.querySelector('[data-note-id="note1"] [data-action="create-note"]') as HTMLButtonElement)
    await flush()
    expect(api.created).toEqual(['xhs'])
    expect(view.host.querySelector('[data-path]')?.getAttribute('data-path')).toBe('多媒体运营 / 小红书 / 创作')
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('未命名')
    expect(view.host.querySelector('[data-work-id]')).toBeNull()
  })

  it('keeps search on discover and leaves the work table off that page', async () => {
    const work = newWork('xhs', 'work1', '先量水槽')
    work.blocks = [createBlock('block1', 'paragraph', '原文')]
    const api = memoryApi([work])
    const view = mount(<Studio t={translate('zh')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, '发现'))
    expect(view.host.querySelector('[data-page="discover"] input')).toBeTruthy()
    expect(view.host.querySelector('[data-page="create"]')).toBeNull()
    expect(view.host.querySelector('[data-status-card]')).toBeNull()
    await click(buttonNamed(view.host, '配置'))
    expect(view.host.querySelector('[data-page="config"] input')).toBeNull()
    expect(view.host.querySelector('[data-status-card]')).toBeNull()
  })

  it('shows the English later notice for closed domains', async () => {
    const api = memoryApi()
    const view = mount(<Studio t={translate('en')} api={api} width={900} />)
    roots.push(view.root)
    await flush()
    await click(buttonNamed(view.host, 'Commerce'))
    expect(buttonNamed(view.host, 'Candidate pool')).toBeTruthy()
    await click(buttonNamed(view.host, 'Candidate pool'))
    expect(view.host.textContent).toContain('Opens later')
    expect(buttonNamed(view.host, 'New work')).toBeUndefined()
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
    await click(view.host.querySelector('[data-work-id="work1"]') as HTMLButtonElement)
    await click(view.host.querySelector('[data-page="create"] [data-action="edit"]') as HTMLButtonElement)
    const input = view.host.querySelector('input')
    expect(input?.getAttribute('aria-label')).toBe('作品名称')
    expect(input?.value).toBe('先量水槽')
    await typeInto(input, '  改过的标题  ')
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('改过的标题')
    await click(buttonNamed(view.host, '取消'))
    expect(view.host.querySelector('[data-page="create"] h2')?.textContent).toBe('先量水槽')
    expect(api.works[0].title).toBe('先量水槽')
    await click(view.host.querySelector('[data-action="back-to-works"]') as HTMLButtonElement)
    expect(view.host.querySelector('[data-work-id="work1"]')?.textContent).toContain('先量水槽')
    await click(view.host.querySelector('[data-action="edit"]') as HTMLButtonElement)
    await typeInto(view.host.querySelector('input'), '改过的标题')
    await click(buttonNamed(view.host, '保存'))
    expect(view.host.querySelector('[data-work-id="work1"]')?.textContent).toContain('改过的标题')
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
