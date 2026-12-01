import type { WxCredentials } from '../channels/wx/credentials.js';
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
/** Undefined when the file is missing, unreadable, or has no WeChat pair. A bad file is not probed. */
export declare function readWxCredentials(profileDir: string): Promise<WxCredentials | undefined>;
/** Undefined when the envelope has no mini-program pair. The official-account pair is left untouched. */
export declare function readWxMpCredentials(profileDir: string): Promise<WxCredentials | undefined>;
/** Merge the mini-program pair. The official-account pair stays in the same file. */
export declare function writeWxMpCredentials(profileDir: string, credentials: WxCredentials): Promise<void>;
/** Merge the WeChat pair into the existing envelope and tighten the file mode. */
export declare function writeWxCredentials(profileDir: string, credentials: WxCredentials): Promise<void>;
//# sourceMappingURL=secrets.d.ts.map