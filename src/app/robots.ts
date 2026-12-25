import type { MetadataRoute } from 'next'
import { config } from '@/server/config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    ...(config.SITE_URL ? { sitemap: `${config.SITE_URL}/sitemap.xml` } : {}),
  }
}
