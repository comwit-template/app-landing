import type { Metadata } from 'next'
import { connection } from 'next/server'
import { buildMetadata } from '@/lib/seo'
import { today } from '@/lib/site'
import HomePage from '@/services/app/page/home'
import { siteApi } from '@/services/app/state/source'

/** 검색과 메신저에 나오는 제목과 사진도 관리자에서 고친 것을 따른다. */
export async function generateMetadata(): Promise<Metadata> {
  await connection()
  const content = await siteApi.find()
  if (!content) return buildMetadata({ path: '/' })
  const { title, description, image } = content.share
  return {
    ...buildMetadata({ title, description, path: '/', ogImage: image }),
    title: { absolute: title },
  }
}

export default async function Page() {
  // 휴대폰 화면의 날짜는 요청할 때의 한국 날짜다.
  await connection()
  return <HomePage today={today()} />
}
