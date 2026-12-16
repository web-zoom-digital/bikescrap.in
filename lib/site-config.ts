export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://bikescrap.com'
).replace(/\/+$/, '')

export const SITE_NAME = 'BikeScrap'
export const SITE_DOMAIN = 'bikescrap.com'
export const SITE_LOCALE = 'en_IN'
export const CONTACT_EMAIL = 'contact@bikescrap.com'
export const CONTACT_PHONE = '+91-9319883351'
export const CONTACT_PHONE_RAW = '919319883351'
export const WHATSAPP_URL = 'https://wa.me/919319883351'
export const OPENING_HOURS = 'Mo-Sa 09:00-18:00'
export const DEFAULT_OG_IMAGE = '/images/bikescrap-pickup-service.jpg'
export const DEFAULT_OG_ALT =
  'BikeScrap two-wheeler scrapping and doorstep pickup service in India'
export const STATIC_CONTENT_LAST_MODIFIED = '2026-12-16'

/**
 * Returns a normalized absolute canonical URL without a trailing slash (except root).
 */
export function absoluteUrl(path: string = '/'): string {
  if (!path || path === '/') return SITE_URL
  if (/^https?:\/\//i.test(path)) return path.replace(/\/+$/, '')
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`
}

export const STATIC_INDEXABLE_ROUTES: Array<{
  path: string
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority: number
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/bike-scrap', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/bike-scrap-value', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/scrap-rate', changeFrequency: 'daily', priority: 0.9 },
  { path: '/bike-scrap-process', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/how-it-works', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/documents-required', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/locations', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.3 },
]
