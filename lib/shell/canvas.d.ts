/**
 * Creation canvas. The note is a pure rendering of the work's blocks.
 * A patch stays beside its block until the user accepts or rejects it.
 */
import { type ReactNode } from 'react';
import { type AcceptOutcome, type Selection, type TurnResult } from '../shared/patch.js';
import type { Patch, Work } from '../shared/work.js';
import type { StudioKey } from './locales.js';
type Translate = (key: StudioKey, params?: Record<string, unknown>) => string;
export interface PublishControls {
    account?: string;
    notice?: string;
    blocked?: 'logged-out' | 'captcha' | 'not-installed';
    onFill: () => void;
    onSubmit: () => void;
    onOpenConfig: () => void;
}
export interface CoverUpload {
    filename: string;
    mime: string;
    base64: string;
}
export interface WxDraftControls {
    available: boolean;
    notice?: string;
    /** Channel default, shown as the placeholder when this article has no link of its own. */
    defaultSourceUrl?: string;
    onOpenConfig: () => void;
    onWrite: (cover: CoverUpload, sourceUrl: string) => void;
}
export declare function CreationCanvas({ t, work, title, actions, completeTurn, onAccept, publish, wxDraft, }: {
    t: Translate;
    work: Work;
    title: string;
    actions: ReactNode;
    completeTurn: (workId: string, text: string, selection: Selection | undefined) => Promise<TurnResult>;
    onAccept: (patch: Patch) => Promise<AcceptOutcome>;
    publish?: PublishControls;
    wxDraft?: WxDraftControls;
}): ReactNode;
export {};
//# sourceMappingURL=canvas.d.ts.map