/**
 * WeChat and public-page reads go through this port.
 * The URL that carries an AppSecret is never copied into an error or a work file.
 */
export interface WxResponse {
    status: number;
    text: string;
}
export interface WxHttp {
    get(url: string): Promise<WxResponse>;
    postJson(url: string, body: unknown): Promise<WxResponse>;
    postForm(url: string, form: FormData): Promise<WxResponse>;
}
export declare function parseJson(text: string): unknown;
/** Uses the global fetch at call time so tests can replace it. */
export declare function createFetchHttp(): WxHttp;
//# sourceMappingURL=http.d.ts.map