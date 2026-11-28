/**
 * One JSON file per work. The write lands by renaming a temp file in the same directory.
 * A bad file is reported and the rest of the directory is kept.
 */
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { channelCreatable } from '../shared/domain.js';
import { findSecret, SecretFieldError } from '../shared/secret.js';
import { assertWorkId, newWork, parseWork, withEvidence, withTitle, WorkStoreError, } from '../shared/work.js';
export async function saveWork(worksDir, input) {
    const secret = findSecret(input);
    if (secret !== undefined)
        throw new SecretFieldError(secret);
    const work = parseWork(input);
    await mkdir(worksDir, { recursive: true });
    const target = join(worksDir, `${work.id}.json`);
    const temp = join(worksDir, `.${work.id}.${process.pid}.${Date.now()}.tmp`);
    await writeFile(temp, `${JSON.stringify(work, null, 2)}\n`, { mode: 0o600 });
    try {
        await rename(temp, target);
    }
    catch (error) {
        await rm(temp, { force: true });
        throw error;
    }
    return work;
}
export async function readWork(worksDir, id) {
    const text = await readFile(join(worksDir, `${id}.json`), 'utf8');
    const work = parseWork(JSON.parse(text));
    if (work.id !== id)
        throw new WorkStoreError('id does not match file');
    return work;
}
export async function listWorks(worksDir) {
    let names;
    try {
        names = await readdir(worksDir);
    }
    catch (error) {
        if (error.code === 'ENOENT')
            return { works: [], errors: [] };
        throw error;
    }
    const works = [];
    const errors = [];
    for (const name of names.sort()) {
        if (!name.endsWith('.json') || name.startsWith('.') || name.includes('..'))
            continue;
        const id = name.slice(0, -'.json'.length);
        try {
            works.push(await readWork(worksDir, id));
        }
        catch (error) {
            errors.push({ id, message: error instanceof Error ? error.message : 'unreadable' });
        }
    }
    return { works, errors };
}
export class WorkStore {
    worksDir;
    constructor(worksDir) {
        this.worksDir = worksDir;
    }
    async list() {
        if (this.worksDir === undefined)
            return { works: [], errors: [] };
        return listWorks(this.worksDir);
    }
    async create(channel) {
        if (!channelCreatable(channel))
            throw new WorkStoreError('domain-disabled');
        if (this.worksDir === undefined)
            throw new WorkStoreError('no-profile');
        return saveWork(this.worksDir, newWork(channel));
    }
    /**
     * Keep a source on the work. Block text and revision numbers stay as they were.
     */
    async addEvidence(workId, evidence) {
        if (this.worksDir === undefined)
            throw new WorkStoreError('no-profile');
        const current = await readWork(this.worksDir, workId);
        return saveWork(this.worksDir, withEvidence(current, evidence));
    }
    /** Change the title only. Channel, status, blocks, and evidence stay on disk as stored. */
    async rename(workId, title) {
        if (this.worksDir === undefined)
            throw new WorkStoreError('no-profile');
        const current = await readWork(this.worksDir, assertWorkId(workId));
        return saveWork(this.worksDir, withTitle(current, title));
    }
    async remove(workId) {
        if (this.worksDir === undefined)
            throw new WorkStoreError('no-profile');
        const id = assertWorkId(workId);
        await readWork(this.worksDir, id);
        await rm(join(this.worksDir, `${id}.json`));
    }
}
//# sourceMappingURL=store.js.map