/**
 * Process boundary for xiaohongshu-skill.
 * The CLI keeps its own profile. This module does not write the host profile.
 * Unit tests never spawn it: Vitest is refused unless XHS_CLI_ALLOW=1.
 */

import { execFile, spawn, type ChildProcess } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { XHS_PROFILE, type CliOutput } from './notes.js'

export interface QrWait {
  path?: string
  output?: CliOutput
}

export interface RunningCommand {
  waitForQr(timeoutMs: number): Promise<QrWait>
  stop(): void
}

export interface XhsCli {
  probe(): Promise<{ installed: boolean; runtime?: string }>
  run(args: string[]): Promise<CliOutput>
  start(args: string[]): RunningCommand
  install(): Promise<CliOutput & { runtime?: string }>
  readQr(filePath: string): Promise<string | undefined>
}

interface ResolvedCli {
  command: string
  prefix: string[]
  cwd?: string
}

function testsHoldTheProcess(): boolean {
  return process.env.VITEST === 'true' && process.env.XHS_CLI_ALLOW !== '1'
}

function missing(runtime?: string): CliOutput & { runtime?: string } {
  return {
    code: null,
    stdout: '',
    stderr: '',
    errorCode: 'ENOENT',
    ...(runtime !== undefined ? { runtime } : {}),
  }
}

function exec(command: string, args: string[], cwd: string | undefined, timeout: number): Promise<CliOutput> {
  return new Promise(resolveOutput => {
    execFile(command, args, { cwd, timeout, maxBuffer: 2 * 1024 * 1024, encoding: 'utf8' }, (error, stdout, stderr) => {
      const err = error as NodeJS.ErrnoException | null
      const errorCode = err?.code === 'ENOENT' || err?.code === 'ENOTDIR' ? 'ENOENT' : undefined
      const code = typeof err?.code === 'number' ? err.code : (err ? 1 : 0)
      resolveOutput({
        code: errorCode === 'ENOENT' ? null : code,
        stdout: typeof stdout === 'string' ? stdout : '',
        stderr: typeof stderr === 'string' ? stderr : '',
        ...(errorCode !== undefined ? { errorCode } : {}),
      })
    })
  })
}

async function canRun(command: string, args: string[], cwd?: string): Promise<boolean> {
  const output = await exec(command, args, cwd, 8_000)
  return output.errorCode !== 'ENOENT' && output.code === 0
}

async function resolveCli(): Promise<ResolvedCli | undefined> {
  const configured = process.env.XHS_CLI?.trim()
  if (configured !== undefined && configured.length > 0) {
    const parts = configured.split(/\s+/).filter(part => part.length > 0)
    const command = parts[0]
    if (command === undefined) return undefined
    return {
      command,
      prefix: parts.slice(1),
      ...(process.env.XHS_SKILL_DIR !== undefined && process.env.XHS_SKILL_DIR.length > 0
        ? { cwd: process.env.XHS_SKILL_DIR }
        : {}),
    }
  }
  if (await canRun('xiaohongshu-skill', ['contracts'])) return { command: 'xiaohongshu-skill', prefix: [] }
  const dir = process.env.XHS_SKILL_DIR
  if (dir !== undefined && dir.length > 0 && await canRun('uv', ['run', 'python', '-m', 'scripts', 'contracts'], dir)) {
    return { command: 'uv', prefix: ['run', 'python', '-m', 'scripts'], cwd: dir }
  }
  return undefined
}

function withProfile(prefix: string[], args: string[]): string[] {
  return [...prefix, '--profile', XHS_PROFILE, ...args]
}

/** Read a PNG or JPEG the CLI wrote. Anything else, including a cookie file, is ignored. */
export async function readQrImage(filePath: string): Promise<string | undefined> {
  let bytes: Buffer
  try {
    bytes = await readFile(resolve(filePath))
  } catch {
    return undefined
  }
  if (bytes.length === 0 || bytes.length > 1_500_000) return undefined
  const png = bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
  const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8
  if (!png && !jpeg) return undefined
  const mime = png ? 'image/png' : 'image/jpeg'
  return `data:${mime};base64,${bytes.toString('base64')}`
}

function startProcess(resolved: ResolvedCli, args: string[]): RunningCommand {
  const child: ChildProcess = spawn(resolved.command, withProfile(resolved.prefix, args), {
    cwd: resolved.cwd,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let stdout = ''
  let stderr = ''
  let code: number | null = null
  let errorCode: string | undefined
  child.stdout?.setEncoding('utf8')
  child.stderr?.setEncoding('utf8')
  child.stdout?.on('data', (chunk: string) => { stdout += chunk })
  child.stderr?.on('data', (chunk: string) => { stderr += chunk })
  child.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') errorCode = 'ENOENT'
    code = code ?? 1
  })
  child.on('exit', (exited: number | null) => { code = exited })
  const hardStop = setTimeout(() => { child.kill() }, 130_000)
  return {
    stop() {
      clearTimeout(hardStop)
      child.kill()
    },
    async waitForQr(timeoutMs: number): Promise<QrWait> {
      const deadline = Date.now() + timeoutMs
      while (Date.now() < deadline) {
        const match = /"qrcode_path"\s*:\s*"((?:\\.|[^"\\])*)"/.exec(stdout)
        if (match !== null) {
          try {
            return { path: JSON.parse(`"${match[1]}"`) as string }
          } catch {
            return { path: match[1] }
          }
        }
        if (code !== null || errorCode !== undefined) {
          return { output: { code, stdout, stderr, ...(errorCode !== undefined ? { errorCode } : {}) } }
        }
        await new Promise(resolveWait => { setTimeout(resolveWait, 200) })
      }
      return {}
    },
  }
}

/** CLI used by the real adapter. Tests get a stand-in instead of this object. */
export function createProcessCli(): XhsCli {
  return {
    async probe() {
      if (testsHoldTheProcess()) return { installed: false }
      const resolved = await resolveCli()
      return { installed: resolved !== undefined }
    },
    async run(args) {
      if (testsHoldTheProcess()) return missing()
      const resolved = await resolveCli()
      if (resolved === undefined) return missing()
      return exec(resolved.command, withProfile(resolved.prefix, args), resolved.cwd, 120_000)
    },
    start(args) {
      if (testsHoldTheProcess()) {
        return {
          async waitForQr() {
            return { output: missing() }
          },
          stop() { /* nothing was spawned */ },
        }
      }
      let resolved: ResolvedCli | undefined
      let running: RunningCommand | undefined
      return {
        async waitForQr(timeoutMs: number) {
          resolved = await resolveCli()
          if (resolved === undefined) return { output: missing() }
          running = startProcess(resolved, args)
          return running.waitForQr(timeoutMs)
        },
        stop() { running?.stop() },
      }
    },
    async install() {
      if (testsHoldTheProcess()) return missing('Python')
      const python = await canRun('python3', ['--version']) || await canRun('uv', ['--version'])
      if (!python) return missing('Python')
      const npx = await canRun('npx', ['--version'])
      if (!npx) return missing('npx')
      const output = await exec('npx', ['--yes', 'skills', 'add', 'DeliciousBuding/xiaohongshu-skill'], undefined, 180_000)
      return output
    },
    readQr: readQrImage,
  }
}
