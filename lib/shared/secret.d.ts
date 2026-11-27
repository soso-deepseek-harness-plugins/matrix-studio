/**
 * The work file may hold blocks, evidence, status, and channel.
 * Secret, cookie, and QR material is refused before any write.
 */
export declare class SecretFieldError extends Error {
    readonly path: string;
    constructor(path: string);
}
/** Path of the first secret field or secret-shaped value. Undefined when the value is safe to store. */
export declare function findSecret(value: unknown): string | undefined;
//# sourceMappingURL=secret.d.ts.map