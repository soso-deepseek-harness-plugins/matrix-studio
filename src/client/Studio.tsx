/**
 * Centre-column shell. It does not read a chat session: the left-sidebar row
 * opens this panel on its own. Config and discover are page state, not work state.
 */
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { AdapterOutcome } from '../shared/adapter.js'
import { domains, type ChannelId, type DomainId, type PageId } from '../shared/domain.js'
import { createWorkId, type Evidence, type Work, type WorkStatus } from '../shared/work.js'
import type { StudioApi } from './api.js'
import { layoutForWidth, type StudioLayout } from './layout.js'
import type { StudioKey } from './locales.js'
import { ensureStyles } from './styles.js'

type Translate = (key: StudioKey, params?: Record<string, unknown>) => string

const DOMAIN_LABEL: Record<DomainId, StudioKey> = {
  media: 'domainMedia',
  commerce: 'domainCommerce',
  office: 'domainOffice',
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
export function StudioMain({ t, listWorks, createWork, addEvidence, callAdapter }: StudioInjected): ReactNode {
  const api = useMemo<StudioApi>(
    () => ({ listWorks, createWork, addEvidence, callAdapter }),
    [listWorks, createWork, addEvidence, callAdapter],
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
  const domain = domains.find(item => item.id === domainId)
  const visible = works.filter(work => work.channel === channel)
  const selected = visible.find(work => work.id === selectedId)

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
    setSelectedId(current => {
      const work = works.find(item => item.id === current)
      return work?.channel === next ? current : undefined
    })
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
      <div className="matrix-studio-bar" role="tablist" aria-label={t('panel')}>
        <span className="matrix-studio-brand">{t('panel')}</span>
        {domains.map(item => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === activeDomain.id}
            onClick={() => { setDomainId(item.id) }}
          >
            {t(DOMAIN_LABEL[item.id])}
          </button>
        ))}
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
          loading={loading}
          errors={errors}
          notice={notice}
          onChannel={chooseChannel}
          onPage={setPage}
          onSelect={setSelectedId}
          onCreate={() => { void create() }}
          onKeep={keepEvidence}
        />
      ) : (
        <section>
          <p>{t('disabledDomain')}</p>
          <ol className="matrix-studio-stages" aria-label={t('stages')}>
            {activeDomain.stages.map(stage => <li key={stage}>{t(stage as StudioKey)}</li>)}
          </ol>
        </section>
      )}
    </div>
  )
}

interface EnabledProps {
  t: Translate
  api: StudioApi
  channel: ChannelId
  page: PageId
  visible: Work[]
  selected: Work | undefined
  selectedId: string | undefined
  loading: boolean
  errors: { id: string; message: string }[]
  notice: string | undefined
  onChannel: (channel: ChannelId) => void
  onPage: (page: PageId) => void
  onSelect: (id: string) => void
  onCreate: () => void
  onKeep: (evidence: Evidence) => Promise<void>
}

function EnabledDomain(props: EnabledProps): ReactNode {
  const { t, channel, page, visible, selected, loading, errors, notice } = props
  return (
    <>
      <div className="matrix-studio-sub" role="tablist" aria-label={t('domainMedia')}>
        {(['xhs', 'wx'] as const).map(item => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={item === channel}
            onClick={() => { props.onChannel(item) }}
          >
            {t(CHANNEL_LABEL[item])}
          </button>
        ))}
      </div>
      <div className="matrix-studio-split">
        <div className="matrix-studio-list" role="list" aria-label={t('works')}>
          {loading ? <p className="matrix-studio-muted">{t('loading')}</p> : null}
          {!loading && visible.length === 0 ? (
            <p className="matrix-studio-muted" data-empty="works">{t('emptyWorks')}</p>
          ) : null}
          {visible.map(work => (
            <button
              key={work.id}
              type="button"
              role="listitem"
              className="matrix-studio-work"
              data-work-id={work.id}
              aria-current={work.id === props.selectedId ? 'true' : undefined}
              onClick={() => { props.onSelect(work.id) }}
            >
              <span>{work.title.length > 0 ? work.title : t('untitled')}</span>
              <small>{t(STATUS_LABEL[work.status])} · {t(CHANNEL_LABEL[work.channel])}</small>
            </button>
          ))}
          {errors.map(error => (
            <p key={error.id} role="alert">{t('corruptWork', { id: error.id })}</p>
          ))}
          {notice !== undefined ? <p role="alert">{notice}</p> : null}
          {loading ? null : <button type="button" onClick={props.onCreate}>{t('newWork')}</button>}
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
            onKeep={props.onKeep}
          />
        </div>
      </div>
    </>
  )
}

function PageBody({
  t, api, channel, page, selected, onKeep,
}: {
  t: Translate
  api: StudioApi
  channel: ChannelId
  page: PageId
  selected: Work | undefined
  onKeep: (evidence: Evidence) => Promise<void>
}): ReactNode {
  if (page === 'config') return <ConfigPage t={t} api={api} channel={channel} />
  if (page === 'discover') {
    return <DiscoverPage t={t} api={api} channel={channel} selected={selected} onKeep={onKeep} />
  }
  return <CreatePage t={t} selected={selected} />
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
    <section data-page="config">
      <p>{t('configLead')}</p>
      <p>{t('install')}: {install?.status === 'unavailable' ? t('unavailable') : install?.reason}</p>
      <p>{t('login')}: {login?.status === 'unavailable' ? t('unavailable') : login?.reason}</p>
    </section>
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
    <section data-page="discover">
      <p>{t('discoverLead')}</p>
      <form onSubmit={event => { void onSubmit(event) }}>
        <input
          aria-label={t('searchQuery')}
          value={query}
          onChange={event => { setQuery(event.target.value) }}
        />
        <button type="submit">{t('search')}</button>
      </form>
      {pending !== undefined ? (
        <article className="matrix-studio-result" data-search-result={pending.excerpt}>
          <p>{pending.excerpt}</p>
          {result?.status === 'unavailable' ? (
            <>
              <p data-adapter="unavailable">{t('unavailable')}</p>
              <p>{t('searchKeptLead')}</p>
            </>
          ) : null}
          {kept ? <p>{t('keptEvidence')}</p> : (
            <button type="button" onClick={() => { void keep() }}>{t('keepEvidence')}</button>
          )}
          {keepNotice !== undefined ? <p role="alert">{keepNotice}</p> : null}
        </article>
      ) : null}
    </section>
  )
}

function CreatePage({ t, selected }: { t: Translate; selected: Work | undefined }): ReactNode {
  return (
    <section data-page="create">
      <p>{t('createLead')}</p>
      {selected === undefined ? <p className="matrix-studio-muted">{t('noSelection')}</p> : (
        <>
          <strong>{selected.title.length > 0 ? selected.title : t('untitled')}</strong>
          <p>{t(CHANNEL_LABEL[selected.channel])}</p>
          <p>{t(STATUS_LABEL[selected.status])}</p>
          {selected.evidence.length > 0 ? (
            <ul aria-label={t('evidence')}>
              {selected.evidence.map(item => <li key={item.id}>{item.excerpt}</li>)}
            </ul>
          ) : null}
        </>
      )}
    </section>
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
