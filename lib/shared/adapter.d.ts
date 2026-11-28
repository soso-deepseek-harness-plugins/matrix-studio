/** Channel capability boundary. Unimplemented methods return a typed unavailable result. */
import type { Work } from './work.js';
export type AdapterMethod = 'installStatus' | 'loginStatus' | 'search' | 'read' | 'deliver' | 'install' | 'startLogin' | 'logout';
/** CLI failures the pages know how to explain. The raw process text is not one of them. */
export type AdapterFailure = 'not-installed' | 'logged-out' | 'captcha' | 'failed';
export type PublishState = 'ready' | 'confirmed' | 'submitted_unconfirmed' | 'failed';
/**
 * One search hit the page can show or keep.
 * `token` is held only so a follow-up read can run. It is not an evidence field.
 */
export interface AdapterNote {
    id: string;
    title: string;
    source: string;
    excerpt: string;
    likes?: number;
    collects?: number;
    comments?: number;
    /** Publish time of a public article. This is not a credential. */
    publishedAt?: string;
    token?: string;
}
export interface AdapterOutcome {
    status: string;
    reason?: string;
    failure?: AdapterFailure;
    /** Named runtime the install step could not find, such as Python or npx. */
    runtime?: string;
    installed?: boolean;
    loggedIn?: boolean;
    nickname?: string;
    notes?: AdapterNote[];
    /** Image the config page can paint. This is not written onto a work. */
    qrImage?: string;
    publish?: PublishState;
    title?: string;
    body?: string;
    /** Work after a delivery step has stored the next status. */
    work?: Work;
    /** Masked AppID. The raw id is not returned. */
    appIdMask?: string;
    /** Masked AppSecret. Only the last four characters are visible. */
    secretMask?: string;
    /** Short platform text for an unrecognized error. Secrets are not included. */
    detail?: string;
}
export interface ChannelAdapter {
    installStatus(): Promise<AdapterOutcome>;
    loginStatus(): Promise<AdapterOutcome>;
    search(query: string): Promise<AdapterOutcome>;
    read(sourceId: string): Promise<AdapterOutcome>;
    deliver(payload: string): Promise<AdapterOutcome>;
    install(): Promise<AdapterOutcome>;
    startLogin(action?: string): Promise<AdapterOutcome>;
    logout(): Promise<AdapterOutcome>;
}
export declare function unavailable(reason?: string): AdapterOutcome;
//# sourceMappingURL=adapter.d.ts.map