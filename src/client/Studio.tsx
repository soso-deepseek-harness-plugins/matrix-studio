/**
 * Centre-column shell. It does not read a chat session: the left-sidebar row
 * opens this panel on its own. Config and discover are page state, not work state.
 */
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { AdapterOutcome } from '../shared/adapter.js'
import { domains, type ChannelId, type DomainId, type PageId } from '../shared/domain.js'
import type { AcceptOutcome } from '../shared/patch.js'
import { createWorkId, WORK_TITLE_MAX, type Evidence, type Patch, type Work, type WorkStatus } from '../shared/work.js'
import type { StudioApi } from './api.js'
import { CreationCanvas } from './canvas.js'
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
  const [domainId, setDomainId] = useState<DomainId>('media')
  const [channel, setChannel] = useState<ChannelId>('xhs')
  const [page, setPage] = useState<PageId>('create')
  const [works, setWorks] = useState<Work[]>([])
  const [errors, setErrors] = useState<{ id: string; message: string }[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined)
  const [notice, setNotice] = useState<string | undefined>(undefined)
  const [editingId, setEditingId] = useState<string | undefined>(undefined)
  const [draftTitle, setDraftTitle] = useState('')
  const [confirmId, setConfirmId] = useState<string | undefined>(undefined)
  const busy = useRef(false)
  const domain = domains.find(item => item.id === domainId)
  const visible = works.filter(work => work.channel === channel)
  const selected = visible.find(work => work.id === selectedId)
  const unboundId = page === 'create' && selected !== undefined && selected.sessionId === undefined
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
    if (!activeDomain.enabled) return
    setNotice(undefined)
    try {
      const work = await api.createWork(channel)
      setWorks(current => [...current, work])
      setSelectedId(work.id)
      setEditingId(undefined)
      setConfirmId(undefined)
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

  function chooseChannel(next: ChannelId): void {
    setChannel(next)
    setEditingId(undefined)
    setConfirmId(undefined)
    setSelectedId(current => {
      const work = works.find(item => item.id === current)
      return work?.channel === next ? current : undefined
    })
  }

  function chooseDomain(next: DomainId): void {
    setDomainId(next)
    setEditingId(undefined)
    setConfirmId(undefined)
  }

  function selectWork(id: string): void {
    if (editingId !== undefined && editingId !== id) setEditingId(undefined)
    if (confirmId !== undefined && confirmId !== id) setConfirmId(undefined)
    setSelectedId(id)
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
  return (
    <div
      ref={rootRef}
      className={rootClass}
      data-studio="shell"
      data-layout={layout}
      data-domain={activeDomain.id}
      data-session="none"
    >
      <div className="matrix-studio-bar">
        <span className="matrix-studio-brand">
          <span className="matrix-studio-logo" aria-hidden="true"><StudioIcon size={15} /></span>
          {t('panel')}
        </span>
        <div className="matrix-studio-domains" role="tablist" aria-label={t('panel')}>
          {domains.map(item => (
            <button
              key={item.id}
              type="button"
              role="tab"
              data-enabled={item.enabled ? 'true' : 'false'}
              aria-selected={item.id === activeDomain.id}
              onClick={() => { chooseDomain(item.id) }}
            >
              <Glyph name={DOMAIN_GLYPH[item.id]} />
              {t(DOMAIN_LABEL[item.id])}
            </button>
          ))}
        </div>
      </div>
      {activeDomain.enabled ? (
        <EnabledDomain
          t={t}
          api={api}
          channel={channel}
          page={page}
          visible={visible}
          selected={selected}
          selectedId={selectedId}
          channels={activeDomain.channels}
          loading={loading}
          errors={errors}
          notice={notice}
          onChannel={chooseChannel}
          onPage={setPage}
          onSelect={selectWork}
          onCreate={() => { void create() }}
          onKeep={keepEvidence}
          onAccept={acceptBlock}
          controls={workControls}
        />
      ) : (
        <section className="matrix-studio-soon" data-domain-state="soon">
          <div className="matrix-studio-soon-hero">
            <span className="matrix-studio-soon-mark" aria-hidden="true">
              <Glyph name={DOMAIN_GLYPH[activeDomain.id]} size={22} />
            </span>
            <p className="matrix-studio-soon-title">{t('comingSoon')}</p>
          </div>
        </section>
      )}
    </div>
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
  channel: ChannelId
  page: PageId
  visible: Work[]
  selected: Work | undefined
  selectedId: string | undefined
  channels: readonly ChannelId[]
  loading: boolean
  errors: { id: string; message: string }[]
  notice: string | undefined
  onChannel: (channel: ChannelId) => void
  onPage: (page: PageId) => void
  onSelect: (id: string) => void
  onCreate: () => void
  onKeep: (evidence: Evidence) => Promise<void>
  onAccept: (workId: string, patch: Patch) => Promise<AcceptOutcome>
  controls: WorkControls
}

function EnabledDomain(props: EnabledProps): ReactNode {
  const { t, channel, page, visible, selected, loading, errors, notice } = props
  return (
    <div className="matrix-studio-split">
      <div className="matrix-studio-list">
        <div className="matrix-studio-sub" role="tablist" aria-label={t('channels')}>
          {props.channels.map(item => (
            <button
              key={item}
              type="button"
              role="tab"
              data-channel={item}
              aria-selected={item === channel}
              onClick={() => { props.onChannel(item) }}
            >
              <Glyph name={CHANNEL_GLYPH[item]} />
              {t(CHANNEL_LABEL[item])}
            </button>
          ))}
        </div>
        <div className="matrix-studio-list-head">
          <span>{t('works')}</span>
          {loading ? null : <span className="matrix-studio-count">{visible.length}</span>}
        </div>
        <div className="matrix-studio-list-body">
          {loading ? <p className="matrix-studio-muted">{t('loading')}</p> : null}
          {loading ? (
            <div className="matrix-studio-skeletons" aria-hidden="true">
              <span /><span /><span />
            </div>
          ) : null}
          {errors.map(error => (
            <Alert key={error.id}>{t('corruptWork', { id: error.id })}</Alert>
          ))}
          {notice !== undefined ? <Alert>{notice}</Alert> : null}
          {!loading && visible.length === 0 ? (
            <div className="matrix-studio-empty">
              <span className="matrix-studio-empty-mark" aria-hidden="true"><Glyph name="file" size={20} /></span>
              <p className="matrix-studio-muted" data-empty="works">{t('emptyWorks')}</p>
              <p className="matrix-studio-hint">{t('emptyWorksHint')}</p>
            </div>
          ) : null}
          {visible.length > 0 ? (
            <div role="list" aria-label={t('works')}>
              {visible.map(work => (
                <WorkRow
                  key={work.id}
                  t={t}
                  work={work}
                  selected={work.id === props.selectedId}
                  controls={props.controls}
                  onSelect={() => { props.onSelect(work.id) }}
                />
              ))}
            </div>
          ) : null}
        </div>
        {loading ? null : (
          <button type="button" className="matrix-studio-primary matrix-studio-new" onClick={props.onCreate}>
            <Glyph name="plus" />
            {t('newWork')}
          </button>
        )}
      </div>
      <div className="matrix-studio-desk">
        <div className="matrix-studio-pages" role="tablist" aria-label={t('pages')}>
          {(['config', 'discover', 'create'] as const).map(item => (
            <button
              key={item}
              type="button"
              role="tab"
              data-page-tab={item}
              aria-selected={item === page}
              onClick={() => { props.onPage(item) }}
            >
              <Glyph name={PAGE_GLYPH[item]} />
              {t(PAGE_LABEL[item])}
            </button>
          ))}
        </div>
        <PageBody
          t={t}
          api={props.api}
          channel={channel}
          page={page}
          selected={selected}
          controls={props.controls}
          onKeep={props.onKeep}
          onAccept={props.onAccept}
        />
      </div>
    </div>
  )
}

function PageBody({
  t, api, channel, page, selected, controls, onKeep, onAccept,
}: {
  t: Translate
  api: StudioApi
  channel: ChannelId
  page: PageId
  selected: Work | undefined
  controls: WorkControls
  onKeep: (evidence: Evidence) => Promise<void>
  onAccept: (workId: string, patch: Patch) => Promise<AcceptOutcome>
}): ReactNode {
  if (page === 'config') return <ConfigPage t={t} api={api} channel={channel} />
  if (page === 'discover') {
    return <DiscoverPage t={t} api={api} channel={channel} selected={selected} onKeep={onKeep} />
  }
  return <CreatePage t={t} api={api} selected={selected} controls={controls} onAccept={onAccept} />
}

function WorkRow({
  t, work, selected, controls, onSelect,
}: {
  t: Translate
  work: Work
  selected: boolean
  controls: WorkControls
  onSelect: () => void
}): ReactNode {
  const editing = controls.editingId === work.id
  const title = work.title.length > 0 ? work.title : t('untitled')
  if (editing) {
    return (
      <form
        role="listitem"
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
    )
  }
  return (
    <div role="listitem" className="matrix-studio-work-row" data-current={selected ? 'true' : 'false'}>
      <button
        type="button"
        className="matrix-studio-work"
        data-work-id={work.id}
        data-status={work.status}
        aria-current={selected ? 'true' : undefined}
        onClick={onSelect}
      >
        <span className="matrix-studio-work-title">
          <span className="matrix-studio-dot" aria-hidden="true" />
          <span>{title}</span>
        </span>
        <small>
          <span>{t(STATUS_LABEL[work.status])}</span>
          <span aria-hidden="true">·</span>
          <span>{t(CHANNEL_LABEL[work.channel])}</span>
        </small>
      </button>
      <WorkActions t={t} work={work} controls={controls} />
    </div>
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

function ConfigPage({ t, api, channel }: { t: Translate; api: StudioApi; channel: ChannelId }): ReactNode {
  const [install, setInstall] = useState<AdapterOutcome | undefined>(undefined)
  const [login, setLogin] = useState<AdapterOutcome | undefined>(undefined)
  useEffect(() => {
    let cancel = false
    void api.callAdapter(channel, 'installStatus').then(result => { if (!cancel) setInstall(result) })
    void api.callAdapter(channel, 'loginStatus').then(result => { if (!cancel) setLogin(result) })
    return () => { cancel = true }
  }, [api, channel])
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
  t, api, channel, selected, onKeep,
}: {
  t: Translate
  api: StudioApi
  channel: ChannelId
  selected: Work | undefined
  onKeep: (evidence: Evidence) => Promise<void>
}): ReactNode {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<AdapterOutcome | undefined>(undefined)
  const [pending, setPending] = useState<Evidence | undefined>(undefined)
  const [kept, setKept] = useState(false)
  const [keepNotice, setKeepNotice] = useState<string | undefined>(undefined)
  useEffect(() => {
    setResult(undefined)
    setPending(undefined)
    setKept(false)
    setKeepNotice(undefined)
  }, [channel])
  async function onSubmit(event: FormEvent): Promise<void> {
    event.preventDefault()
    setKept(false)
    setKeepNotice(undefined)
    const outcome = await api.callAdapter(channel, 'search', query)
    setResult(outcome)
    const excerpt = query.trim()
    if (excerpt.length === 0) {
      setPending(undefined)
      return
    }
    setPending({
      id: createWorkId(),
      source: channel,
      capturedAt: new Date().toISOString(),
      excerpt,
    })
  }
  async function keep(): Promise<void> {
    if (pending === undefined) return
    if (selected === undefined) {
      setKeepNotice(t('keepNeedsWork'))
      return
    }
    setKeepNotice(undefined)
    try {
      await onKeep(pending)
      setKept(true)
    } catch {
      setKeepNotice(t('keepFailed'))
    }
  }
  return (
    <section className="matrix-studio-page" data-page="discover">
      <p className="matrix-studio-lead">{t('discoverLead')}</p>
      <form className="matrix-studio-search" onSubmit={event => { void onSubmit(event) }}>
        <Glyph name="search" />
        <input
          aria-label={t('searchQuery')}
          placeholder={t('searchQuery')}
          value={query}
          onChange={event => { setQuery(event.target.value) }}
        />
        <button type="submit" className="matrix-studio-primary">{t('search')}</button>
      </form>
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
          {kept ? (
            <p className="matrix-studio-kept"><Glyph name="check" size={14} />{t('keptEvidence')}</p>
          ) : (
            <button type="button" className="matrix-studio-primary" onClick={() => { void keep() }}>
              <Glyph name="pin" size={14} />
              {t('keepEvidence')}
            </button>
          )}
          {keepNotice !== undefined ? <Alert>{keepNotice}</Alert> : null}
        </article>
      ) : null}
    </section>
  )
}

function CreatePage({
  t, api, selected, controls, onAccept,
}: {
  t: Translate
  api: StudioApi
  selected: Work | undefined
  controls: WorkControls
  onAccept: (workId: string, patch: Patch) => Promise<AcceptOutcome>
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
      <CreationCanvas
        t={t}
        work={work}
        title={title}
        actions={<WorkActions t={t} work={work} controls={controls} />}
        completeTurn={api.completeTurn}
        onAccept={patch => onAccept(work.id, patch)}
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
