import type { SignupInput, SignupView } from '@/lib/site'

export interface SignupAPI {
  /** 출시 알림을 신청한다. 열쇠가 있으면 그 신청을 고친다. 돌려받은 열쇠로 다시 열고 취소한다. */
  send: (input: SignupInput, token: string | null) => Promise<{ token: string }>
  /** 열쇠에 맞는 신청. 취소했거나 없으면 null. */
  find: (token: string) => Promise<SignupView | null>
  /** 신청과 이메일을 완전히 지운다. */
  withdraw: (token: string) => Promise<void>
}
