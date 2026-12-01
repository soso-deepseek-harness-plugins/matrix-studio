/** 电商. Station names stay on the module. Creating a work stays closed. */

import type { Domain } from '../../shared/domain.js'

export const commerceModule = {
  id: 'commerce',
  enabled: false,
  stages: [
    'stageCommercePool',
    'stageCommerceScreen',
    'stageCommerceComments',
    'stageCommerceDecision',
    'stageCommerceListing',
    'stageCommerceImages',
  ],
  channels: [],
} as const satisfies Domain
