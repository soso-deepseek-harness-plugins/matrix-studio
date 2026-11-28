/**
 * Creation canvas. The note is a pure rendering of the work's blocks.
 * A patch stays beside its block until the user accepts or rejects it.
 */
import { type ReactNode } from 'react';
import { type AcceptOutcome, type Selection, type TurnResult } from '../shared/patch.js';
import type { Patch, Work } from '../shared/work.js';
import type { StudioKey } from './locales.js';
type Translate = (key: StudioKey, params?: Record<string, unknown>) => string;
export declare function CreationCanvas({ t, work, title, actions, completeTurn, onAccept, }: {
    t: Translate;
    work: Work;
    title: string;
    actions: ReactNode;
    completeTurn: (workId: string, text: string, selection: Selection | undefined) => Promise<TurnResult>;
    onAccept: (patch: Patch) => Promise<AcceptOutcome>;
}): ReactNode;
export {};
//# sourceMappingURL=canvas.d.ts.map