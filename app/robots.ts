import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
  const privateDisallow = ['/admin/', '/api/']

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: privateDisallow,
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: privateDisallow,
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
        disallow: privateDisallow,
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
        disallow: privateDisallow,
      },
      {
        userAgent: 'Claude-SearchBot',
        allow: '/',
        disallow: privateDisallow,
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
        disallow: privateDisallow,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
