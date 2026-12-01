export declare function profileDirectory(ctx: object): string | undefined;
export declare function worksDirectory(profileDir: string): string;
export declare function secretFile(profileDir: string): string;
/** Draft defaults kept for a profile that has not been migrated. This file holds no AppSecret. */
export declare function wxSettingsFile(profileDir: string): string;
/** Official-account names and draft defaults. AppSecret stays in the secret file. */
export declare function wxAccountsFile(profileDir: string): string;
/** Yesterday's datacube pull. Opening the board again reads this before the network. */
export declare function boardCacheFile(profileDir: string): string;
//# sourceMappingURL=profile.d.ts.map