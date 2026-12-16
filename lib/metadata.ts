import type { Metadata } from 'next'
import {
  DEFAULT_OG_ALT,
  DEFAULT_OG_IMAGE,
  SITE_LOCALE,
  SITE_NAME,
  absoluteUrl,
} from './site-config'

export interface PageMetadataOptions {
  title: string
  description: string
  path?: string
  canonical?: string
  ogImage?: string
  ogImageAlt?: string
  keywords?: string[]
  noIndex?: boolean
  robots?: string
  absoluteTitle?: boolean
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
}

const DEFAULT_KEYWORDS = [
  'bike scrap',
  'bike scrapping',
  'old bike scrap',
  'motorcycle scrap',
  'scooter scrap',
  'two wheeler scrap',
  'bike scrap value',
  'scrap bike pickup',
]

export function createPageMetadata({
  title,
  description,
  path = '/',
  canonical,
  ogImage,
  ogImageAlt,
  keywords = [],
  noIndex = false,
  robots,
  absoluteTitle = false,
  type = 'website',
  publishedTime,
  modifiedTime,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = canonical ? absoluteUrl(canonical) : absoluteUrl(path)
  const resolvedImage = ogImage
    ? absoluteUrl(ogImage)
    : absoluteUrl(DEFAULT_OG_IMAGE)
  const resolvedAlt = ogImageAlt || (absoluteTitle ? title : `${title} | ${SITE_NAME}`)
  const socialTitle = absoluteTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`

  const shouldNoIndex =
    noIndex || (typeof robots === 'string' && robots.toLowerCase().includes('noindex'))

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: Array.from(new Set([...DEFAULT_KEYWORDS, ...keywords])),
    robots: shouldNoIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: SITE_LOCALE,
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [resolvedImage],
    },
  }
}

// Backwards-compatible alias
export function generateMetadata(options: PageMetadataOptions): Metadata {
  return createPageMetadata(options)
}

export const defaultMeta = {
  home: {
    title: 'BikeScrap — Scrap Your Old Bike. Get a Fair Estimate.',
    description:
      'BikeScrap helps you get an estimated scrap value for your old, damaged or non-running bike or scooter. Book a pickup and recycle responsibly.',
  },
  bikeScrap: {
    title: 'Bike Scrapping Service — Old & Damaged Bike Scrap',
    description:
      'Comprehensive bike scrapping service for old, damaged, non-running and accident-damaged motorcycles and scooters. Get your estimated scrap value today.',
  },
  bikeScrapValue: {
    title: 'Bike Scrap Value — How Much Is Your Old Bike Worth?',
    description:
      'Understand how bike scrap value is calculated. Learn what factors affect your motorcycle or scooter scrap price and use our free calculator.',
  },
  bikeScrapProcess: {
    title: 'Bike Scrap Process — Step-by-Step Guide',
    description:
      'A clear step-by-step overview of how bike scrapping works: submit details, get an estimate, request pickup, inspection, and responsible recycling.',
  },
  howItWorks: {
    title: 'How Bike Scrapping Works — Simple 6-Step Guide',
    description:
      'Understand how BikeScrap works in simple steps. From submitting your bike details to pickup and recycling.',
  },
  documentsRequired: {
    title: 'Documents Required for Bike Scrapping in India',
    description:
      'Find out what documents are typically needed when scrapping an old bike or scooter in India. RC, ID proof, NOC and more.',
  },
  locations: {
    title: 'Bike Scrap Service Locations — Cities We Serve',
    description:
      'Check if BikeScrap operates in your city. Bike scrap pickup available in Dehradun, Delhi, Haridwar, Noida and other major Indian cities.',
  },
  faq: {
    title: 'Bike Scrap FAQs — Common Questions Answered',
    description:
      'Frequently asked questions about bike scrapping, scrap value estimation, pickup, documents required, and recycling.',
  },
  blog: {
    title: 'Bike Scrap Blog — Guides, Tips & Resources',
    description:
      'Read informative articles about bike scrapping, valuation, RTO processes, and responsible two-wheeler recycling.',
  },
  about: {
    title: 'About BikeScrap — Our Mission & Approach',
    description:
      'BikeScrap is a focused digital platform helping bike owners scrap their old, damaged or non-running two-wheelers responsibly.',
  },
  contact: {
    title: 'Contact BikeScrap — Get in Touch',
    description:
      'Contact BikeScrap for questions about bike scrapping, pickup, scrap value or to request a callback.',
  },
}
