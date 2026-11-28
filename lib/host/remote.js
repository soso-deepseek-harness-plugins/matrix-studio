var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { WorkStoreError } from '../shared/work.js';
import { dispatchAdapter } from './adapters.js';
import { profileDirectory, worksDirectory } from './profile.js';
import { ensureSecretStore } from './secrets.js';
import { WorkStore } from './store.js';
function configuredProfile(config) {
    if (config === null || typeof config !== 'object')
        return undefined;
    const dir = config.profileDir;
    return typeof dir === 'string' && dir.length > 0 ? dir : undefined;
}
function asChannel(value) {
    if (value === 'xhs' || value === 'wx')
        return value;
    throw new WorkStoreError('invalid channel');
}
let StudioRemote = (() => {
    let _classSuper = TypertRemoteService;
    let _instanceExtraInitializers = [];
    let _listWorks_decorators;
    let _createWork_decorators;
    let _addEvidence_decorators;
    let _renameWork_decorators;
    let _deleteWork_decorators;
    let _callAdapter_decorators;
    return class StudioRemote extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _listWorks_decorators = [Remote];
            _createWork_decorators = [Remote];
            _addEvidence_decorators = [Remote];
            _renameWork_decorators = [Remote];
            _deleteWork_decorators = [Remote];
            _callAdapter_decorators = [Remote];
            __esDecorate(this, null, _listWorks_decorators, { kind: "method", name: "listWorks", static: false, private: false, access: { has: obj => "listWorks" in obj, get: obj => obj.listWorks }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _createWork_decorators, { kind: "method", name: "createWork", static: false, private: false, access: { has: obj => "createWork" in obj, get: obj => obj.createWork }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _addEvidence_decorators, { kind: "method", name: "addEvidence", static: false, private: false, access: { has: obj => "addEvidence" in obj, get: obj => obj.addEvidence }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _renameWork_decorators, { kind: "method", name: "renameWork", static: false, private: false, access: { has: obj => "renameWork" in obj, get: obj => obj.renameWork }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _deleteWork_decorators, { kind: "method", name: "deleteWork", static: false, private: false, access: { has: obj => "deleteWork" in obj, get: obj => obj.deleteWork }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _callAdapter_decorators, { kind: "method", name: "callAdapter", static: false, private: false, access: { has: obj => "callAdapter" in obj, get: obj => obj.callAdapter }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        store = __runInitializers(this, _instanceExtraInitializers);
        profileDir;
        constructor(ctx, config) {
            super(ctx, 'studio');
            this.profileDir = configuredProfile(config) ?? profileDirectory(ctx);
            this.store = new WorkStore(this.profileDir === undefined ? undefined : worksDirectory(this.profileDir));
            if (this.profileDir !== undefined) {
                void ensureSecretStore(this.profileDir).catch(() => undefined);
            }
        }
        async listWorks() {
            return this.store.list();
        }
        async createWork(channel) {
            return this.store.create(asChannel(channel));
        }
        async addEvidence(workId, evidence) {
            return this.store.addEvidence(workId, evidence);
        }
        async renameWork(workId, title) {
            return this.store.rename(workId, title);
        }
        async deleteWork(workId) {
            await this.store.remove(workId);
            return workId;
        }
        async callAdapter(channel, method, input) {
            return dispatchAdapter(channel, method, input);
        }
    };
})();
export { StudioRemote };
//# sourceMappingURL=remote.js.map