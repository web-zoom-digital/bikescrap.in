import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import FloatingCTA from '@/components/FloatingCTA'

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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://bikescrap.in'),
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
  authors: [{ name: 'BikeScrap' }],
  creator: 'BikeScrap',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://bikescrap.in',
    siteName: 'BikeScrap',
    title: 'BikeScrap — Scrap Your Old Bike. Get a Fair Estimate.',
    description:
      'Get an estimated scrap value for your old, damaged or non-running bike or scooter. Transparent process. Pickup support.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'BikeScrap — Premium Bike Scrapping Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BikeScrap — Scrap Your Old Bike. Get a Fair Estimate.',
    description:
      'Get an estimated scrap value for your old, damaged or non-running bike or scooter.',
    images: ['/og-image.jpg'],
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
    google: process.env.GOOGLE_SITE_VERIFICATION || '',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0f0f13" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        <FloatingCTA />
      </body>
    </html>
  )
}
