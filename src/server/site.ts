import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { today, type SiteContent } from '@/lib/site'
import { signupRepository, siteRepository } from '@/server/repository'

/** 확인하고 취소하는 열쇠. DB에는 되돌릴 수 없는 값만 남긴다. */
export const newSignupToken = () => randomBytes(24).toString('base64url')
export const hashSignupToken = (token: string) => createHash('sha256').update(token).digest('hex')

/**
 * 사이트 내용을 읽으면서, 약속한 날이 지났으면 출시 알림 신청을 모두 지운다.
 * 사이트나 관리자를 누가 열기만 해도 지워지므로 따로 예약 작업을 두지 않는다.
 */
export async function openSite(): Promise<SiteContent | null> {
  const content = await siteRepository.find()
  if (content && today() > content.notify.deleteAfter) await signupRepository.removeAll()
  return content
}
