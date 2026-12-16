import type { BlogArticle } from './blog'
import type { CityLocation } from './locations'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  DEFAULT_OG_IMAGE,
  OPENING_HOURS,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from './site-config'

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildOrganizationAndWebsiteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absoluteUrl('/icon.svg'),
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        description:
          'Digital two-wheeler scrapping platform helping owners across India estimate scrap value and schedule responsible bike and scooter pickup and recycling.',
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: CONTACT_PHONE,
          email: CONTACT_EMAIL,
          contactType: 'customer service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          'Scrap your old, damaged or non-running motorcycle or scooter. Get a free estimated scrap value and request doorstep pickup.',
        inLanguage: 'en-IN',
        publisher: {
          '@id': ORGANIZATION_ID,
        },
      },
    ],
  }
}

export function buildBreadcrumbNode(items: BreadcrumbItem[], pagePath: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(pagePath)}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function buildFaqNode(faqs: Array<{ q: string; a: string }>, pagePath?: string) {
  return {
    '@type': 'FAQPage',
    ...(pagePath ? { '@id': `${absoluteUrl(pagePath)}#faq` } : {}),
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }
}

export function buildServiceNode({
  name,
  description,
  path,
  serviceType = 'Two-Wheeler Vehicle Scrapping',
}: {
  name: string
  description: string
  path: string
  serviceType?: string
}) {
  return {
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'Country', name: 'India' },
  }
}

export function buildHowToNode({
  name,
  description,
  path,
  steps,
}: {
  name: string
  description: string
  path: string
  steps: Array<{ name: string; text: string }>
}) {
  return {
    '@type': 'HowTo',
    '@id': `${absoluteUrl(path)}#howto`,
    name,
    description,
    step: steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  }
}

export function buildBlogPostingNode(article: BlogArticle) {
  const url = absoluteUrl(`/blog/${article.slug}`)
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
    },
    headline: article.title,
    description: article.excerpt,
    image: absoluteUrl(article.img),
    datePublished: article.publishDate,
    dateModified: article.modifiedDate,
    articleSection: article.category,
    inLanguage: 'en-IN',
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    url,
  }
}

export function buildLocalBusinessNode(city: CityLocation) {
  const url = absoluteUrl(`/locations/${city.slug}`)
  return {
    '@type': 'LocalBusiness',
    '@id': `${url}#localbusiness`,
    name: `${SITE_NAME} ${city.city}`,
    description: city.description,
    url,
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    telephone: CONTACT_PHONE,
    email: CONTACT_EMAIL,
    openingHours: OPENING_HOURS,
    parentOrganization: { '@id': ORGANIZATION_ID },
    areaServed: {
      '@type': 'City',
      name: city.city,
      containedInPlace: {
        '@type': 'State',
        name: city.state,
      },
    },
  }
}

export function buildWebPageGraph({
  path,
  name,
  description,
  type = 'WebPage',
  breadcrumbs,
  dateModified,
  extraNodes = [],
}: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage'
  breadcrumbs: BreadcrumbItem[]
  dateModified?: string
  extraNodes?: Array<Record<string, unknown>>
}) {
  const url = absoluteUrl(path)
  const breadcrumbNode = buildBreadcrumbNode(breadcrumbs, path)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORGANIZATION_ID },
        breadcrumb: { '@id': breadcrumbNode['@id'] },
        ...(dateModified ? { dateModified } : {}),
      },
      breadcrumbNode,
      ...extraNodes,
    ],
  }
}
