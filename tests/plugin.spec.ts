import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return sources(path)
    return path.endsWith('.ts') || path.endsWith('.tsx') ? [readFileSync(path, 'utf8')] : []
  })
}

describe('plugin package', () => {
  it('pins the 0.2 host and registers the centre panel without a session', () => {
    const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8')) as {
      engines: { dsh: string }
      dsh: { client: { platform: string } }
    }
    expect(pkg.engines.dsh).toBe('>=0.2.3-alpha.2 <0.3.0')
    expect(pkg.dsh.client.platform).toBe('web')
    const patch = readFileSync(join(process.cwd(), 'cordis.patch.yml'), 'utf8')
    expect(patch).toContain('id: matrix-studio')
    expect(patch).not.toContain('client')
    const host = readFileSync(join(process.cwd(), 'src/host/index.ts'), 'utf8')
    expect(host).toContain('export const inject = []')
    expect(host).not.toContain('sessions')
    const entry = readFileSync(join(process.cwd(), 'src/client/index.ts'), 'utf8')
    expect(entry).toContain("export const inject = ['slots', 'locale', 'remote']")
    expect(entry).toContain("name: 'sidebar.panellist'")
    expect(entry).toContain("name: 'main'")
    expect(entry).toContain('PANEL_ID')
    expect(entry).not.toContain('conversation.view')
    expect(entry).not.toContain('sessionId')
    const client = sources(join(process.cwd(), 'src/client')).join('\n')
    expect(client).not.toMatch(/from ['"]\.\.\/host/)
    expect(client).not.toMatch(/node:(?:fs|http|https|net|child_process)/)
    const zh = readFileSync(join(process.cwd(), 'locale/zh.json'), 'utf8')
    const en = readFileSync(join(process.cwd(), 'locale/en.json'), 'utf8')
    expect(zh).toContain('矩阵工坊')
    expect(zh).toContain('第一个启用的领域')
    expect(en).toContain('Matrix Studio')
    expect(en).toContain('first enabled domain')
  })
})
