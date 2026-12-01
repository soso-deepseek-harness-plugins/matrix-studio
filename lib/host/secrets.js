/**
 * Secret file sits beside the work directory and is owner-read/write only.
 * WeChat credentials are written here. A work file never receives them.
 */
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, sep } from 'node:path';
import { secretFile, worksDirectory } from './profile.js';
/** Owner read and write. Group and others get nothing. */
export const SECRET_FILE_MODE = 0o600;
const EMPTY_ENVELOPE = '{"version":1}\n';
export function secretStoreRequirement(profileDir) {
    const path = secretFile(profileDir);
    const works = `${worksDirectory(profileDir)}${sep}`;
    if (path.startsWith(works))
        throw new Error('secret store must stay outside the work directory');
    return { path, mode: SECRET_FILE_MODE };
}
/**
 * Create the empty secret file when it is missing, then tighten the mode.
 * An existing file is left byte-for-byte alone so a later adapter's secrets are not wiped.
 */
export async function ensureSecretStore(profileDir) {
    const requirement = secretStoreRequirement(profileDir);
    await mkdir(dirname(requirement.path), { recursive: true });
    try {
        await writeFile(requirement.path, EMPTY_ENVELOPE, { flag: 'wx', mode: SECRET_FILE_MODE });
    }
    catch (error) {
        if (error.code !== 'EEXIST')
            throw error;
    }
    await chmod(requirement.path, SECRET_FILE_MODE);
    return requirement;
}
/** Undefined when the file is missing, unreadable, or has no WeChat pair. A bad file is not probed. */
export async function readWxCredentials(profileDir) {
    const envelope = await readSecretEnvelope(profileDir);
    if (envelope === undefined)
        return undefined;
    return credentialsFrom(envelope.wx);
}
function credentialsFrom(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value))
        return undefined;
    const record = value;
    if (typeof record.appId !== 'string' || typeof record.appSecret !== 'string')
        return undefined;
    const appId = record.appId.trim();
    const appSecret = record.appSecret.trim();
    if (appId.length === 0 || appSecret.length === 0)
        return undefined;
    return { appId, appSecret };
}
/** Undefined when the envelope has no mini-program pair. The official-account pair is left untouched. */
export async function readWxMpCredentials(profileDir) {
    const envelope = await readSecretEnvelope(profileDir);
    return credentialsFrom(envelope?.wxmp);
}
/** Merge the mini-program pair. The official-account pair stays in the same file. */
export async function writeWxMpCredentials(profileDir, credentials) {
    const requirement = await ensureSecretStore(profileDir);
    const current = await readSecretEnvelope(profileDir) ?? { version: 1 };
    const next = {
        ...current,
        version: 1,
        wxmp: { appId: credentials.appId, appSecret: credentials.appSecret },
    };
    await writeFile(requirement.path, `${JSON.stringify(next)}\n`, { mode: SECRET_FILE_MODE });
    await chmod(requirement.path, SECRET_FILE_MODE);
}
/** Merge the WeChat pair into the existing envelope and tighten the file mode. */
export async function writeWxCredentials(profileDir, credentials) {
    const requirement = await ensureSecretStore(profileDir);
    const current = await readSecretEnvelope(profileDir) ?? { version: 1 };
    const next = {
        ...current,
        version: 1,
        wx: { appId: credentials.appId, appSecret: credentials.appSecret },
    };
    await writeFile(requirement.path, `${JSON.stringify(next)}\n`, { mode: SECRET_FILE_MODE });
    await chmod(requirement.path, SECRET_FILE_MODE);
}
async function readSecretEnvelope(profileDir) {
    try {
        const text = await readFile(secretFile(profileDir), 'utf8');
        const parsed = JSON.parse(text);
        if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed))
            return undefined;
        if (parsed.version !== 1)
            return undefined;
        return parsed;
    }
    catch {
        return undefined;
    }
}
//# sourceMappingURL=secrets.js.map