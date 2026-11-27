/** Channel capability boundary. Unimplemented methods return a typed unavailable result. */
export type AdapterMethod = 'installStatus' | 'loginStatus' | 'search' | 'read' | 'deliver';
export interface AdapterOutcome {
    status: string;
    reason?: string;
}
export interface ChannelAdapter {
    installStatus(): Promise<AdapterOutcome>;
    loginStatus(): Promise<AdapterOutcome>;
    search(query: string): Promise<AdapterOutcome>;
    read(sourceId: string): Promise<AdapterOutcome>;
    deliver(workId: string): Promise<AdapterOutcome>;
}
export declare function unavailable(reason?: string): AdapterOutcome;
//# sourceMappingURL=adapter.d.ts.map