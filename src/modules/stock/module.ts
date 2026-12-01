/** 股票. Registered only; the catalog can still hide this entry. */

import type { Domain } from '../../shared/domain.js'

export const stockModule = {
  id: 'stock',
  enabled: false,
  stages: [],
  channels: [],
} as const satisfies Domain
