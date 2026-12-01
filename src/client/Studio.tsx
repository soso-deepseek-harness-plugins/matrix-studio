/**
 * Centre-column shell. It does not read a chat session: the left-sidebar row
 * opens this panel on its own. The catalog on the left is a tree of at most three
 * levels; the workspace on the right shows one page of the selected node.
 * Config and discover are page state, not work state.
 */
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { AdapterFailure, AdapterNote, AdapterOutcome } from '../shared/adapter.js'
import { evidenceFromArticle } from '../channels/wx/articles.js'
import { evidenceFromNote, sortByEngagement } from '../channels/xhs/notes.js'
import { domains, PAGES, type ChannelId, type Domain, type DomainId, type PageId } from '../shared/domain.js'
import type { AcceptOutcome } from '../shared/patch.js'
import { createWorkId, WORK_TITLE_MAX, type Evidence, type Patch, type Work, type WorkStatus } from '../shared/work.js'
import type { StudioApi } from './api.js'
import { CreationCanvas, type CoverUpload, type PublishControls } from './canvas.js'
import { Glyph, type GlyphName } from './glyphs.js'
import { StudioIcon } from './Icon.js'
import { layoutForWidth, type StudioLayout } from './layout.js'
import type { StudioKey } from './locales.js'
import { ensureStyles } from './styles.js'

type Translate = (key: StudioKey, params?: Record<string, unknown>) => string

const DOMAIN_LABEL: Record<DomainId, StudioKey> = {
  media: 'domainMedia',
  commerce: 'domainCommerce',
  office: 'domainOffice',
  stock: 'domainStock',
}

const CHANNEL_LABEL: Record<ChannelId, StudioKey> = {
  xhs: 'channelXhs',
  wx: 'channelWx',
}

const PAGE_LABEL: Record<PageId, StudioKey> = {
  config: 'pageConfig',
  discover: 'pageDiscover',
  create: 'pageCreate',
}

const DOMAIN_GLYPH: Record<DomainId, GlyphName> = {
  media: 'media',
  commerce: 'commerce',
  office: 'office',
  stock: 'stock',
}

const CHANNEL_GLYPH: Record<ChannelId, GlyphName> = {
  xhs: 'xhs',
  wx: 'wx',
}

const PAGE_GLYPH: Record<PageId, GlyphName> = {
  config: 'config',
  discover: 'discover',
  create: 'create',
}

const STATUS_LABEL: Record<WorkStatus, StudioKey> = {
  创作中: 'statusDrafting',
  待确认: 'statusPending',
  已交付: 'statusDelivered',
  待复核: 'statusReview',
}

/** Counting and filtering order for the work board. */
const STATUS_ORDER: readonly WorkStatus[] = ['创作中', '待确认', '已交付', '待复核']

/**
 * Catalog display order. The registry keeps its own order; the shell reads
 * `domains` by id so a missing entry simply does not render.
 */
const DOMAIN_ORDER: readonly DomainId[] = ['media', 'stock', 'office', 'commerce']

function domainInOrder(id: DomainId): Domain | undefined {
  return domains.find(item => item.id === id)
}

/** The domain a channel belongs to. The catalog only shows channels under their own domain. */
function domainOfChannel(channel: ChannelId): DomainId | undefined {
  return domains.find(item => item.channels.includes(channel))?.id
}

/** Expanding a node leaves its siblings alone. */
function toggled<T>(list: readonly T[], item: T): readonly T[] {
  return list.includes(item) ? list.filter(entry => entry !== item) : [...list, item]
}

function withItem<T>(list: readonly T[], item: T): readonly T[] {
  return list.includes(item) ? list : [...list, item]
}

/** Where the workspace is. A channel node carries a page; a stage node does not. */
interface Space {
  domain: DomainId
  channel?: ChannelId
  stage?: string
  page?: PageId
}

export interface StudioProps {
  t: Translate
  api: StudioApi
  /** Centre column opened from the left sidebar. */
  host?: 'main'
  /** Measured width override. Tests pass this so the layout does not wait on the viewport. */
  width?: number
}

type StudioInjected = { t: Translate } & StudioApi

/** Centre page. The slot passes locale `t` and the remote methods; a session id is not required. */
export function StudioMain({
  t, listWorks, createWork, ensureSession, addEvidence, renameWork, deleteWork, acceptPatch, completeTurn, callAdapter,
}: StudioInjected): ReactNode {
  const api = useMemo<StudioApi>(
    () => ({ listWorks, createWork, ensureSession, addEvidence, renameWork, deleteWork, acceptPatch, completeTurn, callAdapter }),
    [listWorks, createWork, ensureSession, addEvidence, renameWork, deleteWork, acceptPatch, completeTurn, callAdapter],
  )
  return <Studio t={t} api={api} host="main" />
}

export function Studio({ t, api, host, width }: StudioProps): ReactNode {
  ensureStyles()
  const rootRef = useRef<HTMLDivElement>(null)
  const measured = useWidth(rootRef, width)
  const layout: StudioLayout = layoutForWidth(width ?? measured)
  /** Where the workspace is. `space` is the one node the workspace shows. */
  const [space, setSpace] = useState<Space>({ domain: 'media', channel: 'xhs', page: 'create' })
  /** Expanded nodes. Domains and channels open independently; opening one leaves the others alone. */
  const [openDomains, setOpenDomains] = useState<readonly DomainId[]>(['media'])
  const [openChannels, setOpenChannels] = useState<readonly ChannelId[]>(['xhs'])
  /** The page each channel was last left on. A channel not opened yet starts on 创作. */
  const [lastPage, setLastPage] = useState<Partial<Record<ChannelId, PageId>>>({})
  /** Whether the creation canvas replaces the work table. Never written onto a work. */
  const [canvasOpen, setCanvasOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState<WorkStatus | undefined>(undefined)
  const [works, setWorks] = useState<Work[]>([])
  const [errors, setErrors] = useState<{ id: string; message: string }[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined)
  const [notice, setNotice] = useState<string | undefined>(undefined)
  const [editingId, setEditingId] = useState<string | undefined>(undefined)
  const [draftTitle, setDraftTitle] = useState('')
  const [confirmId, setConfirmId] = useState<string | undefined>(undefined)
  const busy = useRef(false)
  const domain = domains.find(item => item.id === space.domain)
  const channel = space.channel
  const page = channel === undefined ? undefined : space.page
  const visible = channel === undefined ? [] : works.filter(work => work.channel === channel)
  const selected = visible.find(work => work.id === selectedId)
  const listed = statusFilter === undefined ? visible : visible.filter(work => work.status === statusFilter)
  const canvas = canvasOpen && page === 'create' && selected !== undefined
  const unboundId = canvas && selected !== undefined && selected.sessionId === undefined
    ? selected.id
    : undefined

  useEffect(() => {
    if (unboundId === undefined) return
    let cancel = false
    void api.ensureSession(unboundId).then(next => {
      if (cancel || next.sessionId === undefined) return
      const bound = next.sessionId
      setWorks(current => current.map(item => (
        item.id === next.id && item.sessionId === undefined ? { ...item, sessionId: bound } : item
      )))
    }, () => {
      if (!cancel) setNotice(t('sessionMissing'))
    })
    return () => { cancel = true }
  }, [api, unboundId, t])

  useEffect(() => {
    let cancel = false
    void api.listWorks().then(list => {
      if (cancel) return
      setWorks(list.works)
      setErrors(list.errors)
      setLoading(false)
    }, () => {
      if (cancel) return
      setLoading(false)
      setNotice(t('noProfile'))
    })
    return () => { cancel = true }
  }, [api, t])

  if (domain === undefined) return null
  const activeDomain = domain

  async function create(): Promise<void> {
    if (!activeDomain.enabled || channel === undefined) return
    setNotice(undefined)
    try {
      const work = await api.createWork(channel)
      setWorks(current => [...current, work])
      setSelectedId(work.id)
      setEditingId(undefined)
      setConfirmId(undefined)
      setCanvasOpen(true)
    } catch {
      setNotice(t('createFailed'))
    }
  }

  async function keepEvidence(evidence: Evidence): Promise<void> {
    if (selected === undefined) return
    setNotice(undefined)
    const work = await api.addEvidence(selected.id, evidence)
    setWorks(current => current.map(item => item.id === work.id ? work : item))
  }

  /** Move to a channel. A work stays selected only when it belongs to that channel. */
  function openChannelOf(next: ChannelId): void {
    const nextDomain = domainOfChannel(next)
    setSpace(current => ({
      domain: nextDomain ?? current.domain,
      channel: next,
      page: lastPage[next] ?? 'create',
    }))
    setOpenChannels(current => withItem(current, next))
    setEditingId(undefined)
    setConfirmId(undefined)
    setStatusFilter(undefined)
    const kept = works.find(item => item.id === selectedId)
    if (kept?.channel !== next) {
      setSelectedId(undefined)
      setCanvasOpen(false)
    }
  }

  /** A node with children only expands or collapses. The workspace stays put. */
  function toggleDomain(id: DomainId): void {
    setOpenDomains(current => toggled(current, id))
  }

  /** The pages of one channel expand on their own; other channels keep their state. */
  function toggleChannel(id: ChannelId): void {
    setOpenChannels(current => toggled(current, id))
  }

  /**
   * Level-1 row: a node with children toggles. A node without children has
   * nothing to expand, so it moves the workspace to its later notice.
   */
  function chooseDomain(next: Domain | undefined, id: DomainId): void {
    const hasChildren = next !== undefined && (next.channels.length > 0 || next.stages.length > 0)
    if (hasChildren) {
      toggleDomain(id)
      return
    }
    setSpace({ domain: id })
    setEditingId(undefined)
    setConfirmId(undefined)
    setCanvasOpen(false)
  }

  function openStage(next: DomainId, stage: string): void {
    setSpace({ domain: next, stage })
    setEditingId(undefined)
    setConfirmId(undefined)
    setCanvasOpen(false)
  }

  function openPage(next: PageId): void {
    if (channel === undefined) return
    setSpace(current => ({ ...current, page: next }))
    setLastPage(current => ({ ...current, [channel]: next }))
    setEditingId(undefined)
    setConfirmId(undefined)
  }

  function selectWork(id: string): void {
    if (editingId !== undefined && editingId !== id) setEditingId(undefined)
    if (confirmId !== undefined && confirmId !== id) setConfirmId(undefined)
    setSelectedId(id)
  }

  /** Opening a work replaces the table with its canvas; the catalog stays where it is. */
  function openCanvas(id: string): void {
    selectWork(id)
    setCanvasOpen(true)
  }

  function closeCanvas(): void {
    setCanvasOpen(false)
  }

  function chooseStatus(status: WorkStatus): void {
    setStatusFilter(current => current === status ? undefined : status)
  }

  function beginEdit(work: Work): void {
    setNotice(undefined)
    setConfirmId(undefined)
    setSelectedId(work.id)
    if (editingId === work.id) return
    setDraftTitle(work.title)
    setEditingId(work.id)
  }

  function cancelEdit(): void {
    setEditingId(undefined)
    setDraftTitle('')
  }

  async function saveTitle(): Promise<void> {
    if (editingId === undefined || busy.current) return
    busy.current = true
    setNotice(undefined)
    try {
      const work = await api.renameWork(editingId, draftTitle)
      setWorks(current => current.map(item => item.id === work.id ? work : item))
      setEditingId(undefined)
      setDraftTitle('')
    } catch {
      setNotice(t('renameFailed'))
    } finally {
      busy.current = false
    }
  }

  function askDelete(work: Work): void {
    setNotice(undefined)
    setEditingId(undefined)
    setSelectedId(work.id)
    setConfirmId(work.id)
  }

  function cancelDelete(): void {
    setConfirmId(undefined)
  }

  async function confirmDelete(id: string): Promise<void> {
    if (busy.current) return
    busy.current = true
    setNotice(undefined)
    try {
      await api.deleteWork(id)
      setWorks(current => current.filter(item => item.id !== id))
      setSelectedId(current => current === id ? undefined : current)
      setConfirmId(undefined)
      setEditingId(current => current === id ? undefined : current)
    } catch {
      setNotice(t('deleteFailed'))
    } finally {
      busy.current = false
    }
  }

  function replaceWork(work: Work): void {
    setWorks(current => current.map(item => item.id === work.id ? work : item))
  }

  function adoptWork(work: Work): void {
    setWorks(current => [...current.filter(item => item.id !== work.id), work])
    setSelectedId(work.id)
    setEditingId(undefined)
    setConfirmId(undefined)
    setCanvasOpen(true)
    const next = work.channel
    const nextDomain = domainOfChannel(next)
    setSpace(current => ({ domain: nextDomain ?? current.domain, channel: next, page: 'create' }))
    setLastPage(current => ({ ...current, [next]: 'create' }))
    if (nextDomain !== undefined) setOpenDomains(current => withItem(current, nextDomain))
    setOpenChannels(current => withItem(current, next))
  }

  async function acceptBlock(workId: string, patch: Patch): Promise<AcceptOutcome> {
    const outcome = await api.acceptPatch(workId, patch)
    if (outcome.status === 'accepted') {
      setWorks(current => current.map(item => item.id === outcome.work.id ? outcome.work : item))
    }
    return outcome
  }

  const workControls: WorkControls = {
    editingId,
    draftTitle,
    confirmId,
    onDraftTitle: setDraftTitle,
    onEdit: beginEdit,
    onSaveTitle: () => { void saveTitle() },
    onCancelEdit: cancelEdit,
    onAskDelete: askDelete,
    onConfirmDelete: id => { void confirmDelete(id) },
    onCancelDelete: cancelDelete,
  }

  const rootClass = host === 'main' ? 'matrix-studio matrix-studio-main' : 'matrix-studio'
  const path = spacePath(t, space, activeDomain)
  return (
    <div
      ref={rootRef}
      className={rootClass}
      data-studio="shell"
      data-layout={layout}
      data-domain={activeDomain.id}
      data-space-channel={channel ?? 'none'}
      data-space-page={page ?? 'none'}
      data-session="none"
    >
      <div className="matrix-studio-shell">
        <Catalog
          t={t}
          space={space}
          openDomains={openDomains}
          openChannels={openChannels}
          domainsInOrder={DOMAIN_ORDER.map(domainInOrder).filter((item): item is Domain => item !== undefined)}
          onDomain={chooseDomain}
          onToggleDomain={toggleDomain}
          onChannel={openChannelOf}
          onToggleChannel={toggleChannel}
          onStage={openStage}
          onPage={openPage}
        />
        <div className="matrix-studio-desk">
          <WorkspaceHeader
            t={t}
            path={path}
            selected={selected}
            page={page}
            canvas={canvas}
            enabled={activeDomain.enabled && channel !== undefined}
            onBack={closeCanvas}
            onCreate={() => { void create() }}
          />
          {activeDomain.enabled ? (
            <EnabledDomain
              t={t}
              api={api}
              channel={channel}
              page={page}
              canvas={canvas}
              listed={listed}
              counts={statusCounts(visible)}
              statusFilter={statusFilter}
              selected={selected}
              selectedId={selectedId}
              loading={loading}
              errors={errors}
              notice={notice}
              onPage={openPage}
              onOpen={openCanvas}
              onStatus={chooseStatus}
              onKeep={keepEvidence}
              onAccept={acceptBlock}
              onReplace={replaceWork}
              onAdopt={adoptWork}
              controls={workControls}
            />
          ) : (
            <section className="matrix-studio-soon" data-domain-state="soon">
              <div className="matrix-studio-soon-hero">
                <span className="matrix-studio-soon-mark" data-tone={activeDomain.id} aria-hidden="true">
                  <Glyph name={DOMAIN_GLYPH[activeDomain.id]} size={22} />
                </span>
                <p className="matrix-studio-soon-title">{t('comingSoon')}</p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

/** The header path, e.g. 多媒体运营 / 小红书 / 创作. */
function spacePath(t: Translate, space: Space, domain: Domain): string[] {
  const parts: string[] = [t(DOMAIN_LABEL[domain.id])]
  if (space.channel !== undefined) parts.push(t(CHANNEL_LABEL[space.channel]))
  if (space.stage !== undefined) parts.push(t(space.stage as StudioKey))
  if (space.page !== undefined) parts.push(t(PAGE_LABEL[space.page]))
  return parts
}

function statusCounts(works: readonly Work[]): Record<WorkStatus, number> {
  const counts: Record<WorkStatus, number> = { 创作中: 0, 待确认: 0, 已交付: 0, 待复核: 0 }
  for (const work of works) counts[work.status] += 1
  return counts
}

function Catalog({
  t, space, openDomains, openChannels, domainsInOrder, onDomain, onToggleDomain, onChannel, onToggleChannel, onStage, onPage,
}: {
  t: Translate
  space: Space
  openDomains: readonly DomainId[]
  openChannels: readonly ChannelId[]
  domainsInOrder: readonly Domain[]
  onDomain: (next: Domain | undefined, id: DomainId) => void
  onToggleDomain: (id: DomainId) => void
  onChannel: (channel: ChannelId) => void
  onToggleChannel: (channel: ChannelId) => void
  onStage: (domain: DomainId, stage: string) => void
  onPage: (page: PageId) => void
}): ReactNode {
  return (
    <nav className="matrix-studio-catalog" aria-label={t('catalog')} data-catalog="tree">
      <span className="matrix-studio-brand">
        <span className="matrix-studio-logo" aria-hidden="true"><StudioIcon size={15} /></span>
        {t('panel')}
      </span>
      <ul className="matrix-studio-tree" role="tree" aria-label={t('catalog')}>
        {domainsInOrder.map(item => {
          const open = openDomains.includes(item.id)
          const current = space.domain === item.id && space.channel === undefined && space.stage === undefined
          const hasChildren = item.channels.length > 0 || item.stages.length > 0
          return (
            <li key={item.id} role="treeitem" aria-expanded={hasChildren ? open : undefined} data-node={item.id} data-enabled={item.enabled ? 'true' : 'false'}>
              <div className="matrix-studio-row" data-level="1">
                {hasChildren ? (
                  <Caret
                    open={open}
                    label={`${open ? t('collapse') : t('expand')}${t(DOMAIN_LABEL[item.id])}`}
                    onToggle={() => { onToggleDomain(item.id) }}
                    dataToggle={item.id}
                  />
                ) : <span className="matrix-studio-caret-space" aria-hidden="true" />}
                <button
                  type="button"
                  className="matrix-studio-node"
                  data-level="1"
                  data-domain-node={item.id}
                  data-enabled={item.enabled ? 'true' : 'false'}
                  aria-current={current ? 'true' : undefined}
                  onClick={() => { onDomain(item, item.id) }}
                >
                  <Glyph name={DOMAIN_GLYPH[item.id]} />
                  {t(DOMAIN_LABEL[item.id])}
                </button>
              </div>
              {open ? (
                <ul role="group">
                  {item.enabled
                    ? item.channels.map(id => {
                      const channelOpen = openChannels.includes(id)
                      const active = space.channel === id && space.page !== undefined
                      return (
                        <li key={id} role="treeitem" aria-expanded={channelOpen} data-node={id}>
                          <div className="matrix-studio-row" data-level="2">
                            <Caret
                              open={channelOpen}
                              label={`${channelOpen ? t('collapse') : t('expand')}${t(CHANNEL_LABEL[id])}`}
                              onToggle={() => { onToggleChannel(id) }}
                              dataToggle={id}
                            />
                            <button
                              type="button"
                              className="matrix-studio-node"
                              data-level="2"
                              data-channel={id}
                              aria-current={active ? 'true' : undefined}
                              onClick={() => { onChannel(id) }}
                            >
                              <Glyph name={CHANNEL_GLYPH[id]} />
                              {t(CHANNEL_LABEL[id])}
                            </button>
                          </div>
                          {channelOpen ? (
                            <ul role="group">
                              {PAGES.map(next => (
                                <li key={next} role="treeitem" data-node={next}>
                                  <div className="matrix-studio-row" data-level="3">
                                    <span className="matrix-studio-caret-space" aria-hidden="true" />
                                    <button
                                      type="button"
                                      className="matrix-studio-node matrix-studio-leaf"
                                      data-level="3"
                                      data-page-tab={next}
                                      aria-current={space.page === next ? 'true' : undefined}
                                      onClick={() => { onPage(next) }}
                                    >
                                      <Glyph name={PAGE_GLYPH[next]} />
                                      {t(PAGE_LABEL[next])}
                                    </button>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </li>
                      )
                    })
                    : item.stages.map(stage => (
                      <li key={stage} role="treeitem" data-node={stage}>
                        <div className="matrix-studio-row" data-level="2">
                          <span className="matrix-studio-caret-space" aria-hidden="true" />
                          <button
                            type="button"
                            className="matrix-studio-node matrix-studio-leaf"
                            data-level="2"
                            data-stage={stage}
                            data-enabled="false"
                            aria-current={space.domain === item.id && space.stage === stage ? 'true' : undefined}
                            onClick={() => { onStage(item.id, stage) }}
                          >
                            {t(stage as StudioKey)}
                          </button>
                        </div>
                      </li>
                    ))}
                </ul>
              ) : null}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** The disclosure triangle. It toggles its own node only and never moves the workspace. */
function Caret({
  open, label, onToggle, dataToggle,
}: {
  open: boolean
  label: string
  onToggle: () => void
  dataToggle: string
}): ReactNode {
  return (
    <button
      type="button"
      className="matrix-studio-caret"
      data-open={open ? 'true' : 'false'}
      data-toggle={dataToggle}
      aria-expanded={open}
      aria-label={label}
      onClick={onToggle}
    />
  )
}

function WorkspaceHeader({
  t, path, selected, page, canvas, enabled, onBack, onCreate,
}: {
  t: Translate
  path: string[]
  selected: Work | undefined
  page: PageId | undefined
  canvas: boolean
  enabled: boolean
  onBack: () => void
  onCreate: () => void
}): ReactNode {
  const title = selected === undefined
    ? t('noSelectionShort')
    : selected.title.length > 0 ? selected.title : t('untitled')
  return (
    <header className="matrix-studio-head" data-head="workspace">
      {canvas ? (
        <button type="button" className="matrix-studio-back" data-action="back-to-works" onClick={onBack}>
          ← {t('backToWorks')}
        </button>
      ) : null}
      <p className="matrix-studio-path" data-path={path.join(' / ')}>
        {path.map((part, index) => (
          <span key={`${part}-${index}`}>
            {index > 0 ? <span className="matrix-studio-slash" aria-hidden="true"> / </span> : null}
            {part}
          </span>
        ))}
      </p>
      {page === 'discover' ? (
        <span className="matrix-studio-current" data-current-work={selected?.id ?? ''}>
          {t('currentWork')}{title}
        </span>
      ) : null}
      {enabled && page === 'create' && !canvas ? (
        <button type="button" className="matrix-studio-primary matrix-studio-head-new" data-action="new-work" onClick={onCreate}>
          <Glyph name="plus" />
          {t('newWork')}
        </button>
      ) : null}
    </header>
  )
}

interface WorkControls {
  editingId: string | undefined
  draftTitle: string
  confirmId: string | undefined
  onDraftTitle: (value: string) => void
  onEdit: (work: Work) => void
  onSaveTitle: () => void
  onCancelEdit: () => void
  onAskDelete: (work: Work) => void
  onConfirmDelete: (id: string) => void
  onCancelDelete: () => void
}

interface EnabledProps {
  t: Translate
  api: StudioApi
  channel: ChannelId | undefined
  page: PageId | undefined
  canvas: boolean
  listed: Work[]
  counts: Record<WorkStatus, number>
  statusFilter: WorkStatus | undefined
  selected: Work | undefined
  selectedId: string | undefined
  loading: boolean
  errors: { id: string; message: string }[]
  notice: string | undefined
  onPage: (page: PageId) => void
  onOpen: (id: string) => void
  onStatus: (status: WorkStatus) => void
  onKeep: (evidence: Evidence) => Promise<void>
  onAccept: (workId: string, patch: Patch) => Promise<AcceptOutcome>
  onReplace: (work: Work) => void
  onAdopt: (work: Work) => void
  controls: WorkControls
}

/**
 * The workspace. Creation shows the channel work board until a work is opened,
 * then its canvas. Discover and config use the whole column and show no board.
 */
function EnabledDomain(props: EnabledProps): ReactNode {
  const { t, channel, page, canvas, selected, loading, errors, notice } = props
  if (channel === undefined || page === undefined) return null
  if (page === 'create' && !canvas) {
    return (
      <WorkBoard
        t={t}
        works={props.listed}
        counts={props.counts}
        statusFilter={props.statusFilter}
        selectedId={props.selectedId}
        loading={loading}
        errors={errors}
        notice={notice}
        onOpen={props.onOpen}
        onStatus={props.onStatus}
        controls={props.controls}
      />
    )
  }
  return (
    <PageBody
      t={t}
      api={props.api}
      channel={channel}
      page={page}
      selected={selected}
      controls={props.controls}
      onKeep={props.onKeep}
      onAccept={props.onAccept}
      onPage={props.onPage}
      onReplace={props.onReplace}
      onAdopt={props.onAdopt}
    />
  )
}

function WorkBoard({
  t, works, counts, statusFilter, selectedId, loading, errors, notice, onOpen, onStatus, controls,
}: {
  t: Translate
  works: Work[]
  counts: Record<WorkStatus, number>
  statusFilter: WorkStatus | undefined
  selectedId: string | undefined
  loading: boolean
  errors: { id: string; message: string }[]
  notice: string | undefined
  onOpen: (id: string) => void
  onStatus: (status: WorkStatus) => void
  controls: WorkControls
}): ReactNode {
  return (
    <section className="matrix-studio-page matrix-studio-board" data-page="create" data-board="works">
      <div className="matrix-studio-counts-cards" role="group" aria-label={t('statusFilter')}>
        {STATUS_ORDER.map(status => (
          <button
            key={status}
            type="button"
            className="matrix-studio-card"
            data-status-card={status}
            aria-pressed={statusFilter === status}
            onClick={() => { onStatus(status) }}
          >
            <span className="matrix-studio-count">{counts[status]}</span>
            <span className="matrix-studio-dot" aria-hidden="true" data-status={status} />
            <span>{t(STATUS_LABEL[status])}</span>
          </button>
        ))}
      </div>
      {notice !== undefined ? <Alert>{notice}</Alert> : null}
      {errors.map(error => (
        <Alert key={error.id}>{t('corruptWork', { id: error.id })}</Alert>
      ))}
      {loading ? <p className="matrix-studio-muted">{t('loading')}</p> : null}
      {loading ? (
        <div className="matrix-studio-skeletons" aria-hidden="true">
          <span /><span /><span />
        </div>
      ) : null}
      {!loading && works.length === 0 ? (
        <div className="matrix-studio-empty">
          <span className="matrix-studio-empty-mark" aria-hidden="true"><Glyph name="file" size={20} /></span>
          <p className="matrix-studio-muted" data-empty="works">
            {statusFilter === undefined ? t('emptyWorks') : t('emptyStatus')}
          </p>
          <p className="matrix-studio-hint">{statusFilter === undefined ? t('emptyWorksHint') : t('emptyStatusHint')}</p>
        </div>
      ) : null}
      {works.length > 0 ? (
        <table className="matrix-studio-table">
          <thead>
            <tr>
              <th scope="col">{t('workTitle')}</th>
              <th scope="col">{t('workStatus')}</th>
            </tr>
          </thead>
          <tbody>
            {works.map(work => (
              <WorkRow
                key={work.id}
                t={t}
                work={work}
                selected={work.id === selectedId}
                controls={controls}
                onOpen={() => { onOpen(work.id) }}
              />
            ))}
          </tbody>
        </table>
      ) : null}
    </section>
  )
}

function PageBody({
  t, api, channel, page, selected, controls, onKeep, onAccept, onPage, onReplace, onAdopt,
}: {
  t: Translate
  api: StudioApi
  channel: ChannelId
  page: PageId
  selected: Work | undefined
  controls: WorkControls
  onKeep: (evidence: Evidence) => Promise<void>
  onAccept: (workId: string, patch: Patch) => Promise<AcceptOutcome>
  onPage: (page: PageId) => void
  onReplace: (work: Work) => void
  onAdopt: (work: Work) => void
}): ReactNode {
  const [account, setAccount] = useState<AdapterOutcome | undefined>(undefined)
  const [publishNotice, setPublishNotice] = useState<string | undefined>(undefined)
  const [publishFailure, setPublishFailure] = useState<AdapterFailure | undefined>(undefined)
  useEffect(() => {
    if (page === 'config') return undefined
    let cancel = false
    setAccount(undefined)
    void api.callAdapter(channel, 'loginStatus').then(result => {
      if (!cancel) setAccount(result)
    })
    return () => { cancel = true }
  }, [api, channel, page])

  function rememberLogin(result: AdapterOutcome): void {
    setAccount(result)
    if (result.loggedIn === true) setPublishFailure(undefined)
  }

  if (page === 'config') {
    return <ConfigPage t={t} api={api} channel={channel} onLogin={rememberLogin} />
  }
  if (page === 'discover') {
    return (
      <DiscoverPage
        t={t}
        api={api}
        channel={channel}
        selected={selected}
        login={account}
        onKeep={onKeep}
        onAdopt={onAdopt}
        onOpenConfig={() => { onPage('config') }}
      />
    )
  }
  return (
    <CreatePage
      t={t}
      api={api}
      channel={channel}
      selected={selected}
      controls={controls}
      login={account}
      publishNotice={publishNotice}
      publishFailure={publishFailure}
      onAccept={onAccept}
      onOpenConfig={() => { onPage('config') }}
      onDeliver={async (phase) => {
        if (selected === undefined || channel !== 'xhs') return
        setPublishNotice(undefined)
        const outcome = await api.callAdapter('xhs', 'deliver', JSON.stringify({ workId: selected.id, phase }))
        if (outcome.work !== undefined) onReplace(outcome.work)
        if (outcome.nickname !== undefined) {
          setAccount(current => ({ ...current, status: 'logged-in', loggedIn: true, nickname: outcome.nickname }))
        }
        if (outcome.failure === 'captcha' || outcome.failure === 'logged-out' || outcome.failure === 'not-installed') {
          setPublishFailure(outcome.failure)
          return
        }
        setPublishFailure(undefined)
        if (outcome.publish === 'submitted_unconfirmed') setPublishNotice(t('reviewStopped'))
      }}
      onWriteDraft={async (cover) => {
        if (selected === undefined || channel !== 'wx') return
        setPublishNotice(undefined)
        const outcome = await api.callAdapter('wx', 'deliver', JSON.stringify({ workId: selected.id, cover }))
        if (outcome.work !== undefined) onReplace(outcome.work)
        if (outcome.work?.status === '已交付') return
        setPublishNotice(probeCopy(t, outcome))
      }}
    />
  )
}

function WorkRow({
  t, work, selected, controls, onOpen,
}: {
  t: Translate
  work: Work
  selected: boolean
  controls: WorkControls
  onOpen: () => void
}): ReactNode {
  const editing = controls.editingId === work.id
  const title = work.title.length > 0 ? work.title : t('untitled')
  if (editing) {
    return (
      <tr className="matrix-studio-rename-row" data-editing={work.id}>
        <td colSpan={2}>
          <form
            className="matrix-studio-rename"
            onSubmit={event => {
              event.preventDefault()
              controls.onSaveTitle()
            }}
          >
            <input
              aria-label={t('workTitle')}
              placeholder={t('untitled')}
              maxLength={WORK_TITLE_MAX}
              value={controls.draftTitle}
              autoFocus
              onChange={event => { controls.onDraftTitle(event.target.value) }}
              onKeyDown={event => {
                if (event.key === 'Escape') {
                  event.preventDefault()
                  controls.onCancelEdit()
                }
              }}
            />
            <span className="matrix-studio-rename-actions">
              <button type="submit" className="matrix-studio-primary" data-action="save-title">{t('saveEdit')}</button>
              <button type="button" data-action="cancel-edit" onClick={controls.onCancelEdit}>{t('cancelEdit')}</button>
            </span>
          </form>
        </td>
      </tr>
    )
  }
  return (
    <tr className="matrix-studio-work-row" data-current={selected ? 'true' : 'false'}>
      <td>
        <span className="matrix-studio-work-title">
          <span className="matrix-studio-dot" aria-hidden="true" data-status={work.status} />
          <button
            type="button"
            className="matrix-studio-work"
            data-work-id={work.id}
            data-status={work.status}
            aria-current={selected ? 'true' : undefined}
            onClick={onOpen}
          >
            {title}
          </button>
        </span>
        <WorkActions t={t} work={work} controls={controls} />
      </td>
      <td>
        <span className="matrix-studio-status" data-status={work.status}>{t(STATUS_LABEL[work.status])}</span>
      </td>
    </tr>
  )
}

function WorkActions({ t, work, controls }: { t: Translate; work: Work; controls: WorkControls }): ReactNode {
  if (controls.confirmId === work.id) {
    return (
      <div className="matrix-studio-work-actions">
        <button type="button" className="matrix-studio-danger" data-action="confirm-delete" onClick={() => { controls.onConfirmDelete(work.id) }}>
          {t('confirmDelete')}
        </button>
        <button type="button" data-action="cancel-delete" onClick={controls.onCancelDelete}>{t('cancelEdit')}</button>
      </div>
    )
  }
  return (
    <div className="matrix-studio-work-actions">
      <button type="button" data-action="edit" onClick={() => { controls.onEdit(work) }}>{t('editWork')}</button>
      <button type="button" className="matrix-studio-danger" data-action="delete" onClick={() => { controls.onAskDelete(work) }}>{t('deleteWork')}</button>
    </div>
  )
}

function ConfigPage({
  t, api, channel, onLogin,
}: {
  t: Translate
  api: StudioApi
  channel: ChannelId
  onLogin: (result: AdapterOutcome) => void
}): ReactNode {
  const [install, setInstall] = useState<AdapterOutcome | undefined>(undefined)
  const [login, setLogin] = useState<AdapterOutcome | undefined>(undefined)
  const [qr, setQr] = useState<string | undefined>(undefined)
  const [timedOut, setTimedOut] = useState(false)
  const [notice, setNotice] = useState<string | undefined>(undefined)
  const [busy, setBusy] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const poll = useRef<ReturnType<typeof setInterval> | undefined>(undefined)
  const loginOpen = useRef(false)
  const onLoginRef = useRef(onLogin)
  onLoginRef.current = onLogin

  function stopPoll(): void {
    if (poll.current !== undefined) clearInterval(poll.current)
    poll.current = undefined
  }

  useEffect(() => () => {
    stopPoll()
    if (!loginOpen.current) return
    loginOpen.current = false
    void api.callAdapter(channel, 'startLogin', 'cancel')
  }, [api, channel])

  useEffect(() => {
    if (channel === 'wx') return undefined
    let cancel = false
    setQr(undefined)
    setTimedOut(false)
    setNotice(undefined)
    setWaiting(false)
    stopPoll()
    void api.callAdapter(channel, 'installStatus').then(result => { if (!cancel) setInstall(result) })
    void api.callAdapter(channel, 'loginStatus').then(result => {
      if (cancel) return
      setLogin(result)
      onLoginRef.current(result)
    })
    return () => { cancel = true }
  }, [api, channel])

  if (channel === 'wx') {
    return <WxConfigPage t={t} api={api} onLogin={onLogin} />
  }

  const connected = channel === 'xhs' && install !== undefined && login !== undefined
    && install.status !== 'unavailable' && login.status !== 'unavailable'
  if (!connected) {
    return (
      <section className="matrix-studio-page" data-page="config">
        <p className="matrix-studio-lead">{t('configLead')}</p>
        <div className="matrix-studio-stats">
          <StatusCard t={t} glyph="plug" label={t('install')} outcome={install} />
          <StatusCard t={t} glyph="user" label={t('login')} outcome={login} />
        </div>
      </section>
    )
  }

  const installed = install?.installed === true
  const loggedIn = login?.loggedIn === true

  async function installCli(): Promise<void> {
    if (busy) return
    setBusy(true)
    setNotice(undefined)
    try {
      const result = await api.callAdapter(channel, 'install')
      setInstall(result)
      if (result.failure === 'not-installed') {
        setNotice(t('installNeedsRuntime', { runtime: result.runtime ?? 'xiaohongshu-skill' }))
      }
    } finally {
      setBusy(false)
    }
  }

  async function beginLogin(): Promise<void> {
    if (busy) return
    setBusy(true)
    setTimedOut(false)
    setNotice(undefined)
    stopPoll()
    try {
      const started = await api.callAdapter(channel, 'startLogin')
      if (started.qrImage !== undefined) {
        setQr(started.qrImage)
        loginOpen.current = true
      }
      if (started.loggedIn === true) {
        loginOpen.current = false
        setLogin(started)
        onLogin(started)
        setQr(undefined)
        return
      }
      if (started.status === 'timeout' || started.failure !== undefined) {
        setTimedOut(started.status === 'timeout')
        if (started.failure === 'not-installed') setNotice(t('installNeedsRuntime', { runtime: started.runtime ?? 'xiaohongshu-skill' }))
        if (started.failure === 'captcha') setNotice(t('failureCaptcha'))
        return
      }
      const startedAt = Date.now()
      setWaiting(true)
      poll.current = setInterval(() => {
        void (async () => {
          if (Date.now() - startedAt >= 120_000) {
            stopPoll()
            setWaiting(false)
            loginOpen.current = false
            setQr(undefined)
            setTimedOut(true)
            await api.callAdapter(channel, 'startLogin', 'cancel')
            return
          }
          const next = await api.callAdapter(channel, 'loginStatus')
          if (next.loggedIn === true) {
            stopPoll()
            setWaiting(false)
            loginOpen.current = false
            setQr(undefined)
            setTimedOut(false)
            setLogin(next)
            onLogin(next)
          } else if (next.failure === 'captcha') {
            stopPoll()
            setWaiting(false)
            loginOpen.current = false
            setQr(undefined)
            setNotice(t('failureCaptcha'))
            setLogin(next)
            onLogin(next)
          }
        })()
      }, 2_000)
    } finally {
      setBusy(false)
    }
  }

  async function logout(): Promise<void> {
    stopPoll()
    setWaiting(false)
    loginOpen.current = false
    setQr(undefined)
    const result = await api.callAdapter(channel, 'logout')
    setLogin(result)
    onLogin(result)
  }

  return (
    <section className="matrix-studio-page" data-page="config" data-installed={installed ? 'true' : 'false'} data-logged-in={loggedIn ? 'true' : 'false'}>
      <p className="matrix-studio-lead">{t('configLead')}</p>
      <div className="matrix-studio-stats">
        <article className="matrix-studio-stat" data-state={installed ? 'installed' : 'missing'}>
          <header>
            <span className="matrix-studio-stat-icon" aria-hidden="true"><Glyph name="plug" /></span>
            <span>{t('install')}</span>
          </header>
          <p>{installed ? t('installed') : t('notInstalled')}</p>
        </article>
        <article className="matrix-studio-stat" data-state={loggedIn ? 'logged-in' : 'logged-out'}>
          <header>
            <span className="matrix-studio-stat-icon" aria-hidden="true"><Glyph name="user" /></span>
            <span>{t('login')}</span>
          </header>
          <p>{loggedIn ? t('loggedIn') : t('loggedOut')}</p>
          {loggedIn && login?.nickname !== undefined ? <p data-nickname={login.nickname}>{t('nickname')} {login.nickname}</p> : null}
        </article>
      </div>
      <div className="matrix-studio-actions">
        {installed ? null : (
          <button type="button" className="matrix-studio-primary" data-action="install" disabled={busy} onClick={() => { void installCli() }}>
            {t('installAction')}
          </button>
        )}
        {installed && !loggedIn ? (
          <button type="button" className="matrix-studio-primary" data-action="login" disabled={busy || waiting} onClick={() => { void beginLogin() }}>
            {timedOut ? t('loginAgain') : t('loginAction')}
          </button>
        ) : null}
        {loggedIn ? (
          <button type="button" data-action="logout" onClick={() => { void logout() }}>{t('logoutAction')}</button>
        ) : null}
      </div>
      {qr !== undefined ? <img className="matrix-studio-qr" data-qr="shown" alt={t('qrAlt')} src={qr} /> : null}
      {timedOut ? <p className="matrix-studio-hint" data-login="timeout">{t('loginTimeout')}</p> : null}
      {notice !== undefined ? <Alert>{notice}</Alert> : null}
    </section>
  )
}

function WxConfigPage({
  t, api, onLogin,
}: {
  t: Translate
  api: StudioApi
  onLogin: (result: AdapterOutcome) => void
}): ReactNode {
  const [appId, setAppId] = useState('')
  const [appSecret, setAppSecret] = useState('')
  const [saved, setSaved] = useState<AdapterOutcome | undefined>(undefined)
  const [busy, setBusy] = useState(false)
  const onLoginRef = useRef(onLogin)
  onLoginRef.current = onLogin
  useEffect(() => {
    let cancel = false
    void api.callAdapter('wx', 'loginStatus').then(result => {
      if (cancel) return
      setSaved(result)
      onLoginRef.current(result)
    })
    return () => { cancel = true }
  }, [api])
  async function save(event: FormEvent): Promise<void> {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      const result = await api.callAdapter('wx', 'startLogin', JSON.stringify({ appId, appSecret }))
      setSaved(result)
      onLogin(result)
      setAppId('')
      setAppSecret('')
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="matrix-studio-page" data-page="config" data-probe={saved?.reason ?? 'pending'} data-logged-in={saved?.loggedIn === true ? 'true' : 'false'}>
      <p className="matrix-studio-lead">{t('configLead')}</p>
      <form className="matrix-studio-fields" onSubmit={event => { void save(event) }}>
        <label>
          <span>{t('appId')}</span>
          <input aria-label={t('appId')} autoComplete="off" value={appId} onChange={event => { setAppId(event.target.value) }} />
        </label>
        <label>
          <span>{t('appSecret')}</span>
          <input aria-label={t('appSecret')} type="password" autoComplete="off" value={appSecret} onChange={event => { setAppSecret(event.target.value) }} />
        </label>
        <button type="submit" className="matrix-studio-primary" data-action="save-credentials" disabled={busy}>{t('saveCredentials')}</button>
      </form>
      {saved?.appIdMask !== undefined ? <p data-app-id-mask={saved.appIdMask}>{t('appIdMasked', { mask: saved.appIdMask })}</p> : null}
      {saved?.secretMask !== undefined ? <p data-secret-mask={saved.secretMask}>{t('secretMasked', { mask: saved.secretMask })}</p> : null}
      {saved !== undefined ? <p data-probe={saved.reason ?? 'unconfigured'}>{probeCopy(t, saved)}</p> : null}
    </section>
  )
}

function probeCopy(t: Translate, outcome: AdapterOutcome): string {
  switch (outcome.reason) {
    case 'ok': return t('probeOk')
    case 'credentials': return t('probeCredentials')
    case 'permission': return t('probePermission')
    case 'whitelist': return t('probeWhitelist')
    case 'platform': return t('probePlatform', { detail: outcome.detail ?? '' })
    case 'network': return t('probeNetwork')
    case 'cover': return t('needCover')
    case 'pending': return t('deliverNeedsClean')
    case 'empty': return t('draftEmpty')
    case 'unconfigured': return t('probeUnconfigured')
    default: return outcome.status === 'ready' ? t('probeOk') : t('draftFailed')
  }
}

function StatusCard({
  t, glyph, label, outcome,
}: {
  t: Translate
  glyph: GlyphName
  label: string
  outcome: AdapterOutcome | undefined
}): ReactNode {
  const state = outcome?.status ?? 'pending'
  const detail = outcome === undefined
    ? t('loading')
    : outcome.status === 'unavailable'
      ? t('unavailable')
      : outcome.reason ?? ''
  return (
    <article className="matrix-studio-stat" data-state={state}>
      <header>
        <span className="matrix-studio-stat-icon" aria-hidden="true"><Glyph name={glyph} /></span>
        <span>{label}</span>
        {outcome?.status === 'unavailable' ? (
          <span className="matrix-studio-badge">{t('unavailableShort')}</span>
        ) : null}
      </header>
      <p>{detail}</p>
    </article>
  )
}

function DiscoverPage({
  t, api, channel, selected, login, onKeep, onAdopt, onOpenConfig,
}: {
  t: Translate
  api: StudioApi
  channel: ChannelId
  selected: Work | undefined
  login: AdapterOutcome | undefined
  onKeep: (evidence: Evidence) => Promise<void>
  onAdopt: (work: Work) => void
  onOpenConfig: () => void
}): ReactNode {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<AdapterOutcome | undefined>(undefined)
  const [pending, setPending] = useState<Evidence | undefined>(undefined)
  const [notes, setNotes] = useState<AdapterNote[]>([])
  const [keptId, setKeptId] = useState<string | undefined>(undefined)
  const [keepNotice, setKeepNotice] = useState<string | undefined>(undefined)
  const signedOut = channel === 'xhs' && login?.loggedIn === false
  useEffect(() => {
    setResult(undefined)
    setPending(undefined)
    setNotes([])
    setKeptId(undefined)
    setKeepNotice(undefined)
  }, [channel])
  async function onSubmit(event: FormEvent): Promise<void> {
    event.preventDefault()
    if (signedOut) return
    setKeptId(undefined)
    setKeepNotice(undefined)
    const outcome = await api.callAdapter(channel, 'search', query)
    setResult(outcome)
    if (outcome.status === 'unavailable') {
      setNotes([])
      const excerpt = query.trim()
      setPending(excerpt.length === 0 ? undefined : {
        id: createWorkId(),
        source: channel,
        capturedAt: new Date().toISOString(),
        excerpt,
      })
      return
    }
    setPending(undefined)
    setNotes(channel === 'wx' ? (outcome.notes ?? []) : sortByEngagement(outcome.notes ?? []))
  }
  async function keep(evidence: Evidence, mark: string): Promise<void> {
    if (selected === undefined) {
      setKeepNotice(t('keepNeedsWork'))
      return
    }
    setKeepNotice(undefined)
    try {
      await onKeep(evidence)
      setKeptId(mark)
    } catch {
      setKeepNotice(t('keepFailed'))
    }
  }
  async function createFrom(note: AdapterNote): Promise<void> {
    const work = await api.createWork(channel)
    const capturedAt = new Date().toISOString()
    const evidence = channel === 'wx'
      ? evidenceFromArticle(note, createWorkId(), capturedAt)
      : evidenceFromNote(note, createWorkId(), capturedAt)
    const saved = await api.addEvidence(work.id, evidence)
    onAdopt(saved)
  }
  const failure = result?.failure === 'captcha' || result?.failure === 'logged-out' ? result.failure : undefined
  return (
    <section className="matrix-studio-page" data-page="discover">
      <p className="matrix-studio-lead">{channel === 'wx' ? t('discoverLeadWx') : channel === 'xhs' && login?.status !== 'unavailable' && login !== undefined ? t('discoverLeadXhs') : t('discoverLead')}</p>
      <form className="matrix-studio-search" onSubmit={event => { void onSubmit(event) }}>
        <Glyph name="search" />
        <input
          aria-label={t('searchQuery')}
          placeholder={t('searchQuery')}
          value={query}
          onChange={event => { setQuery(event.target.value) }}
        />
        <button type="submit" className="matrix-studio-primary" disabled={signedOut}>{t('search')}</button>
      </form>
      {signedOut ? (
        <div data-search="closed">
          <Alert>{t('failureLoggedOut')}</Alert>
          <button type="button" data-action="open-config" onClick={onOpenConfig}>{t('openConfig')}</button>
        </div>
      ) : null}
      {failure !== undefined ? (
        <div data-search="closed" data-failure={failure}>
          <Alert>{failure === 'captcha' ? t('failureCaptcha') : t('failureLoggedOut')}</Alert>
          <button type="button" data-action="open-config" onClick={onOpenConfig}>{t('openConfig')}</button>
        </div>
      ) : null}
      {pending !== undefined ? (
        <article className="matrix-studio-result" data-search-result={pending.excerpt}>
          <div className="matrix-studio-result-head">
            <Glyph name="search" size={14} />
            <strong>{pending.excerpt}</strong>
          </div>
          {result?.status === 'unavailable' ? (
            <>
              <p data-adapter="unavailable">{t('unavailable')}</p>
              <p className="matrix-studio-hint">{t('searchKeptLead')}</p>
            </>
          ) : null}
          {keptId === pending.id ? (
            <p className="matrix-studio-kept"><Glyph name="check" size={14} />{t('keptEvidence')}</p>
          ) : (
            <button type="button" className="matrix-studio-primary" onClick={() => { void keep(pending, pending.id) }}>
              <Glyph name="pin" size={14} />
              {t('keepEvidence')}
            </button>
          )}
          {keepNotice !== undefined ? <Alert>{keepNotice}</Alert> : null}
        </article>
      ) : null}
      {notes.length > 0 ? (
        <div className="matrix-studio-notes">
          {notes.map(note => (
            <article key={note.id} className="matrix-studio-note-card" data-note-id={note.id}>
              <strong>{note.title}</strong>
              {note.excerpt !== note.title ? <p>{note.excerpt}</p> : null}
              {note.publishedAt !== undefined ? <p data-published={note.publishedAt}>{note.publishedAt}</p> : null}
              <p className="matrix-studio-counts">
                {note.likes !== undefined ? <span>{t('likes')} {note.likes}</span> : null}
                {note.collects !== undefined ? <span>{t('collects')} {note.collects}</span> : null}
                {note.comments !== undefined ? <span>{t('comments')} {note.comments}</span> : null}
              </p>
              {keptId === note.id ? (
                <p className="matrix-studio-kept"><Glyph name="check" size={14} />{t('keptEvidence')}</p>
              ) : (
                <div className="matrix-studio-actions">
                  <button type="button" className="matrix-studio-primary" data-action="keep-note" onClick={() => {
                  const capturedAt = new Date().toISOString()
                  const evidence = channel === 'wx'
                    ? evidenceFromArticle(note, createWorkId(), capturedAt)
                    : evidenceFromNote(note, createWorkId(), capturedAt)
                  void keep(evidence, note.id)
                }}>
                    {t('keepEvidence')}
                  </button>
                  <button type="button" data-action="create-note" onClick={() => { void createFrom(note) }}>{t('createFromNote')}</button>
                </div>
              )}
            </article>
          ))}
          {keepNotice !== undefined ? <Alert>{keepNotice}</Alert> : null}
        </div>
      ) : null}
      {result?.status === 'ok' && notes.length === 0 ? <p className="matrix-studio-hint">{channel === 'wx' ? t('searchEmptyWx') : t('searchEmpty')}</p> : null}
    </section>
  )
}

function CreatePage({
  t, api, channel, selected, controls, login, publishNotice, publishFailure, onAccept, onOpenConfig, onDeliver, onWriteDraft,
}: {
  t: Translate
  api: StudioApi
  channel: ChannelId
  selected: Work | undefined
  controls: WorkControls
  login: AdapterOutcome | undefined
  publishNotice: string | undefined
  publishFailure: AdapterFailure | undefined
  onAccept: (workId: string, patch: Patch) => Promise<AcceptOutcome>
  onOpenConfig: () => void
  onDeliver: (phase: 'fill' | 'submit') => Promise<void>
  onWriteDraft: (cover: CoverUpload) => Promise<void>
}): ReactNode {
  const editing = selected !== undefined && controls.editingId === selected.id
  const draft = controls.draftTitle.trim()
  const title = selected === undefined
    ? ''
    : editing
      ? (draft.length > 0 ? draft : t('untitled'))
      : (selected.title.length > 0 ? selected.title : t('untitled'))
  if (selected === undefined) {
    return (
      <section className="matrix-studio-page" data-page="create">
        <div className="matrix-studio-empty">
          <span className="matrix-studio-empty-mark" aria-hidden="true"><Glyph name="create" size={20} /></span>
          <p className="matrix-studio-muted">{t('noSelection')}</p>
          <p className="matrix-studio-hint">{t('createLead')}</p>
        </div>
      </section>
    )
  }
  const work = selected
  const wxDraft = channel === 'wx' && work.channel === 'wx' && login !== undefined && login.status !== 'unavailable'
    ? {
        available: login.loggedIn === true,
        ...(publishNotice !== undefined ? { notice: publishNotice } : {}),
        onOpenConfig,
        onWrite: (cover: CoverUpload) => { void onWriteDraft(cover) },
      }
    : undefined
  const publish: PublishControls | undefined = work.channel === 'xhs' && login !== undefined && login.status !== 'unavailable'
    ? {
        ...(login.nickname !== undefined ? { account: login.nickname } : {}),
        ...(publishNotice !== undefined ? { notice: publishNotice } : {}),
        ...(publishFailure === 'captcha' || publishFailure === 'logged-out' || publishFailure === 'not-installed'
          ? { blocked: publishFailure }
          : login.loggedIn === false
            ? { blocked: 'logged-out' as const }
            : {}),
        onFill: () => { void onDeliver('fill') },
        onSubmit: () => { void onDeliver('submit') },
        onOpenConfig,
      }
    : undefined
  return (
    <section className="matrix-studio-page" data-page="create">
      <div className="matrix-studio-meta">
        <span className="matrix-studio-chip" data-channel={work.channel}>
          <Glyph name={CHANNEL_GLYPH[work.channel]} size={13} />
          {t(CHANNEL_LABEL[work.channel])}
        </span>
        <span className="matrix-studio-status" data-status={work.status}>
          {t(STATUS_LABEL[work.status])}
        </span>
      </div>
      {editing ? (
        <form
          className="matrix-studio-rename"
          data-editing={work.id}
          onSubmit={event => {
            event.preventDefault()
            controls.onSaveTitle()
          }}
        >
          <input
            aria-label={t('workTitle')}
            placeholder={t('untitled')}
            maxLength={WORK_TITLE_MAX}
            value={controls.draftTitle}
            autoFocus
            onChange={event => { controls.onDraftTitle(event.target.value) }}
            onKeyDown={event => {
              if (event.key === 'Escape') {
                event.preventDefault()
                controls.onCancelEdit()
              }
            }}
          />
          <span className="matrix-studio-rename-actions">
            <button type="submit" className="matrix-studio-primary" data-action="save-title">{t('saveEdit')}</button>
            <button type="button" data-action="cancel-edit" onClick={controls.onCancelEdit}>{t('cancelEdit')}</button>
          </span>
        </form>
      ) : null}
      <CreationCanvas
        t={t}
        work={work}
        title={title}
        actions={<WorkActions t={t} work={work} controls={controls} />}
        completeTurn={api.completeTurn}
        onAccept={patch => onAccept(work.id, patch)}
        {...(publish !== undefined ? { publish } : {})}
        {...(wxDraft !== undefined ? { wxDraft } : {})}
      />
    </section>
  )
}

function Alert({ children }: { children: ReactNode }): ReactNode {
  return (
    <p role="alert" className="matrix-studio-alert">
      <Glyph name="alert" size={14} />
      <span>{children}</span>
    </p>
  )
}

function useWidth(ref: { readonly current: HTMLDivElement | null }, override: number | undefined): number {
  const [width, setWidth] = useState(override ?? 0)
  useEffect(() => {
    if (override !== undefined) {
      setWidth(override)
      return undefined
    }
    const element = ref.current
    if (element === null) return undefined
    const apply = () => {
      const next = element.getBoundingClientRect().width
      if (next > 0) setWidth(next)
    }
    apply()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(() => { apply() })
    observer.observe(element)
    return () => { observer.disconnect() }
  }, [override, ref])
  return width
}
