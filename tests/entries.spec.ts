import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { moduleEntries } from '../modules.config.ts'
import { DOMAIN_ORDER, moduleEntries as clientEntries, visibleDomainIds } from '../src/client/entries.ts'

describe('level-1 entry config', () => {
  it('shows only media by default, keeps catalog order, and is empty when every entry is off', () => {
    expect(moduleEntries).toEqual({ media: true, stock: false, office: false, commerce: false })
    expect(clientEntries).toEqual(moduleEntries)
    expect(visibleDomainIds(DOMAIN_ORDER, moduleEntries)).toEqual(['media'])
    expect(visibleDomainIds(DOMAIN_ORDER, {
      media: true,
      stock: false,
      office: true,
      commerce: false,
    })).toEqual(['media', 'office'])
    expect(visibleDomainIds(DOMAIN_ORDER, {
      media: false,
      stock: false,
      office: false,
      commerce: false,
    })).toEqual([])
  })

  it('is not read by the domain registry, channel adapters, or the host', () => {
    const files = [
      ...sourceFiles('src/shared/domain.ts'),
      ...sourceFiles('src/channels'),
      ...sourceFiles('src/host'),
    ]
    expect(files.length).toBeGreaterThan(3)
    for (const file of files) {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/modules\.config/)
    }
  })
})

function sourceFiles(path: string): string[] {
  const stat = statSync(path)
  if (stat.isFile()) return path.endsWith('.ts') || path.endsWith('.tsx') ? [path] : []
  return readdirSync(path).flatMap(name => sourceFiles(join(path, name)))
}
