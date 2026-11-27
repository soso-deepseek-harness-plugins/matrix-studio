import { describe, expect, it } from 'vitest'
import { channelCreatable, domainById, domains } from '../src/shared/domain.ts'
import { en, zh } from '../src/client/locales.ts'

describe('domain registry', () => {
  it('enables media and keeps commerce and office as named stations', () => {
    expect(domains.map(domain => [domain.id, domain.enabled])).toEqual([
      ['media', true],
      ['commerce', false],
      ['office', false],
    ])
    expect(domainById('media').channels).toEqual(['xhs', 'wx'])
    expect(domainById('commerce').channels).toEqual([])
    expect(domainById('office').channels).toEqual([])
    expect(channelCreatable('xhs')).toBe(true)
    expect(channelCreatable('wx')).toBe(true)
  })

  it('gives every disabled domain a station name in both languages', () => {
    for (const domain of domains.filter(item => !item.enabled)) {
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
    expect(en.panel).toBe('Matrix Studio')
    expect(zh.panel).toBe('矩阵工坊')
  })
})
