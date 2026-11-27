/**
 * Secret file sits beside the work directory and is owner-read/write only.
 * This change writes a version envelope, never an AppSecret, token, cookie, or QR payload.
 */
import { chmod, mkdir, writeFile } from 'node:fs/promises'
import { dirname, sep } from 'node:path'
import { secretFile, worksDirectory } from './profile.js'

/** Owner read and write. Group and others get nothing. */
export const SECRET_FILE_MODE = 0o600

const EMPTY_ENVELOPE = '{"version":1}\n'

export interface SecretStoreRequirement {
  path: string
  mode: number
}

export function secretStoreRequirement(profileDir: string): SecretStoreRequirement {
  const path = secretFile(profileDir)
  const works = `${worksDirectory(profileDir)}${sep}`
  if (path.startsWith(works)) throw new Error('secret store must stay outside the work directory')
  return { path, mode: SECRET_FILE_MODE }
}

/**
 * Create the empty secret file when it is missing, then tighten the mode.
 * An existing file is left byte-for-byte alone so a later adapter's secrets are not wiped.
 */
export async function ensureSecretStore(profileDir: string): Promise<SecretStoreRequirement> {
  const requirement = secretStoreRequirement(profileDir)
  await mkdir(dirname(requirement.path), { recursive: true })
  try {
    await writeFile(requirement.path, EMPTY_ENVELOPE, { flag: 'wx', mode: SECRET_FILE_MODE })
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error
  }
  await chmod(requirement.path, SECRET_FILE_MODE)
  return requirement
}
