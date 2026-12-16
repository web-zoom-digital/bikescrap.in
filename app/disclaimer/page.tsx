import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildWebPageGraph } from '@/lib/schema'

const PAGE_TITLE = 'Disclaimer'
const PAGE_DESCRIPTION =
  "Important disclaimer regarding estimated scrap values, information accuracy, and the non-advisory nature of BikeScrap's platform."

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/disclaimer',
})

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-[calc(var(--nav-height)+3rem)] pb-16 bg-white">
          <div className="container-wide max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Disclaimer</span>
            </nav>
            <h1 className="font-display font-800 text-4xl text-gray-900 mb-2">Disclaimer</h1>
            <p className="text-xs text-gray-500">Last updated: September 2026</p>
          </div>
        </section>
        <section className="pb-20">
          <div className="container-wide max-w-3xl space-y-6 text-sm text-gray-700 leading-relaxed">
            {[
              {
                heading: 'Estimated Values Are Not Guaranteed',
                content: 'All scrap value estimates provided through our website — whether through the calculator, example ranges, or any other content — are indicative estimates only. They are not guaranteed prices, quotations, or binding offers. The actual scrap value of any specific vehicle is determined only after physical inspection by an authorized representative.',
              },
              {
                heading: 'Final Value Depends on Inspection',
                content: 'The final scrap value offered may be higher or lower than any estimate shown on this platform. Factors such as the actual physical condition of the bike, missing components, corrosion, documentation availability, and market conditions at the time of scrapping can all affect the final offer.',
              },
              {
                heading: 'Not Legal or RTO Advice',
                content: 'Information about documentation, RTO processes, de-registration, and legal requirements provided on this website is for general guidance only. It does not constitute legal advice. Requirements vary by state, situation, and applicable laws. Always verify with your local RTO or consult a qualified professional for advice specific to your situation.',
              },
              {
                heading: 'No Affiliation with Bike Brands',
                content: 'BikeScrap is an independent platform. We are not affiliated with, endorsed by, or officially partnered with any motorcycle or scooter manufacturer mentioned on this website.',
              },
              {
                heading: 'Not a Government Entity',
                content: 'BikeScrap is a private digital platform. We are not a government agency, RTO, or official scrapping authority.',
              },
              {
                heading: 'Service Availability',
                content: 'Pickup availability, service coverage, and process timelines described on this platform are subject to operational availability in your area and may change without notice.',
              },
              {
                heading: 'Accuracy of Information',
                content: 'We make reasonable efforts to keep the information on this platform accurate and up to date. However, we do not guarantee the completeness or accuracy of all information provided.',
              },
            ].map((section) => (
              <div key={section.heading} className="border-b border-gray-200 pb-5">
                <h2 className="font-display font-700 text-base text-gray-900 mb-2">{section.heading}</h2>
                <p>{section.content}</p>
              </div>
            ))}
          </div>
        </section>
        <JsonLd
          data={buildWebPageGraph({
            path: '/disclaimer',
            name: `${PAGE_TITLE} | BikeScrap`,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'Disclaimer', path: '/disclaimer' },
            ],
          })}
        />
      </main>
      <Footer />
    </>
  )
}
