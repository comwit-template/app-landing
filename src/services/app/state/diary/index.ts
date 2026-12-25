'use client'

export * from './types'

import { create } from '@comwit/state'
import { writeActions } from './actions/write'
import { diary } from './model'
import type { DiaryActions, DiaryState } from './types'

export const useDiary = create<DiaryState, DiaryActions>(diary, { actions: [writeActions] })
