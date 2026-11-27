/** Channel capability boundary. Unimplemented methods return a typed unavailable result. */
export function unavailable(reason = 'adapter-unavailable') {
    return { status: 'unavailable', reason };
}
//# sourceMappingURL=adapter.js.map