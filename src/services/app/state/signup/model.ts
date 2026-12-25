import { model } from '@comwit/state'
import type { SignupState } from './types'

export const signup = model<SignupState>({
  sent: null,
  isReady: false,
  isEditing: false,
  isFresh: false,
  isSending: false,
  error: null,
  token: null,
})
