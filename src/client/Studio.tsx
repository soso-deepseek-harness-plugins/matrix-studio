/**
 * Centre-column shell. It does not read a chat session: the left-sidebar row
 * opens this panel on its own. Config and discover are page state, not work state.
 */
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { AdapterFailure, AdapterNote, AdapterOutcome } from '../shared/adapter.js'
import { evidenceFromArticle } from '../channels/wx/articles.js'
import { evidenceFromNote, sortByEngagement } from '../channels/xhs/notes.js'
import { domains, type ChannelId, type DomainId, type PageId } from '../shared/domain.js'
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

  function replaceWork(work: Work): void {
    setWorks(current => current.map(item => item.id === work.id ? work : item))
  }

  function adoptWork(work: Work): void {
    setWorks(current => [...current.filter(item => item.id !== work.id), work])
    setSelectedId(work.id)
    setEditingId(undefined)
    setConfirmId(undefined)
    setPage('create')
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
          onReplace={replaceWork}
          onAdopt={adoptWork}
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
  onReplace: (work: Work) => void
  onAdopt: (work: Work) => void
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
          onPage={props.onPage}
          onReplace={props.onReplace}
          onAdopt={props.onAdopt}
        />
      </div>
    </div>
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
