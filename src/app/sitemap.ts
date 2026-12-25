import type { MetadataRoute } from 'next'
import { config } from '@/server/config'

/** 검색에 나오는 화면. 관리자 주소는 넣지 않는다. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = config.SITE_URL ?? 'http://localhost:3000'
  return ['', '/privacy'].map((path) => ({ url: `${base}${path}` }))
}
