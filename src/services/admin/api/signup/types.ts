import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminSignupAPI {
  findAll: (filter: SignupFilter, pageable: PageRequest) => Promise<SignupList>
  /** 신청과 이메일을 완전히 지운다. */
  remove: (id: string) => Promise<void>
  /** 엑셀에서 바로 열리는 CSV. 모든 신청이 들어간다. */
  exportCsv: () => Promise<string>
}

/** null 이면 모두, true 면 광고 수신에 동의한 신청만. */
export type SignupFilter = { marketing: boolean | null }
export type SignupItem = {
  id: string
  email: string
  /** 아이폰, 안드로이드 */
  deviceLabel: string
  marketing: boolean
  /** 3시간 전 */
  updatedLabel: string
}
export type SignupSummary = {
  total: number
  marketing: number
  devices: { label: string; total: number }[]
  /** 신청을 받는 마지막 날과 모두 지우는 날. */
  until: string
  deleteAfter: string
}
export type SignupList = Pageable<SignupItem> & { summary: SignupSummary }
