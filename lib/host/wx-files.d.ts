import { type WxDraftSettings } from '../modules/media/channels/wx/settings.js';
export declare function readWxSettings(profileDir: string): Promise<WxDraftSettings>;
export declare function writeWxSettings(profileDir: string, settings: WxDraftSettings): Promise<void>;
export declare function readBoardCache(profileDir: string): Promise<unknown>;
export declare function writeBoardCache(profileDir: string, value: unknown): Promise<void>;
//# sourceMappingURL=wx-files.d.ts.map