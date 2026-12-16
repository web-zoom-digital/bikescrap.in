import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildWebPageGraph } from '@/lib/schema'

const PAGE_TITLE = 'Terms of Service'
const PAGE_DESCRIPTION =
  "Terms of service for using BikeScrap — India's focused two-wheeler scrapping platform."

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/terms',
})

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-[calc(var(--nav-height)+3rem)] pb-16 bg-white">
          <div className="container-wide max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Terms of Service</span>
            </nav>
            <h1 className="font-display font-800 text-4xl text-gray-900 mb-2">Terms of Service</h1>
            <p className="text-xs text-gray-500">Last updated: September 2026</p>
          </div>
        </section>
        <section className="pb-20">
          <div className="container-wide max-w-3xl space-y-6 text-sm text-gray-700 leading-relaxed">
            {[
              {
                heading: '1. Use of Platform',
                content: 'BikeScrap provides an online platform to estimate scrap values for motorcycles and scooters, and to facilitate inquiries about two-wheeler scrapping. By using this platform, you agree to these terms.',
              },
              {
                heading: '2. Scope of Services',
                content: 'BikeScrap exclusively serves individuals looking to scrap motorcycles, scooters, and other two-wheelers. We do not provide services for cars, trucks, or other categories of vehicles.',
              },
              {
                heading: '3. Estimated Values',
                content: 'All scrap value estimates provided on this platform are indicative only and do not constitute guaranteed prices, quotations, or binding offers. Final values are determined after physical inspection.',
              },
              {
                heading: '4. User Responsibilities',
                content: 'You are responsible for providing accurate information about your vehicle. You confirm that you are the legal owner of the vehicle or have authorization to arrange its scrapping. You agree not to misuse the platform for fraudulent purposes.',
              },
              {
                heading: '5. No Guarantee of Service',
                content: 'Pickup availability, service coverage, and scheduling are subject to operational capacity in your area. Submission of an inquiry does not guarantee service delivery.',
              },
              {
                heading: '6. Intellectual Property',
                content: 'All content on this website — including text, design, branding, and tools — is the property of BikeScrap. You may not copy, reproduce, or repurpose any content without written permission.',
              },
              {
                heading: '7. Limitation of Liability',
                content: 'BikeScrap is not liable for any loss or damage arising from reliance on estimated values, inability to receive service, or delays in the scrapping process. Our maximum liability is limited to the service fees paid, if any.',
              },
              {
                heading: '8. Third-Party Services',
                content: 'Our platform may link to or integrate with third-party services (e.g., WhatsApp). We are not responsible for the terms or behavior of these third-party services.',
              },
              {
                heading: '9. Changes to Terms',
                content: 'We may update these terms periodically. Continued use of the platform after any changes constitutes acceptance of the revised terms.',
              },
              {
                heading: '10. Governing Law',
                content: 'These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of the courts in Uttarakhand, India.',
              },
              {
                heading: '11. Contact',
                content: 'For questions about these terms, contact us at contact@bikescrap.com.',
              },
            ].map((s) => (
              <div key={s.heading} className="border-b border-gray-200 pb-5">
                <h2 className="font-display font-700 text-base text-gray-900 mb-2">{s.heading}</h2>
                <p>{s.content}</p>
              </div>
            ))}
          </div>
        </section>
        <JsonLd
          data={buildWebPageGraph({
            path: '/terms',
            name: `${PAGE_TITLE} | BikeScrap`,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'Terms of Service', path: '/terms' },
            ],
          })}
        />
      </main>
      <Footer />
    </>
  )
}
