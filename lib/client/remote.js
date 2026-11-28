function strictCodec(typeSymbol, parse) {
    return {
        mode: 'strict',
        typeSymbol,
        create: () => ({ parse }),
        jsonSchema: { description: typeSymbol },
    };
}
const stringCodec = strictCodec('string', value => {
    if (typeof value !== 'string')
        throw new Error('matrix-studio: remote argument must be a string');
    return value;
});
const identity = (typeSymbol) => strictCodec(typeSymbol, value => value);
const evidenceCodec = strictCodec('matrix-studio#Evidence', (value) => {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
        throw new Error('matrix-studio: evidence must be an object');
    }
    const raw = value;
    if (typeof raw.id !== 'string' || raw.id.length === 0)
        throw new Error('matrix-studio: evidence id is missing');
    if (typeof raw.source !== 'string' || raw.source.length === 0)
        throw new Error('matrix-studio: evidence source is missing');
    if (typeof raw.capturedAt !== 'string' || raw.capturedAt.length === 0)
        throw new Error('matrix-studio: evidence time is missing');
    if (typeof raw.excerpt !== 'string')
        throw new Error('matrix-studio: evidence excerpt is missing');
    return { id: raw.id, source: raw.source, capturedAt: raw.capturedAt, excerpt: raw.excerpt };
});
/** Mount this before reading `ctx.remote.studio`. Nothing else publishes the namespace. */
export const studioRemote = {
    package: 'matrix-studio',
    descriptors: [{
            id: 'matrix-studio#studio/listWorks',
            service: 'studio',
            namespace: 'studio',
            method: 'listWorks',
            invocation: { kind: 'direct' },
            parameters: [],
            cancellation: { parameter: 'signal' },
            result: identity('matrix-studio#WorkList'),
        }, {
            id: 'matrix-studio#studio/createWork',
            service: 'studio',
            namespace: 'studio',
            method: 'createWork',
            invocation: { kind: 'direct' },
            parameters: [
                { name: 'channel', wire: 'channel', source: 'json', codec: stringCodec },
            ],
            cancellation: { parameter: 'signal' },
            result: identity('matrix-studio#Work'),
        }, {
            id: 'matrix-studio#studio/addEvidence',
            service: 'studio',
            namespace: 'studio',
            method: 'addEvidence',
            invocation: { kind: 'direct' },
            parameters: [
                { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
                { name: 'evidence', wire: 'evidence', source: 'json', codec: evidenceCodec },
            ],
            cancellation: { parameter: 'signal' },
            result: identity('matrix-studio#Work'),
        }, {
            id: 'matrix-studio#studio/renameWork',
            service: 'studio',
            namespace: 'studio',
            method: 'renameWork',
            invocation: { kind: 'direct' },
            parameters: [
                { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
                { name: 'title', wire: 'title', source: 'json', codec: stringCodec },
            ],
            cancellation: { parameter: 'signal' },
            result: identity('matrix-studio#Work'),
        }, {
            id: 'matrix-studio#studio/deleteWork',
            service: 'studio',
            namespace: 'studio',
            method: 'deleteWork',
            invocation: { kind: 'direct' },
            parameters: [
                { name: 'workId', wire: 'workId', source: 'json', codec: stringCodec },
            ],
            cancellation: { parameter: 'signal' },
            result: stringCodec,
        }, {
            id: 'matrix-studio#studio/callAdapter',
            service: 'studio',
            namespace: 'studio',
            method: 'callAdapter',
            invocation: { kind: 'direct' },
            parameters: [
                { name: 'channel', wire: 'channel', source: 'json', codec: stringCodec },
                { name: 'method', wire: 'method', source: 'json', codec: stringCodec },
                { name: 'input', wire: 'input', source: 'json', codec: stringCodec },
            ],
            cancellation: { parameter: 'signal' },
            result: identity('matrix-studio#AdapterOutcome'),
        }],
};
//# sourceMappingURL=remote.js.map