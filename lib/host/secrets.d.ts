/** Owner read and write. Group and others get nothing. */
export declare const SECRET_FILE_MODE = 384;
export interface SecretStoreRequirement {
    path: string;
    mode: number;
}
export declare function secretStoreRequirement(profileDir: string): SecretStoreRequirement;
/**
 * Create the empty secret file when it is missing, then tighten the mode.
 * An existing file is left byte-for-byte alone so a later adapter's secrets are not wiped.
 */
export declare function ensureSecretStore(profileDir: string): Promise<SecretStoreRequirement>;
//# sourceMappingURL=secrets.d.ts.map