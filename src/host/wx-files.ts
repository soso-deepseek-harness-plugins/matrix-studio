/**
 * Draft defaults and the datacube cache live beside the secret file.
 * Neither file is a work, and neither is copied into a model context.
 */
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { settingsFromFile, type WxDraftSettings } from '../modules/media/channels/wx/settings.js'
import { boardCacheFile, wxSettingsFile } from './profile.js'

const FILE_MODE = 0o600

export async function readWxSettings(profileDir: string): Promise<WxDraftSettings> {
  try {
    const text = await readFile(wxSettingsFile(profileDir), 'utf8')
    return settingsFromFile(JSON.parse(text) as unknown)
  } catch {
    return settingsFromFile(undefined)
  }
}

export async function writeWxSettings(profileDir: string, settings: WxDraftSettings): Promise<void> {
  const path = wxSettingsFile(profileDir)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, `${JSON.stringify(settings)}\n`, { mode: FILE_MODE })
  await chmod(path, FILE_MODE)
}

export async function readBoardCache(profileDir: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(boardCacheFile(profileDir), 'utf8')) as unknown
  } catch {
    return undefined
  }
}

export async function writeBoardCache(profileDir: string, value: unknown): Promise<void> {
  const path = boardCacheFile(profileDir)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, `${JSON.stringify(value)}\n`, { mode: FILE_MODE })
  await chmod(path, FILE_MODE)
}
