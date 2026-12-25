import type { Query } from '@comwit/state'
import type { SignupItem, SignupList } from '@/services/admin/api/signup'

export type { SignupItem, SignupSummary } from '@/services/admin/api/signup'

export type SignupArgs = { marketing: boolean | null; page: number }
export type SignupState = {
  list: Query<SignupList, SignupArgs>
  marketing: boolean | null
  page: number
  isSaving: boolean
}
export type SignupActions = {
  filter(marketing: boolean | null): void
  setPage(page: number): void
  remove(item: SignupItem): Promise<void>
  /** 신청 전체를 CSV 파일로 받는다. */
  download(): Promise<void>
}
