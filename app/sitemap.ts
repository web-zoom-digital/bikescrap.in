import type { MetadataRoute } from 'next'
import { BLOG_ARTICLES_LIST } from '@/lib/blog'
import { LOCATIONS_LIST } from '@/lib/locations'
import {
  STATIC_CONTENT_LAST_MODIFIED,
  STATIC_INDEXABLE_ROUTES,
  absoluteUrl,
} from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticLastMod = new Date(STATIC_CONTENT_LAST_MODIFIED)

  const staticPages: MetadataRoute.Sitemap = STATIC_INDEXABLE_ROUTES.map(
    (route) => ({
      url: absoluteUrl(route.path),
      lastModified: staticLastMod,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })
  )

  const cityPages: MetadataRoute.Sitemap = LOCATIONS_LIST.map((city) => ({
    url: absoluteUrl(`/locations/${city.slug}`),
    lastModified: new Date(city.lastModified),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const blogPages: MetadataRoute.Sitemap = BLOG_ARTICLES_LIST.map((article) => ({
    url: absoluteUrl(`/blog/${article.slug}`),
    lastModified: new Date(article.modifiedDate),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticPages, ...cityPages, ...blogPages]
}
