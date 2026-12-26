import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import PrivacyPage from '@/services/app/page/privacy'

export const metadata: Metadata = buildMetadata({
  title: '개인정보 처리방침',
  description: '출시 알림 신청 정보의 이용 목적, 보관 기간과 삭제 방법을 안내합니다.',
  path: '/privacy',
})

export default function Page() {
  return <PrivacyPage />
}
