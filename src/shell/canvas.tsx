/**
 * Creation canvas. The note is a pure rendering of the work's blocks.
 * A patch stays beside its block until the user accepts or rejects it.
 */
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import {
  selectionFor,
  visiblePatches,
  type AcceptOutcome,
  type Selection,
  type TurnResult,
} from '../shared/patch.js'
import { arrangeBlocks } from '../shared/render.js'
import type { Patch, Work } from '../shared/work.js'
import { Glyph } from './glyphs.js'
import type { StudioKey } from './locales.js'

type Translate = (key: StudioKey, params?: Record<string, unknown>) => string

interface Line {
  role: 'user' | 'assistant'
  text: string
  selection?: Selection
}

export interface PublishControls {
  account?: string
  notice?: string
  blocked?: 'logged-out' | 'captcha' | 'not-installed'
  onFill: () => void
  onSubmit: () => void
  onOpenConfig: () => void
}

export interface CoverUpload {
  filename: string
  mime: string
  base64: string
}

export interface WxDraftControls {
  available: boolean
  notice?: string
  /** Channel default, shown as the placeholder when this article has no link of its own. */
  defaultSourceUrl?: string
  onOpenConfig: () => void
  onWrite: (cover: CoverUpload, sourceUrl: string) => void
}

export function CreationCanvas({
  t,
  work,
  title,
  actions,
  completeTurn,
  onAccept,
  publish,
  wxDraft,
}: {
  t: Translate
  work: Work
  title: string
  actions: ReactNode
  completeTurn: (workId: string, text: string, selection: Selection | undefined) => Promise<TurnResult>
  onAccept: (patch: Patch) => Promise<AcceptOutcome>
  publish?: PublishControls
  wxDraft?: WxDraftControls
}): ReactNode {
  const [boundId, setBoundId] = useState(work.id)
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined)
  const [draft, setDraft] = useState('')
  const [lines, setLines] = useState<Line[]>([])
  const [pending, setPending] = useState<Patch[]>([])
  const [notice, setNotice] = useState<string | undefined>(undefined)
  const [sending, setSending] = useState(false)
  if (work.id !== boundId) {
    setBoundId(work.id)
    setSelectedId(undefined)
    setDraft('')
    setLines([])
    setPending([])
    setNotice(undefined)
  }
  const arranged = arrangeBlocks(work.channel, work.blocks)
  const selectedBlock = selectedId === undefined
    ? undefined
    : work.blocks.find(block => block.id === selectedId)
  const quote = selectedBlock === undefined ? undefined : selectionFor(selectedBlock)

  function choose(blockId: string): void {
    if (!work.blocks.some(item => item.id === blockId)) return
    setSelectedId(blockId)
    setNotice(undefined)
  }

  function clearSelection(): void {
    setSelectedId(undefined)
  }

  async function send(event: FormEvent): Promise<void> {
    event.preventDefault()
    const text = draft.trim()
    if (text.length === 0 || sending) return
    const attachment = quote
    setSending(true)
    setNotice(undefined)
    setLines(current => [...current, { role: 'user', text, ...(attachment !== undefined ? { selection: attachment } : {}) }])
    try {
      const result = await completeTurn(work.id, text, attachment)
      if (result.unavailable !== undefined) {
        setNotice(t('turnUnavailable'))
        return
      }
      const shown = visiblePatches(attachment, result.patches)
      if (result.prose.trim().length > 0) {
        setLines(current => [...current, { role: 'assistant', text: result.prose }])
      }
      if (shown.length === 0) return
      setPending(shown)
      setDraft('')
    } catch {
      setNotice(t('turnFailed'))
    } finally {
      setSending(false)
    }
  }

  async function accept(patch: Patch): Promise<void> {
    const outcome = await onAccept(patch)
    if (outcome.status !== 'accepted') {
      setNotice(t('stalePatch'))
      return
    }
    setPending(current => current.filter(item => item.blockId !== patch.blockId || item.baseRevision !== patch.baseRevision))
    setNotice(undefined)
  }

  function reject(patch: Patch): void {
    setPending(current => current.filter(item => item !== patch))
    setNotice(undefined)
  }

  return (
    <div className="matrix-studio-canvas">
      <article className="matrix-studio-sheet" aria-label={t('draft')}>
        <div className="matrix-studio-sheet-head">
          <h2>{title}</h2>
          {actions}
        </div>
        <Note t={t} work={work} arranged={arranged} selectedId={quote?.blockId} pending={pending} onChoose={choose} onAccept={accept} onReject={reject} />
        <div className="matrix-studio-evidence-block">
          <h3>{t('evidence')}</h3>
          {work.evidence.length > 0 ? (
            <ul className="matrix-studio-evidence" aria-label={t('evidence')}>
              {work.evidence.map(item => (
                <li key={item.id}><Glyph name="pin" size={13} /><span>{item.excerpt}</span></li>
              ))}
            </ul>
          ) : <p className="matrix-studio-hint">{t('noEvidence')}</p>}
        </div>
        {publish !== undefined ? (
          <PublishBar t={t} work={work} title={title} locked={pending.length > 0} publish={publish} />
        ) : null}
        {wxDraft !== undefined ? (
          <WxDraftBar t={t} work={work} locked={pending.length > 0} draft={wxDraft} />
        ) : null}
      </article>
      <form className="matrix-studio-talk" aria-label={t('talk')} onSubmit={event => { void send(event) }}>
        <p className="matrix-studio-hint" data-bound-session={work.sessionId ?? ''}>
          {work.sessionId === undefined ? t('sessionMissing') : t('boundSession', { id: work.sessionId })}
        </p>
        <div className="matrix-studio-transcript" aria-label={t('transcript')}>
          {lines.map((line, index) => (
            <p
              key={`${line.role}-${index}`}
              data-role={line.role}
              data-block-id={line.selection?.blockId ?? ''}
              data-revision={line.selection !== undefined ? String(line.selection.revision) : ''}
              data-quote={line.selection?.quote ?? ''}
            >
              {line.text}
            </p>
          ))}
        </div>
        {quote !== undefined ? (
          <span className="matrix-studio-quote" data-selection={quote.blockId} data-revision={quote.revision} data-quote={quote.quote}>
            <span>{quote.quote}</span>
            <button type="button" onClick={clearSelection}>{t('clearSelection')}</button>
          </span>
        ) : (
          <span className="matrix-studio-hint" data-selection="none">{t('noBlockSelected')}</span>
        )}
        <label className="matrix-studio-ask">
          <span>{t('askBlock')}</span>
          <textarea
            aria-label={t('askBlock')}
            placeholder={t('askPlaceholder')}
            rows={3}
            value={draft}
            onChange={event => { setDraft(event.target.value) }}
          />
        </label>
        <div className="matrix-studio-actions">
          <button type="submit" className="matrix-studio-primary" disabled={sending}>{t('sendTurn')}</button>
        </div>
        {notice !== undefined ? <p role="alert" className="matrix-studio-alert"><span>{notice}</span></p> : null}
      </form>
    </div>
  )
}

function WxDraftBar({
  t, work, locked, draft,
}: {
  t: Translate
  work: Work
  locked: boolean
  draft: WxDraftControls
}): ReactNode {
  const [cover, setCover] = useState<CoverUpload | undefined>(undefined)
  const [askCover, setAskCover] = useState(false)
  const blockSource = work.blocks.find(block => block.kind === 'source')?.text ?? ''
  const [sourceWork, setSourceWork] = useState(work.id)
  const [sourceUrl, setSourceUrl] = useState(blockSource)
  if (work.id !== sourceWork) {
    setSourceWork(work.id)
    setSourceUrl(work.blocks.find(block => block.kind === 'source')?.text ?? '')
  }
  if (!draft.available) {
    return (
      <div data-draft="closed">
        <p className="matrix-studio-hint">{t('draftUnavailable')}</p>
        <button type="button" data-action="open-config" onClick={draft.onOpenConfig}>{t('openConfig')}</button>
      </div>
    )
  }
  if (work.status === '已交付') {
    return <p data-draft="done">{t('draftSaved', { id: work.receipt?.draftId ?? '' })}</p>
  }
  async function chooseCover(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.target.files?.[0]
    if (file === undefined || (file.type !== 'image/jpeg' && file.type !== 'image/png')) {
      setCover(undefined)
      setAskCover(true)
      return
    }
    const bytes = new Uint8Array(await file.arrayBuffer())
    if (bytes.length === 0 || bytes.length > 2_000_000) {
      setCover(undefined)
      setAskCover(true)
      return
    }
    let binary = ''
    for (const byte of bytes) binary += String.fromCharCode(byte)
    setCover({ filename: file.name, mime: file.type, base64: btoa(binary) })
    setAskCover(false)
  }
  return (
    <div data-draft="ready">
      <label className="matrix-studio-cover-picker">
        <span>{t('sourceUrl')}</span>
        <input
          aria-label={t('sourceUrl')}
          data-action="source-url"
          value={sourceUrl}
          placeholder={draft.defaultSourceUrl ?? ''}
          onChange={event => { setSourceUrl(event.target.value) }}
        />
      </label>
      <p className="matrix-studio-hint">{t('sourceUrlHint')}</p>
      <label className="matrix-studio-cover-picker">
        <span>{t('uploadCover')}</span>
        <input
          type="file"
          accept="image/jpeg,image/png"
          data-action="upload-cover"
          onChange={event => { void chooseCover(event) }}
        />
      </label>
      {cover !== undefined ? <p className="matrix-studio-hint" data-cover="chosen">{t('coverChosen')}</p> : null}
      <button
        type="button"
        className="matrix-studio-primary"
        data-action="write-draft"
        disabled={locked}
        onClick={() => {
          if (locked) return
          if (cover === undefined) {
            setAskCover(true)
            return
          }
          setAskCover(false)
          draft.onWrite(cover, sourceUrl)
        }}
      >
        {t('writeDraft')}
      </button>
      {locked ? <p className="matrix-studio-hint">{t('deliverNeedsClean')}</p> : null}
      {askCover ? <p className="matrix-studio-hint" data-draft="needs-cover">{t('needCover')}</p> : null}
      {draft.notice !== undefined ? <p role="alert" className="matrix-studio-alert"><span>{draft.notice}</span></p> : null}
    </div>
  )
}

function bodyText(work: Work): string {
  return work.blocks
    .filter(block => block.kind === 'paragraph')
    .map(block => block.text.trim())
    .filter(text => text.length > 0)
    .join('\n\n')
}

function PublishBar({
  t, work, title, locked, publish,
}: {
  t: Translate
  work: Work
  title: string
  locked: boolean
  publish: PublishControls
}): ReactNode {
  if (publish.blocked !== undefined) {
    const message = publish.blocked === 'captcha' ? t('failureCaptcha') : t('failureLoggedOut')
    return (
      <div data-publish="blocked" data-failure={publish.blocked}>
        <p role="alert" className="matrix-studio-alert"><span>{message}</span></p>
        <button type="button" data-action="open-config" onClick={publish.onOpenConfig}>{t('openConfig')}</button>
      </div>
    )
  }
  if (work.status === '待复核') {
    return <p data-publish="review">{t('reviewStopped')}</p>
  }
  if (work.status === '已交付') return null
  if (work.status === '待确认') {
    return (
      <div data-publish="ready">
        <p className="matrix-studio-hint">{t('publishReady')}</p>
        <div className="matrix-studio-preview">
          <p><span>{t('publishAccount')}</span> <strong data-publish-account="">{publish.account ?? ''}</strong></p>
          <p><strong data-publish-title="">{title}</strong></p>
          <p data-publish-body="">{bodyText(work)}</p>
        </div>
        <button
          type="button"
          className="matrix-studio-primary"
          data-action="confirm-submit"
          disabled={locked}
          onClick={publish.onSubmit}
        >
          {t('confirmSubmit')}
        </button>
        {locked ? <p className="matrix-studio-hint">{t('deliverNeedsClean')}</p> : null}
        {publish.notice !== undefined ? <p role="alert" className="matrix-studio-alert"><span>{publish.notice}</span></p> : null}
      </div>
    )
  }
  return (
    <div data-publish="fill">
      <button
        type="button"
        className="matrix-studio-primary"
        data-action="deliver"
        disabled={locked}
        onClick={publish.onFill}
      >
        {t('deliver')}
      </button>
      {locked ? <p className="matrix-studio-hint">{t('deliverNeedsClean')}</p> : null}
      {publish.notice !== undefined ? <p role="alert" className="matrix-studio-alert"><span>{publish.notice}</span></p> : null}
    </div>
  )
}

function Note({
  t, work, arranged, selectedId, pending, onChoose, onAccept, onReject,
}: {
  t: Translate
  work: Work
  arranged: ReturnType<typeof arrangeBlocks>
  selectedId: string | undefined
  pending: Patch[]
  onChoose: (blockId: string) => void
  onAccept: (patch: Patch) => Promise<void>
  onReject: (patch: Patch) => void
}): ReactNode {
  const blocks = [
    arranged.cover,
    arranged.title,
    arranged.digest,
    arranged.source,
    ...arranged.paragraphs,
    arranged.tags,
  ].filter((block): block is NonNullable<typeof block> => block !== undefined)
  return (
    <div className="matrix-studio-note" data-layout={work.channel}>
      {arranged.cover !== undefined ? (
        <div className="matrix-studio-cover" data-kind="cover">
          <BlockView t={t} block={arranged.cover} selected={selectedId === arranged.cover.id} pending={pending} onChoose={onChoose} onAccept={onAccept} onReject={onReject} />
        </div>
      ) : null}
      {blocks.filter(block => block.kind !== 'cover').map(block => (
        <BlockView
          key={block.id}
          t={t}
          block={block}
          selected={selectedId === block.id}
          pending={pending}
          onChoose={onChoose}
          onAccept={onAccept}
          onReject={onReject}
        />
      ))}
      {blocks.length === 0 ? <p className="matrix-studio-hint">{t('noBlocks')}</p> : null}
    </div>
  )
}

function BlockView({
  t, block, selected, pending, onChoose, onAccept, onReject,
}: {
  t: Translate
  block: { id: string; kind: string; revision: number; text: string }
  selected: boolean
  pending: Patch[]
  onChoose: (blockId: string) => void
  onAccept: (patch: Patch) => Promise<void>
  onReject: (patch: Patch) => void
}): ReactNode {
  const patch = pending.find(item => item.blockId === block.id)
  const stale = patch !== undefined && patch.baseRevision !== block.revision
  const Tag = block.kind === 'title' ? 'h3' : 'div'
  return (
    <Tag className="matrix-studio-block-wrap" data-kind={block.kind}>
      <button
        type="button"
        className="matrix-studio-block"
        data-block-id={block.id}
        data-kind={block.kind}
        data-revision={block.revision}
        aria-pressed={selected}
        aria-label={block.text.length > 0 ? undefined : t('emptyCover')}
        onClick={() => { onChoose(block.id) }}
      >
        {block.text}
      </button>
      {patch !== undefined ? (
        <div className="matrix-studio-suggest" data-suggest={block.id} data-state={stale ? 'stale' : 'pending'}>
          <p>{patch.replacement}</p>
          {stale ? <p className="matrix-studio-hint">{t('stalePatch')}</p> : null}
          <span className="matrix-studio-actions">
            <button type="button" className="matrix-studio-primary" data-action="accept" data-block-id={block.id} onClick={() => { void onAccept(patch) }}>
              {t('acceptPatch')}
            </button>
            <button type="button" data-action="reject" data-block-id={block.id} onClick={() => { onReject(patch) }}>
              {t('rejectPatch')}
            </button>
          </span>
        </div>
      ) : null}
    </Tag>
  )
}
