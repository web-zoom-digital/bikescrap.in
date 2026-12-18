import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildHowToNode, buildWebPageGraph } from '@/lib/schema'
import { ArrowRight, CheckCircle2, Bike, Search, Truck, Wrench, CreditCard, Recycle, FileText, ChevronDown } from 'lucide-react'

const PAGE_TITLE = 'Bike Scrap Process — Step-by-Step Guide'
const PAGE_DESCRIPTION =
  'A complete step-by-step guide to the bike scrapping process: submit details, get estimate, request pickup, inspection, final offer, pickup and documentation.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/bike-scrap-process',
  keywords: ['bike scrap process', 'how to scrap a bike step by step', 'two wheeler scrapping procedure'],
})

const STEPS = [
  {
    num: '01',
    icon: Search,
    title: 'Submit Your Bike Details',
    detail: 'Start by telling us about your bike using our online calculator or contact form. You\'ll need to provide the vehicle type (motorcycle or scooter), brand, model, manufacturing year, and current condition.',
    note: 'No commitment required at this stage. It\'s a free inquiry.',
    timeEst: '2–5 minutes',
  },
  {
    num: '02',
    icon: CreditCard,
    title: 'Receive Estimated Scrap Value',
    detail: 'Based on your bike details, we calculate an estimated scrap value range. This is driven by weight, condition, current scrap metal rates, and your city. The result is an indicative range — not a guaranteed final price.',
    note: 'The estimate is shown immediately online. It is not a binding offer.',
    timeEst: 'Instant',
  },
  {
    num: '03',
    icon: Truck,
    title: 'Request Pickup (If You Wish to Proceed)',
    detail: 'If the estimated value looks acceptable to you, you can request a pickup. Provide your address, preferred date and time. Our team will confirm availability based on your service area.',
    note: 'Pickup is subject to service area availability. Contact us to confirm coverage in your location.',
    timeEst: 'Within 24–48 hours (coordination)',
  },
  {
    num: '04',
    icon: Wrench,
    title: 'Physical Inspection',
    detail: 'On the scheduled date, our team visits your location to inspect the bike. This step verifies the actual condition, checks for missing parts, assesses the frame and major components.',
    note: 'The final offer is made based on this inspection.',
    timeEst: '30–60 minutes on-site',
  },
  {
    num: '05',
    icon: CreditCard,
    title: 'Final Offer',
    detail: 'After inspection, a final scrap value is communicated. This may be within, above or below the initial estimate depending on what is found during inspection. You are free to accept or decline.',
    note: 'You are under no obligation to accept the offer.',
    timeEst: 'Same day as inspection',
  },
  {
    num: '06',
    icon: Truck,
    title: 'Bike Pickup & Processing',
    detail: 'If you accept the final offer, the bike is collected. It is then sent to appropriate processing and recycling facilities where metals are separated and recovered.',
    note: 'Timing of pickup depends on logistics and scheduling.',
    timeEst: 'As agreed',
  },
  {
    num: '07',
    icon: FileText,
    title: 'Documentation Completion',
    detail: 'Applicable paperwork is completed post-scrapping. Depending on the state and situation, this may include informing the RTO about the vehicle\'s scrapping. Requirements vary by state and applicable rules.',
    note: 'Documentation processes vary. We will guide you based on your specific situation.',
    timeEst: 'Varies by state and situation',
  },
]

export default function BikeScrapProcessPage() {
  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        {/* Hero */}
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide max-w-4xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Bike Scrap Process</span>
            </nav>
            <div className="section-label mb-4">
              <Recycle className="w-3.5 h-3.5" />
              Step-by-Step Guide
            </div>
            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
              The Complete Bike Scrapping Process
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mb-6">
              From submitting your bike details to responsible recycling — here&apos;s exactly how the process works, step by step. No surprises, no hidden steps.
            </p>
            <aside aria-label="Quick answer" className="bg-white border border-slate-200 border-l-4 border-l-[#c62828] rounded-xl p-4 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b91c1c] mb-1">Quick Answer</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                The BikeScrap process takes 7 clear steps: submit bike details online, receive an instant indicative estimate, request pickup, complete a 30–60 minute physical inspection, review the final offer with zero obligation, arrange pickup, and complete RTO de-registration paperwork.
              </p>
            </aside>
          </div>
        </section>

        {/* Process Steps */}
        <section className="section" aria-labelledby="process-steps-heading">
          <div className="container-wide max-w-4xl">
            <h2 id="process-steps-heading" className="sr-only">Bike Scrapping Process Steps</h2>
            <div className="space-y-6">
              {STEPS.map((step, i) => (
                <div key={step.num} className="group">
                  <div className="flex items-start gap-5">
                    {/* Step Number & Line */}
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="process-number group-hover:bg-[#c62828] group-hover:border-[#c62828] group-hover:text-white transition-all">
                        {step.num}
                      </div>
                      {i < STEPS.length - 1 && (
                        <div className="w-px flex-1 min-h-[3rem] bg-gradient-to-b from-[#0b1c2c]/60 to-transparent mt-2" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="card-surface p-6 flex-1 group-hover:border-[#c62828]/30 transition-colors">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                          <step.icon className="w-4 h-4 text-[#c62828]" />
                        </div>
                        <h2 className="font-display font-700 text-gray-900">{step.title}</h2>
                        <span className="ml-auto text-xs text-gray-500 hidden sm:block">
                          Est: {step.timeEst}
                        </span>
                      </div>

                      <p className="text-sm text-gray-700 leading-relaxed mb-3">{step.detail}</p>

                      <div className="flex items-start gap-2 bg-gray-50 rounded-lg p-3">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#c62828] flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-gray-600">{step.note}</p>
                      </div>

                      <div className="flex items-center gap-1.5 mt-2 sm:hidden">
                        <span className="text-xs text-gray-500">Time estimate: {step.timeEst}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Notes */}
        <section className="section bg-gray-50" aria-labelledby="key-notes-heading">
          <div className="container-wide max-w-4xl">
            <h2 id="key-notes-heading" className="font-display font-800 text-2xl text-gray-900 mb-6">
              Important Things to Know
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: 'Estimates Are Not Guaranteed',
                  desc: 'The online estimated value is a guide. The final amount is only known after physical inspection.',
                },
                {
                  title: 'You Can Decline the Final Offer',
                  desc: 'If the final offer after inspection is not acceptable, you are free to decline. There is no obligation.',
                },
                {
                  title: 'Process Timelines Vary',
                  desc: 'The overall timeline depends on scheduling, your location, and inspection findings.',
                },
                {
                  title: 'Documentation May Be Required',
                  desc: 'Paperwork requirements vary by state and situation. See our Documents page for details.',
                },
              ].map((n) => (
                <div key={n.title} className="card-surface p-5">
                  <h3 className="font-display font-600 text-gray-900 text-sm mb-1.5">{n.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{n.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start">
              <Link href="/bike-scrap-value#calculator" id="process-cta" className="btn btn-primary">
                Get Estimated Value
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/documents-required" className="btn btn-secondary">
                View Documents Required
              </Link>
            </div>
          </div>
        </section>

        <JsonLd
          data={buildWebPageGraph({
            path: '/bike-scrap-process',
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'Bike Scrap Process', path: '/bike-scrap-process' },
            ],
            extraNodes: [
              buildHowToNode({
                name: 'Complete 7-Step Bike Scrapping Process',
                description: PAGE_DESCRIPTION,
                path: '/bike-scrap-process',
                steps: STEPS.map((s) => ({ name: s.title, text: s.detail })),
              }),
            ],
          })}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
