/**
 * Data board. Figures come from the WeChat adapter.
 * The page does not publish, and it does not show payment.
 */
import { type ReactNode } from 'react';
import type { StudioApi } from './api.js';
import type { StudioKey } from './locales.js';
type Translate = (key: StudioKey, params?: Record<string, unknown>) => string;
export declare function BoardPage({ t, api, accountId, accountLabel, }: {
    t: Translate;
    api: StudioApi;
    accountId?: string;
    accountLabel?: string;
}): ReactNode;
export {};
//# sourceMappingURL=board.d.ts.map