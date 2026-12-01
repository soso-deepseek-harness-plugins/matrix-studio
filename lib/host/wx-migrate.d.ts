import { type Work } from '../shared/work.js';
import { type WxRoster } from './wx-accounts.js';
export declare function migrateWxAccounts(profileDir: string, worksDir: string | undefined): Promise<WxRoster>;
/** The first account created after unbound works exist receives those works once. */
export declare function adoptUnassignedWorks(profileDir: string, worksDir: string | undefined, accountId: string): Promise<void>;
export declare function worksForAccount(works: readonly Work[], accountId: string): Work[];
//# sourceMappingURL=wx-migrate.d.ts.map