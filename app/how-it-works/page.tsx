import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildHowToNode, buildWebPageGraph } from '@/lib/schema'
import { ArrowRight, Search, CreditCard, Truck, Wrench, CheckSquare, Recycle } from 'lucide-react'

const PAGE_TITLE = 'How Bike Scrapping Works — Simple 6-Step Guide'
const PAGE_DESCRIPTION =
  'See how bike scrapping works in 6 simple steps: enter bike details, get an instant estimate, book pickup, inspect on-site, and recycle responsibly.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/how-it-works',
  keywords: ['how bike scrapping works', 'scrap old bike steps', 'bike scrap pickup guide'],
})

const STEPS = [
  {
    icon: Search,
    num: '1',
    title: 'Tell Us About Your Bike',
    short: 'Brand, model, year, condition',
    desc: 'Use our online calculator to enter your bike\'s details. Takes about 2 minutes.',
  },
  {
    icon: CreditCard,
    num: '2',
    title: 'Get an Estimate Instantly',
    short: 'Scrap value range, no commitment',
    desc: 'We calculate an estimated scrap value range based on your bike details and current market rates.',
  },
  {
    icon: Truck,
    num: '3',
    title: 'Request a Pickup',
    short: 'Choose your date and address',
    desc: 'Ready to proceed? Request a pickup from your location at a time that works for you.',
  },
  {
    icon: Wrench,
    num: '4',
    title: 'We Inspect the Bike',
    short: 'On-site verification',
    desc: 'Our team visits, inspects the bike\'s actual condition, and makes a final offer based on what they find.',
  },
  {
    icon: CheckSquare,
    num: '5',
    title: 'Accept or Decline',
    short: 'No pressure. Your decision.',
    desc: 'If you\'re happy with the final offer, we proceed. If not, that\'s completely fine too.',
  },
  {
    icon: Recycle,
    num: '6',
    title: 'Bike Collected & Recycled',
    short: 'Responsibly scrapped',
    desc: 'The bike is collected and sent for proper scrapping. Metals are recovered and recycled responsibly.',
  },
]

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide max-w-3xl text-center">
            <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="text-gray-700">How It Works</span>
            </nav>
            <div className="section-label mx-auto mb-4">Simple & Transparent</div>
            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
              How Bike Scrapping Works
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Six simple steps. Understand the entire bike scrapping journey in under a minute.
            </p>
            <aside aria-label="Quick answer" className="bg-white border border-slate-200 border-l-4 border-l-[#c62828] rounded-xl p-4 text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b91c1c] mb-1">Quick Answer</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Enter your bike’s brand, model, year, condition, and city in our calculator to view an instant scrap estimate, request doorstep pickup, verify condition on-site, accept or decline the final offer freely, and let the bike be recycled responsibly.
              </p>
            </aside>
          </div>
        </section>

        <section className="section" aria-labelledby="steps-heading">
          <div className="container-wide max-w-4xl">
            <h2 id="steps-heading" className="sr-only">Steps</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {STEPS.map((step) => (
                <div key={step.num} className="card-surface p-6 group hover:border-[#c62828]/35 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center group-hover:border-[#c62828]/50 transition-colors">
                      <step.icon className="w-5 h-5 text-[#c62828]" />
                    </div>
                    <span className="font-display font-800 text-3xl text-[#0b1c2c]/30">{step.num}</span>
                  </div>
                  <h3 className="font-display font-700 text-gray-900 mb-1.5">{step.title}</h3>
                  <p className="text-xs text-[#c62828] font-medium mb-2">{step.short}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-6 max-w-lg mx-auto">
                The whole process from inquiry to pickup typically takes a few days, depending on your location and scheduling.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/bike-scrap-value#calculator" id="how-it-works-cta" className="btn btn-primary btn-lg">
                  Get Started — Free Estimate
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/bike-scrap-process" className="btn btn-secondary btn-lg">
                  Detailed Process Guide
                </Link>
              </div>
            </div>
          </div>
        </section>

        <JsonLd
          data={buildWebPageGraph({
            path: '/how-it-works',
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'How It Works', path: '/how-it-works' },
            ],
            extraNodes: [
              buildHowToNode({
                name: 'How Bike Scrapping Works in 6 Steps',
                description: PAGE_DESCRIPTION,
                path: '/how-it-works',
                steps: STEPS.map((s) => ({ name: s.title, text: s.desc })),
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
