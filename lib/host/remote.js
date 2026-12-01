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
import { migrateWxAccounts } from './wx-migrate.js';
import { dispatchAdapter, invokeAdapter } from './adapters.js';
import { wxAdapterFor } from './wx.js';
import { publishXhs } from './xhs-publish.js';
import { profileDirectory, worksDirectory } from './profile.js';
import { ensureSecretStore } from './secrets.js';
import { openSession, registerPatchTool } from './session.js';
import { readWork, WorkStore } from './store.js';
import { turnFromPayload, unavailableTurn } from './turn.js';
function configuredProfile(config) {
    if (config === null || typeof config !== 'object')
        return undefined;
    const dir = config.profileDir;
    return typeof dir === 'string' && dir.length > 0 ? dir : undefined;
}
function decodePayload(payload) {
    try {
        return JSON.parse(payload);
    }
    catch {
        return payload;
    }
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
    let _ensureSession_decorators;
    let _addEvidence_decorators;
    let _renameWork_decorators;
    let _deleteWork_decorators;
    let _acceptPatch_decorators;
    let _completeTurn_decorators;
    let _interpretTurn_decorators;
    let _callAdapter_decorators;
    return class StudioRemote extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _listWorks_decorators = [Remote];
            _createWork_decorators = [Remote];
            _ensureSession_decorators = [Remote];
            _addEvidence_decorators = [Remote];
            _renameWork_decorators = [Remote];
            _deleteWork_decorators = [Remote];
            _acceptPatch_decorators = [Remote];
            _completeTurn_decorators = [Remote];
            _interpretTurn_decorators = [Remote];
            _callAdapter_decorators = [Remote];
            __esDecorate(this, null, _listWorks_decorators, { kind: "method", name: "listWorks", static: false, private: false, access: { has: obj => "listWorks" in obj, get: obj => obj.listWorks }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _createWork_decorators, { kind: "method", name: "createWork", static: false, private: false, access: { has: obj => "createWork" in obj, get: obj => obj.createWork }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _ensureSession_decorators, { kind: "method", name: "ensureSession", static: false, private: false, access: { has: obj => "ensureSession" in obj, get: obj => obj.ensureSession }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _addEvidence_decorators, { kind: "method", name: "addEvidence", static: false, private: false, access: { has: obj => "addEvidence" in obj, get: obj => obj.addEvidence }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _renameWork_decorators, { kind: "method", name: "renameWork", static: false, private: false, access: { has: obj => "renameWork" in obj, get: obj => obj.renameWork }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _deleteWork_decorators, { kind: "method", name: "deleteWork", static: false, private: false, access: { has: obj => "deleteWork" in obj, get: obj => obj.deleteWork }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _acceptPatch_decorators, { kind: "method", name: "acceptPatch", static: false, private: false, access: { has: obj => "acceptPatch" in obj, get: obj => obj.acceptPatch }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _completeTurn_decorators, { kind: "method", name: "completeTurn", static: false, private: false, access: { has: obj => "completeTurn" in obj, get: obj => obj.completeTurn }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _interpretTurn_decorators, { kind: "method", name: "interpretTurn", static: false, private: false, access: { has: obj => "interpretTurn" in obj, get: obj => obj.interpretTurn }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _callAdapter_decorators, { kind: "method", name: "callAdapter", static: false, private: false, access: { has: obj => "callAdapter" in obj, get: obj => obj.callAdapter }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        store = __runInitializers(this, _instanceExtraInitializers);
        profileDir;
        /** True when 提出块编辑 was installed on a host tool registry. */
        patchToolRegistered;
        constructor(ctx, config) {
            super(ctx, 'studio');
            this.profileDir = configuredProfile(config) ?? profileDirectory(ctx);
            this.store = new WorkStore(this.profileDir === undefined ? undefined : worksDirectory(this.profileDir));
            this.patchToolRegistered = registerPatchTool(ctx);
            if (this.profileDir !== undefined) {
                void ensureSecretStore(this.profileDir).catch(() => undefined);
            }
        }
        async listWorks() {
            const roster = await this.prepareAccounts();
            const listed = await this.store.list();
            if (roster === undefined || !roster.worksMigrated)
                return listed;
            const known = new Set(roster.accounts.map(account => account.id));
            const works = [];
            const errors = [...listed.errors];
            for (const work of listed.works) {
                if (work.channel === 'wx' && (work.accountId === undefined || !known.has(work.accountId))) {
                    errors.push({ id: work.id, message: 'invalid account' });
                    continue;
                }
                works.push(work);
            }
            return { works, errors };
        }
        async createWork(channel, accountId = '') {
            const sessionId = openSession(this.ctx);
            const id = accountId.trim();
            const account = id.length > 0 ? id : undefined;
            if (channel === 'wx' && this.profileDir !== undefined) {
                const roster = await this.prepareAccounts();
                const known = roster?.accounts.some(item => item.id === account) === true;
                if (account !== undefined && !known)
                    throw new WorkStoreError('invalid account');
                if (account === undefined && roster !== undefined && roster.worksMigrated && roster.accounts.length > 0) {
                    throw new WorkStoreError('invalid account');
                }
            }
            const work = await this.store.create(asChannel(channel), channel === 'wx' ? account : undefined);
            return this.store.attachSession(work.id, sessionId);
        }
        /** Migrate a version 1 official-account pair before the roster is read. */
        async prepareAccounts() {
            if (this.profileDir === undefined)
                return undefined;
            return migrateWxAccounts(this.profileDir, this.store.worksDir);
        }
        /**
         * Bind a session onto a work that was saved before binding existed.
         * A work that already has an id is returned unchanged, so a restart does not mint a replacement log.
         */
        async ensureSession(workId) {
            if (this.store.worksDir === undefined)
                throw new WorkStoreError('no-profile');
            const current = await readWork(this.store.worksDir, workId);
            if (current.sessionId !== undefined)
                return current;
            return this.store.attachSession(workId, openSession(this.ctx));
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
        async acceptPatch(workId, patch) {
            return this.store.accept(workId, patch);
        }
        /**
         * The host can open an empty session log, but this package has no path that
         * submits a turn on a work's own session. The draft is left untouched.
         */
        async completeTurn(workId, text, selection) {
            void workId;
            void text;
            void selection;
            return unavailableTurn();
        }
        /**
         * Parse a patch payload that was already produced.
         * This is the path used when no tool registry was present. It does not submit a turn.
         */
        async interpretTurn(payload) {
            return turnFromPayload(decodePayload(payload));
        }
        async callAdapter(channel, method, input) {
            if (channel === 'xhs' && method === 'deliver')
                return publishXhs(this.store, input);
            if (channel === 'wx')
                return invokeAdapter(wxAdapterFor(this.profileDir, this.store), method, input);
            return dispatchAdapter(channel, method, input);
        }
    };
})();
export { StudioRemote };
//# sourceMappingURL=remote.js.map