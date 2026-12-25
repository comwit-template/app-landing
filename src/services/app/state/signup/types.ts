import type { SignupInput, SignupView } from '@/lib/site'

export type SignupState = {
  /** 이미 한 신청. 다시 열면 여기부터 보인다. */
  sent: SignupView | null
  /** 이 브라우저에 남은 신청을 찾아봤는지. */
  isReady: boolean
  isEditing: boolean
  /** 방금 신청했는지. 결과로 초점을 옮긴다. */
  isFresh: boolean
  isSending: boolean
  error: string | null
  /** 다른 기기에서도 확인하고 취소할 수 있는 주소의 열쇠. */
  token: string | null
}
export type SignupActions = {
  /** 이 브라우저나 주소에 남은 열쇠로 신청을 찾는다. */
  open(): Promise<void>
  edit(on: boolean): void
  send(input: SignupInput): Promise<void>
  withdraw(): Promise<void>
}
