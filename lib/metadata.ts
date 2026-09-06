import { Metadata } from 'next'
import { getBaseUrl } from './utils'

const SITE_URL = getBaseUrl()
const SITE_NAME = 'BikeScrap'
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

interface MetaOptions {
  title: string
  description: string
  canonical?: string
  ogImage?: string
  robots?: string
  keywords?: string[]
}

export function generateMetadata({
  title,
  description,
  canonical,
  ogImage,
  robots = 'index, follow',
  keywords = [],
}: MetaOptions): Metadata {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
  const url = canonical || SITE_URL

  return {
    title: fullTitle,
    description,
    keywords: [
      'bike scrap',
      'bike scrapping',
      'old bike scrap',
      'motorcycle scrap',
      'scooter scrap',
      'two wheeler scrap',
      'bike scrap value',
      'scrap bike pickup',
      ...keywords,
    ],
    robots,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: 'website',
      images: [
        {
          url: ogImage || DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage || DEFAULT_OG_IMAGE],
    },
  }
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
    title: 'Bike Scrap Value — How Is Your Old Bike Worth for Scrap?',
    description:
      'Understand how bike scrap value is calculated. Learn what factors affect your old motorcycle or scooter scrap price. Use our free calculator.',
  },
  bikeScrapProcess: {
    title: 'Bike Scrap Process — Step-by-Step Guide',
    description:
      'Learn how the bike scrapping process works: submit details, get estimate, request pickup, inspection, payment, and documentation.',
  },
  howItWorks: {
    title: 'How Bike Scrapping Works — Simple & Transparent',
    description:
      'Understand how BikeScrap works in simple steps. From submitting your bike details to pickup and recycling.',
  },
  documents: {
    title: 'Documents Required for Bike Scrapping',
    description:
      'Learn what documents are commonly needed when scrapping a bike or motorcycle. Registration certificate, ID proof and more.',
  },
  locations: {
    title: 'Bike Scrap Service Locations — Cities We Serve',
    description:
      'Check if BikeScrap operates in your city. Bike scrap pickup available in Dehradun, Delhi, Haridwar, Noida and other major Indian cities.',
  },
  faq: {
    title: 'Bike Scrap FAQs — Common Questions Answered',
    description:
      'Frequently asked questions about bike scrapping, scrap value, pickup, documents, and the recycling process.',
  },
  blog: {
    title: 'Bike Scrap Blog — Guides, Tips & Resources',
    description:
      'Read helpful articles about bike scrapping, scrap value calculation, RTO processes, and responsible two-wheeler recycling.',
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
