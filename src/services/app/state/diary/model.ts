import { model } from '@comwit/state'
import type { DiaryState } from './types'

export const diary = model<DiaryState>({ written: {}, isReady: false })
