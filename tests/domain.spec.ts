import { describe, expect, it } from 'vitest'
import { channelCreatable, domainById, domains } from '../src/shared/domain.ts'
import { en, zh } from '../src/client/locales.ts'

describe('domain registry', () => {
  it('enables media and keeps commerce, office, and stocks closed', () => {
    expect(domains.map(domain => [domain.id, domain.enabled])).toEqual([
      ['media', true],
      ['commerce', false],
      ['office', false],
      ['stock', false],
    ])
    expect(domainById('media').channels).toEqual(['wx', 'xhs'])
    expect(domainById('commerce').channels).toEqual([])
    expect(domainById('office').channels).toEqual([])
    expect(domainById('stock').channels).toEqual([])
    expect(domainById('stock').stages).toEqual([])
    expect(channelCreatable('xhs')).toBe(true)
    expect(channelCreatable('wx')).toBe(true)
  })

  it('keeps the registered station names for commerce and office', () => {
    for (const id of ['commerce', 'office'] as const) {
      const domain = domainById(id)
      expect(domain.enabled).toBe(false)
      expect(domain.stages.length).toBeGreaterThan(0)
      for (const stage of domain.stages) {
        expect(stage in zh).toBe(true)
        expect(stage in en).toBe(true)
        expect(zh[stage as keyof typeof zh].length).toBeGreaterThan(0)
        expect(en[stage as keyof typeof en].length).toBeGreaterThan(0)
      }
    }
    expect(zh.stageCommercePool).toBe('候选池')
    expect(zh.stageOfficeInbox).toBe('素材入库')
    expect(zh.domainStock).toBe('股票')
    expect(en.domainStock).toBe('Stocks')
    expect(en.panel).toBe('Matrix Studio')
    expect(zh.panel).toBe('矩阵工坊')
  })
})
