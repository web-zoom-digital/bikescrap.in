import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildFaqNode, buildWebPageGraph } from '@/lib/schema'
import { ArrowRight, ChevronDown } from 'lucide-react'

const PAGE_TITLE = 'Bike Scrap FAQs — Common Questions Answered'
const PAGE_DESCRIPTION =
  'Frequently asked questions about bike scrapping, scrap value, pickup, documentation, and the recycling process. Clear answers, no jargon.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/faq',
  keywords: ['bike scrap faq', 'two wheeler scrapping questions', 'bike scrap documents faq'],
})

const FAQ_CATEGORIES = [
  {
    category: 'Scrap Value',
    faqs: [
      { q: 'How is bike scrap value calculated?', a: 'Scrap value is calculated based on the estimated weight of the bike, the current scrap metal rate per kg, the bike\'s condition, and location factors. A heavier bike in good condition will generally yield a higher value.' },
      { q: 'Is the estimated value guaranteed?', a: 'No. The estimated range shown through our calculator is indicative only. The final scrap value is determined after physical inspection, verification of the bike\'s actual condition, and confirmation of documentation.' },
      { q: 'Why does condition affect scrap value?', a: 'A running bike generally has more recoverable usable material and may have intact parts that add value. A severely damaged or corroded bike has less recoverable material, so its scrap value is lower.' },
      { q: 'What is the average bike scrap value in India?', a: 'This varies widely by bike type, weight, condition, and location. A typical commuter motorcycle might yield an estimated range of ₹5,000–₹15,000, while heavier bikes or those in better condition may be higher. These are rough examples, not guaranteed figures.' },
    ],
  },
  {
    category: 'Bike Eligibility',
    faqs: [
      { q: 'Can I scrap a non-running bike?', a: 'Yes. Non-running bikes are accepted for scrapping. The condition affects the estimated value, but a non-functional bike still has scrap metal value.' },
      { q: 'Can a severely damaged or accident bike be scrapped?', a: 'Yes. Even severely damaged or accident-damaged bikes can be scrapped for their metal content. The value will reflect the condition.' },
      { q: 'Can I scrap an electric scooter?', a: 'Yes. Electric two-wheelers are accepted. However, EV batteries require appropriate handling and recycling processes due to their chemistry. We ensure these are handled responsibly.' },
      { q: 'Can a bike with a missing RC be scrapped?', a: 'This is complex and depends on the RTO and applicable state rules. You may need to obtain a duplicate RC or provide alternative documentation. We recommend consulting your local RTO.' },
    ],
  },
  {
    category: 'Process & Pickup',
    faqs: [
      { q: 'How do I get a scrap value estimate?', a: 'Use our online calculator — enter your bike\'s type, brand, model, year, condition and city to receive an estimated range instantly.' },
      { q: 'How does pickup work?', a: 'Once you decide to proceed after receiving an estimate, you can request a pickup. Our team will coordinate based on your location and preferred date. Pickup is subject to service area availability.' },
      { q: 'Do you pick up non-running bikes?', a: 'Yes. For bikes that cannot be started or ridden, we arrange appropriate pickup including towing or loading assistance where available.' },
      { q: 'How long does the entire process take?', a: 'From inquiry to completion, it typically takes a few days to a couple of weeks depending on your location, scheduling availability, and documentation.' },
    ],
  },
  {
    category: 'Documentation',
    faqs: [
      { q: 'What documents are required to scrap a bike?', a: 'Typically, you\'ll need the Registration Certificate (RC) and a valid photo ID. Other documents like insurance and NOC (if financed) may also be needed. Requirements vary by state and situation.' },
      { q: 'What if my bike is under finance?', a: 'If the bike has an active or recently closed loan, a No Objection Certificate (NOC) from the lender is usually required before scrapping.' },
      { q: 'Will the bike be de-registered after scrapping?', a: 'De-registration processes vary by state. In many cases, scrapping involves notifying the RTO to formally de-register the vehicle. We will guide you through the applicable process.' },
    ],
  },
  {
    category: 'Recycling',
    faqs: [
      { q: 'What happens to the bike after it is scrapped?', a: 'The bike is dismantled. Metals like steel and aluminium are separated and sent to appropriate recycling facilities. Fluids and other materials are disposed of safely.' },
      { q: 'Is bike scrapping environmentally responsible?', a: 'Yes. Proper bike scrapping recovers valuable metals for reuse, preventing waste and reducing the need for new raw material extraction. Fluids and hazardous materials are handled and disposed of appropriately.' },
    ],
  },
]

export default function FAQPage() {
  const allFaqs = FAQ_CATEGORIES.flatMap((c) => c.faqs)

  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide max-w-4xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="text-gray-700">FAQ</span>
            </nav>
            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed">
              Clear answers to common questions about bike scrapping, scrap value, pickup, and documentation.
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-main-heading">
          <div className="container-wide max-w-4xl">
            <h2 id="faq-main-heading" className="sr-only">All FAQ Categories</h2>

            <JsonLd
              data={buildWebPageGraph({
                path: '/faq',
                name: PAGE_TITLE,
                description: PAGE_DESCRIPTION,
                type: 'WebPage',
                breadcrumbs: [
                  { name: 'Home', path: '/' },
                  { name: 'FAQ', path: '/faq' },
                ],
                extraNodes: [buildFaqNode(allFaqs, '/faq')],
              })}
            />

            <div className="space-y-10">
              {FAQ_CATEGORIES.map((cat) => (
                <div key={cat.category}>
                  <h2 className="font-display font-700 text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-[#c62828] rounded-full" />
                    {cat.category}
                  </h2>
                  <div className="space-y-2">
                    {cat.faqs.map((faq) => (
                      <details key={faq.q} className="group bg-white border border-gray-200 rounded-xl overflow-hidden">
                        <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none">
                          <h3 className="font-display font-600 text-sm text-gray-900 pr-4">{faq.q}</h3>
                          <ChevronDown className="w-4 h-4 text-gray-600 group-open:rotate-180 transition-transform flex-shrink-0" />
                        </summary>
                        <div className="px-5 pb-4 border-t border-gray-200">
                          <p className="text-sm text-gray-700 leading-relaxed pt-3">{faq.a}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 card-surface p-6 text-center">
              <h3 className="font-display font-700 text-lg text-gray-900 mb-2">Still have questions?</h3>
              <p className="text-gray-600 text-sm mb-4">Our team is happy to answer anything not covered here.</p>
              <Link href="/contact" id="faq-contact-cta" className="btn btn-primary">
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
