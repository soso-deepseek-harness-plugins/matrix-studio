/** 办公. Station names stay on the module. Creating a work stays closed. */

import type { Domain } from '../../shared/domain.js'

export const officeModule = {
  id: 'office',
  enabled: false,
  stages: [
    'stageOfficeInbox',
    'stageOfficePoints',
    'stageOfficeDraft',
    'stageOfficeDeck',
    'stageOfficeExport',
  ],
  channels: [],
} as const satisfies Domain
