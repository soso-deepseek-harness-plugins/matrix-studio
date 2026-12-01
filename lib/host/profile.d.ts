export declare function profileDirectory(ctx: object): string | undefined;
export declare function worksDirectory(profileDir: string): string;
export declare function secretFile(profileDir: string): string;
/** Draft defaults. This file holds no AppSecret. */
export declare function wxSettingsFile(profileDir: string): string;
/** Yesterday's datacube pull. Opening the board again reads this before the network. */
export declare function boardCacheFile(profileDir: string): string;
//# sourceMappingURL=profile.d.ts.map