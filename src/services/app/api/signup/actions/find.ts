'use server'

import { signupToken, type SignupView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { signupRepository } from '@/server/repository'
import { hashSignupToken } from '@/server/site'

async function _find(token: string): Promise<SignupView | null> {
  if (!signupToken.safeParse(token).success) return null
  const found = await signupRepository.findByToken(hashSignupToken(token))
  if (!found) return null
  const { email, device, marketing } = found
  return { email, device, marketing }
}

export const find = createAction(_find)
