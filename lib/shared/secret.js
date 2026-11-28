/**
 * The work file may hold blocks, evidence, status, and channel.
 * Secret, cookie, and QR material is refused before any write.
 */
const FORBIDDEN_KEYS = new Set([
    'appsecret',
    'secret',
    'accesstoken',
    'refreshtoken',
    'token',
    'cookie',
    'cookies',
    'qr',
    'qrcode',
    'qrpayload',
    'qrcontent',
    'xsectoken',
]);
const SECRET_TEXT = /(?:appsecret|access[_-]?token|refresh[_-]?token|qrpayload|qr[_-]?code)\s*[:=]|^\s*cookie\s*:\s*\S+=\S+/im;
export class SecretFieldError extends Error {
    path;
    constructor(path) {
        super(`refusing to write secret field ${path}`);
        this.name = 'SecretFieldError';
        this.path = path;
    }
}
function normalizeKey(key) {
    return key.toLowerCase().replace(/[_-]/g, '');
}
/** Path of the first secret field or secret-shaped value. Undefined when the value is safe to store. */
export function findSecret(value) {
    const seen = new Set();
    function walk(node, path) {
        if (typeof node === 'string') {
            if (SECRET_TEXT.test(node))
                return path.length > 0 ? path : 'value';
            return undefined;
        }
        if (node === null || typeof node !== 'object')
            return undefined;
        if (seen.has(node))
            return undefined;
        seen.add(node);
        if (Array.isArray(node)) {
            for (let index = 0; index < node.length; index += 1) {
                const found = walk(node[index], `${path}[${index}]`);
                if (found !== undefined)
                    return found;
            }
            return undefined;
        }
        for (const [key, child] of Object.entries(node)) {
            const here = path.length > 0 ? `${path}.${key}` : key;
            if (FORBIDDEN_KEYS.has(normalizeKey(key)))
                return here;
            const found = walk(child, here);
            if (found !== undefined)
                return found;
        }
        return undefined;
    }
    return walk(value, '');
}
//# sourceMappingURL=secret.js.map