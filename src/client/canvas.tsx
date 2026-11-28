/**
 * Creation canvas. The note is a pure rendering of the work's blocks.
 * A patch stays beside its block until the user accepts or rejects it.
 */
import { useState, type FormEvent, type ReactNode } from 'react'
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

export function CreationCanvas({
  t,
  work,
  title,
  actions,
  completeTurn,
  onAccept,
}: {
  t: Translate
  work: Work
  title: string
  actions: ReactNode
  completeTurn: (workId: string, text: string, selection: Selection | undefined) => Promise<TurnResult>
  onAccept: (patch: Patch) => Promise<AcceptOutcome>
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
