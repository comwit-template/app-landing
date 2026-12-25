'use server'

import { signupToken } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { signupRepository } from '@/server/repository'
import { hashSignupToken } from '@/server/site'

async function _withdraw(token: string): Promise<void> {
  if (signupToken.safeParse(token).success)
    await signupRepository.removeByToken(hashSignupToken(token))
}

export const withdraw = createAction(_withdraw)
