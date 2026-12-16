import type { Metadata } from 'next'
import ContactClient from './ContactClient'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildWebPageGraph } from '@/lib/schema'

const PAGE_TITLE = 'Contact BikeScrap — Book Pickup or Ask About Bike Scrapping'
const PAGE_DESCRIPTION =
  'Contact BikeScrap via phone, WhatsApp, email, or online form for bike scrap pickup inquiries, scrap value help, and city service availability.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/contact',
  absoluteTitle: true,
  keywords: ['contact bikescrap', 'book bike scrap pickup', 'bike scrap phone number'],
})

export default function ContactPage() {
  const schema = buildWebPageGraph({
    path: '/contact',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'ContactPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  })

  return (
    <>
      <JsonLd data={schema} />
      <ContactClient />
    </>
  )
}
