import { describe, expect, it } from 'vitest'
import {
  acceptPatch,
  parseTurnPayload,
  PATCH_TOOL_NAME,
  visiblePatches,
  type Selection,
} from '../src/shared/patch.ts'
import { arrangeBlocks } from '../src/shared/render.ts'
import { createBlock, createPatch, newWork, type Work } from '../src/shared/work.ts'

function draft(): Work {
  const work = newWork('xhs', 'work1', '水槽')
  work.blocks = [
    createBlock('cover', 'cover', ''),
    createBlock('title', 'title', '先量水槽'),
    createBlock('p1', 'paragraph', '原文第一段'),
    createBlock('p2', 'paragraph', '原文第二段'),
    createBlock('tags', 'tags', '#洗碗机'),
  ]
  return work
}

describe('patches', () => {
  it('accepts one replacement and leaves a rejected patch untouched', () => {
    const work = draft()
    const patch = createPatch('p1', 1, '换成口语')
    const accepted = acceptPatch(work, patch)
    expect(accepted.status).toBe('accepted')
    if (accepted.status !== 'accepted') return
    expect(accepted.work.blocks.find(block => block.id === 'p1')).toEqual({
      id: 'p1',
      kind: 'paragraph',
      revision: 2,
      text: '换成口语',
    })
    expect(work.blocks.find(block => block.id === 'p1')?.revision).toBe(1)
    expect(accepted.work.blocks.find(block => block.id === 'p2')?.text).toBe('原文第二段')
    const rejected = work
    expect(rejected.blocks.find(block => block.id === 'p1')).toEqual({
      id: 'p1',
      kind: 'paragraph',
      revision: 1,
      text: '原文第一段',
    })
  })

  it('refuses a patch whose base revision is already behind', () => {
    const work = draft()
    const current = work.blocks.find(block => block.id === 'p1')
    if (current === undefined) throw new Error('missing block')
    current.revision = 3
    const outcome = acceptPatch(work, createPatch('p1', 2, '过期的替换'))
    expect(outcome).toEqual({ status: 'stale' })
    expect(work.blocks.find(block => block.id === 'p1')?.text).toBe('原文第一段')
    expect(work.blocks.find(block => block.id === 'p1')?.revision).toBe(3)
  })

  it('keeps prose in the payload and does not invent a patch', () => {
    const work = draft()
    const prose = parseTurnPayload('先把水槽量完，再谈除菌。')
    expect(prose).toEqual({ prose: '先把水槽量完，再谈除菌。', patches: [] })
    const tool = parseTurnPayload({
      name: PATCH_TOOL_NAME,
      input: createPatch('p1', 1, '口语一点'),
    })
    expect(tool.patches).toEqual([createPatch('p1', 1, '口语一点')])
    expect(acceptPatch(work, createPatch('missing', 1, '不存在')).status).toBe('missing')
    expect(work.blocks.map(block => block.revision)).toEqual([1, 1, 1, 1, 1])
  })

  it('keeps only the selected block when a turn returns several patches', () => {
    const selection: Selection = { blockId: 'p1', quote: '原文第一段', revision: 1 }
    const patches = [createPatch('p1', 1, '只改这一段'), createPatch('title', 1, '另起标题')]
    expect(visiblePatches(selection, patches)).toEqual([createPatch('p1', 1, '只改这一段')])
    expect(visiblePatches(undefined, patches)).toEqual(patches)
  })
})

describe('channel rendering', () => {
  it('lays out a Xiaohongshu note and a WeChat article from the same block list shape', () => {
    const xhs = draft()
    const before = structuredClone(xhs.blocks)
    const note = arrangeBlocks('xhs', xhs.blocks)
    expect(note.cover).toBe(xhs.blocks[0])
    expect(note.title?.text).toBe('先量水槽')
    expect(note.digest).toBeUndefined()
    expect(note.paragraphs.map(block => block.text)).toEqual(['原文第一段', '原文第二段'])
    expect(note.tags?.text).toBe('#洗碗机')
    expect(xhs.blocks).toEqual(before)

    const article = newWork('wx', 'wx1', '长文')
    article.blocks = [
      createBlock('cover', 'cover', ''),
      createBlock('title', 'title', '给家里挑洗碗机'),
      createBlock('digest', 'digest', '先量水槽'),
      createBlock('p1', 'paragraph', '宽度不够'),
    ]
    const laid = arrangeBlocks('wx', article.blocks)
    expect(laid.digest?.text).toBe('先量水槽')
    expect(laid.tags).toBeUndefined()
    expect(laid.paragraphs.map(block => block.text)).toEqual(['宽度不够'])
    expect(article.blocks.map(block => block.revision)).toEqual([1, 1, 1, 1])
  })
})
