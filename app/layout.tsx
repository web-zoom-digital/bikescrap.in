import type { Metadata, Viewport } from 'next'
import { Inter, Outfit } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import FloatingCTA from '@/components/FloatingCTA'
import AnalyticsScripts from '@/components/AnalyticsScripts'
import JsonLd from '@/components/JsonLd'
import { buildOrganizationAndWebsiteGraph } from '@/lib/schema'
import {
  DEFAULT_OG_ALT,
  DEFAULT_OG_IMAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from '@/lib/site-config'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0b1c2c',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'BikeScrap — Scrap Your Old Bike. Get a Fair Estimate.',
    template: '%s | BikeScrap',
  },
  description:
    'BikeScrap helps you get an estimated scrap value for your old, damaged or non-running bike or scooter. Book a pickup and recycle responsibly.',
  keywords: [
    'bike scrap',
    'bike scrapping',
    'old bike scrap',
    'motorcycle scrap',
    'scooter scrap',
    'two wheeler scrap',
    'bike scrap value',
    'scrap bike pickup',
    'damaged bike scrap',
    'non running bike scrap',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: SITE_LOCALE,
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'BikeScrap — Scrap Your Old Bike. Get a Fair Estimate.',
    description:
      'Get an estimated scrap value for your old, damaged or non-running bike or scooter. Transparent process. Pickup support.',
    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: DEFAULT_OG_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BikeScrap — Scrap Your Old Bike. Get a Fair Estimate.',
    description:
      'Get an estimated scrap value for your old, damaged or non-running bike or scooter.',
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
  robots: {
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
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      'wX2p3ZzYbILMRjswCzXnv2ejtJ5mkUC3deYDf2Uj5A0',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body
        className={`${inter.className} antialiased`}
        suppressHydrationWarning
      >
        <JsonLd data={buildOrganizationAndWebsiteGraph()} />
        {children}
        <FloatingCTA />
        <AnalyticsScripts />
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T4ZFSWNT"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </body>
    </html>
  )
}
