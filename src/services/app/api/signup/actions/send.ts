'use server'

import { isOn, signupSchema, signupToken, today, type SignupInput } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { signupRepository } from '@/server/repository'
import { hashSignupToken, newSignupToken, openSite } from '@/server/site'

const HOUR = 60 * 60 * 1000
/** 소식을 올린 직후에도 넉넉하고, 장난으로 채우기에는 모자란 수. */
const NEW_PER_HOUR = 1000

async function _send(input: SignupInput, token: string | null): Promise<{ token: string }> {
  const parsed = signupSchema.safeParse(input)
  if (!parsed.success) throw new ActionError('입력한 내용을 다시 확인해 주세요.')
  const content = await openSite()
  if (!content || !isOn(content, 'notify')) throw new ActionError('지금은 출시 알림 신청을 받지 않습니다.')
  if (today() > content.notify.until) throw new ActionError('출시 알림 신청을 마감했습니다.')

  // 가진 열쇠가 실제 신청과 맞을 때만 고친다. 지워진 신청이면 새 열쇠를 준다.
  if (token && signupToken.safeParse(token).success) {
    const hash = hashSignupToken(token)
    if (await signupRepository.findByToken(hash)) {
      await signupRepository.save(hash, parsed.data)
      return { token }
    }
  }
  if ((await signupRepository.countSince(new Date(Date.now() - HOUR))) >= NEW_PER_HOUR)
    throw new ActionError('신청이 많아 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.')
  const created = newSignupToken()
  await signupRepository.save(hashSignupToken(created), parsed.data)
  return { token: created }
}

export const send = createAction(_send)
