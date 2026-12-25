'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { signup } from './model'
import type { SignupActions, SignupState } from './types'

export const useAdminSignup = create<SignupState, SignupActions>(signup, { actions: [manageActions] })
