'use client'

export * from './types'

import { create } from '@comwit/state'
import { writeActions } from './actions/write'
import { signup } from './model'
import type { SignupActions, SignupState } from './types'

export const useSignup = create<SignupState, SignupActions>(signup, { actions: [writeActions] })
