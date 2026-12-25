import { resolveActions } from '@/lib/utils'

export * from './types'

import { find } from './actions/find'
import { send } from './actions/send'
import { withdraw } from './actions/withdraw'

export const signup = resolveActions({ find, send, withdraw })
