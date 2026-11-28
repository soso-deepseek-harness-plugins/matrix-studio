/** AppID and AppSecret stay in the secret store. Callers only receive a mask. */
export interface WxCredentials {
    appId: string;
    appSecret: string;
}
/** Last four characters, or bullets alone when the value is shorter than that. */
export declare function maskTail(value: string): string;
/** Accept a saved pair. Empty or whitespace values are refused before any probe. */
export declare function credentialsFromInput(input: string): WxCredentials | undefined;
//# sourceMappingURL=credentials.d.ts.map