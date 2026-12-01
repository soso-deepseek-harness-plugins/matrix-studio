/** 多媒体运营. Channels live beside this file; the shell does not import them. */

import type { Domain } from '../../shared/domain.js'

export const mediaModule = {
  id: 'media',
  enabled: true,
  stages: [],
  channels: ['wx', 'xhs'],
} as const satisfies Domain
