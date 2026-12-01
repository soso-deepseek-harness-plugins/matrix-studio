/** Profile-backed official-account directory used by the WeChat adapter. */
import { cacheFrom } from '../modules/media/channels/wx/board.js';
import { credentialsFromInput } from '../modules/media/channels/wx/credentials.js';
import { mergeDraftSettings } from '../modules/media/channels/wx/settings.js';
import { readBoardCache, writeBoardCache } from './wx-files.js';
import { accountSettings, blankAccount, createAccountId, readAccountLabel, readRoster, withAccountSettings, writeRoster, } from './wx-accounts.js';
import { adoptUnassignedWorks, migrateWxAccounts, worksForAccount } from './wx-migrate.js';
import { deleteWxAccountSecret, readWxAccountSecrets, writeWxAccountSecret } from './secrets.js';
import { listWorks } from './store.js';
export function accountDirectoryFor(profileDir, worksDir) {
    let ready;
    const prepare = () => {
        ready ??= migrateWxAccounts(profileDir, worksDir).then(() => undefined);
        return ready;
    };
    return {
        async list() {
            await prepare();
            return listAccounts(profileDir, worksDir);
        },
        async read(accountId) {
            await prepare();
            const secrets = await readWxAccountSecrets(profileDir);
            return secrets?.[accountId];
        },
        async clearSecret(accountId) {
            await prepare();
            await deleteWxAccountSecret(profileDir, accountId);
        },
        async create(label, credentials) {
            await prepare();
            const name = readAccountLabel(label);
            if (name === undefined)
                return { ok: false, reason: 'label' };
            const roster = await readRoster(profileDir);
            if (roster.accounts.some(account => account.appId === credentials.appId))
                return { ok: false, reason: 'duplicate' };
            const account = blankAccount(createAccountId(), name, credentials);
            await writeRoster(profileDir, { ...roster, accounts: [...roster.accounts, account] });
            await writeWxAccountSecret(profileDir, account.id, credentials);
            await adoptUnassignedWorks(profileDir, worksDir, account.id);
            return { ok: true, id: account.id };
        },
        async update(accountId, patch) {
            await prepare();
            const roster = await readRoster(profileDir);
            const current = roster.accounts.find(account => account.id === accountId);
            if (current === undefined)
                return { ok: false, reason: 'missing' };
            let next = current;
            if (patch.label !== undefined) {
                const name = readAccountLabel(patch.label);
                if (name === undefined)
                    return { ok: false, reason: 'label' };
                next = { ...next, label: name };
            }
            if (patch.settings !== undefined) {
                const merged = mergeDraftSettings(accountSettings(current), patch.settings);
                if (!merged.ok)
                    return { ok: false, reason: 'source-url' };
                next = withAccountSettings(next, merged.settings);
            }
            const count = await countWorks(worksDir, accountId);
            if (patch.appId !== undefined && patch.appId !== current.appId && count === 0) {
                if (roster.accounts.some(account => account.id !== accountId && account.appId === patch.appId)) {
                    return { ok: false, reason: 'duplicate' };
                }
                next = { ...next, appId: patch.appId };
            }
            const replacement = patch.appSecret !== undefined && patch.appSecret.length > 0
                ? credentialsFromInput(JSON.stringify({ appId: next.appId, appSecret: patch.appSecret }))
                : undefined;
            if (patch.appSecret !== undefined && patch.appSecret.length > 0 && replacement === undefined) {
                return { ok: false, reason: 'missing' };
            }
            await writeRoster(profileDir, {
                ...roster,
                accounts: roster.accounts.map(account => account.id === accountId ? next : account),
            });
            if (replacement !== undefined) {
                await writeWxAccountSecret(profileDir, accountId, replacement);
            }
            else if (next.appId !== current.appId) {
                const existing = (await readWxAccountSecrets(profileDir))?.[accountId];
                if (existing !== undefined)
                    await writeWxAccountSecret(profileDir, accountId, { ...existing, appId: next.appId });
            }
            return { ok: true };
        },
        async remove(accountId) {
            await prepare();
            const roster = await readRoster(profileDir);
            if (!roster.accounts.some(account => account.id === accountId))
                return 'missing';
            if (await countWorks(worksDir, accountId) > 0)
                return 'has-works';
            await writeRoster(profileDir, { ...roster, accounts: roster.accounts.filter(account => account.id !== accountId) });
            await deleteWxAccountSecret(profileDir, accountId);
            await dropBucket(profileDir, accountId);
            return 'ok';
        },
    };
}
async function listAccounts(profileDir, worksDir) {
    const roster = await readRoster(profileDir);
    const works = worksDir === undefined ? [] : (await listWorks(worksDir)).works;
    return roster.accounts.map(account => toView(account, worksForAccount(works, account.id).length));
}
function toView(account, workCount) {
    return {
        id: account.id,
        label: account.label,
        appId: account.appId,
        workCount,
        settings: accountSettings(account),
    };
}
async function countWorks(worksDir, accountId) {
    if (worksDir === undefined)
        return 0;
    const listed = await listWorks(worksDir);
    return worksForAccount(listed.works, accountId).length;
}
async function dropBucket(profileDir, accountId) {
    const cache = cacheFrom(await readBoardCache(profileDir));
    if (cache.official[accountId] === undefined)
        return;
    const official = { ...cache.official };
    delete official[accountId];
    await writeBoardCache(profileDir, { ...cache, official });
}
//# sourceMappingURL=wx-directory.js.map