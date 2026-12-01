/**
 * Catalog and workspace the studio last showed.
 * The first visit opens 多媒体运营 / 公众号 / 创作. A later visit, including a
 * refresh, reads this record back. A record that cannot be read falls back to
 * that same first visit.
 */
import { type ChannelId, type DomainId, type PageId } from '../shared/domain.js';
import { type WorkStatus } from '../shared/work.js';
export declare const STUDIO_VIEW_KEY = "matrix-studio:view";
/** Where the workspace is. A channel node carries a page; a stage node does not. */
export interface StudioSpace {
    domain: DomainId;
    channel?: ChannelId;
    stage?: string;
    page?: PageId;
}
export interface StudioView {
    space: StudioSpace;
    openDomains: readonly DomainId[];
    openChannels: readonly ChannelId[];
    lastPage: Partial<Record<ChannelId, PageId>>;
    canvasOpen: boolean;
    selectedId?: string;
    statusFilter?: WorkStatus;
    /** Official account selected in the header. Shared by config, create, and the board. */
    wxAccountId?: string;
}
export declare function defaultStudioView(): StudioView;
export declare function readStudioView(): StudioView;
export declare function writeStudioView(view: StudioView): void;
/**
 * Browser localStorage when it can be written. A runtime without one, including
 * this repo's test window, keeps the same record in memory for the page.
 */
export declare function studioStorage(): Storage;
//# sourceMappingURL=view-state.d.ts.map