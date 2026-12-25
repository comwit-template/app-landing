import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import PrivacyPage from '@/services/app/page/privacy'

export const metadata: Metadata = buildMetadata({
  title: '개인정보 처리방침',
  description: '출시 알림을 신청할 때 받는 정보와 지우는 날을 알려 드려요.',
  path: '/privacy',
})

export default function Page() {
  return <PrivacyPage />
}
