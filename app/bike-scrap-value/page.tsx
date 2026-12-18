import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import BikeCalculator from '@/components/BikeCalculator'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildFaqNode, buildWebPageGraph } from '@/lib/schema'
import { ArrowRight, AlertCircle, ChevronDown, Scale, Weight, MapPin, Wrench, Calendar } from 'lucide-react'

const PAGE_TITLE = 'Bike Scrap Value — How Much Is Your Old Bike Worth?'
const PAGE_DESCRIPTION =
  'See how bike scrap value is calculated in India by weight, metal rates, condition, and city. Use our free online calculator for an instant estimate.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/bike-scrap-value',
  keywords: ['bike scrap value', 'bike scrap calculator', 'old bike scrap price india'],
})

const VALUE_FACTORS = [
  {
    icon: Weight,
    title: 'Vehicle Weight & Material',
    desc: 'Scrap value is primarily driven by the weight of the bike. Heavier motorcycles typically have more steel and aluminium, which means higher raw material value. The type of metals also matters.',
  },
  {
    icon: Wrench,
    title: 'Condition of the Bike',
    desc: 'A running bike is usually worth more in scrap than a non-running one, and a slightly damaged bike more than a severely damaged one. Condition affects how much usable material is recoverable.',
  },
  {
    icon: Calendar,
    title: 'Age of the Bike',
    desc: 'Older bikes may have degraded parts, rusted metal or missing components, which can reduce recovery value. However, age alone does not determine scrap value — weight and condition matter more.',
  },
  {
    icon: MapPin,
    title: 'Location & Local Rates',
    desc: 'Scrap metal rates vary by city and region based on local demand and logistics costs. A bike in a city with higher scrap rates may yield a slightly better estimate.',
  },
  {
    icon: Scale,
    title: 'Current Scrap Metal Rate',
    desc: 'The underlying scrap metal commodity rate (steel, aluminium) fluctuates. The estimated range we provide reflects current approximate market rates, which can change over time.',
  },
  {
    icon: AlertCircle,
    title: 'Inspection Findings',
    desc: 'The final value is set only after physical inspection. Parts that are missing, severe corrosion, or structural issues discovered during inspection can affect the final offer.',
  },
]

const VALUE_EXAMPLES = [
  {
    category: 'Commuter Motorcycle (100–125cc)',
    examples: 'Hero Splendor, Honda Shine, Bajaj Platina',
    runningRange: '₹6,000 – ₹12,000',
    nonRunningRange: '₹4,500 – ₹9,000',
    note: 'Indicative ranges only. Actual value depends on specific bike and condition.',
  },
  {
    category: 'Mid-Range Motorcycle (150–200cc)',
    examples: 'Bajaj Pulsar 150, TVS Apache 160, Honda CB Hornet',
    runningRange: '₹8,000 – ₹16,000',
    nonRunningRange: '₹6,000 – ₹12,000',
    note: 'Indicative ranges only.',
  },
  {
    category: 'Scooter (100–125cc)',
    examples: 'Honda Activa, TVS Jupiter, Yamaha Fascino',
    runningRange: '₹4,000 – ₹9,000',
    nonRunningRange: '₹3,000 – ₹7,000',
    note: 'Indicative ranges only.',
  },
  {
    category: 'Heavy Motorcycle (250cc+)',
    examples: 'Royal Enfield Bullet/Classic, KTM Duke',
    runningRange: '₹12,000 – ₹25,000',
    nonRunningRange: '₹9,000 – ₹18,000',
    note: 'Indicative ranges only. Heavier bikes generally have more scrap value.',
  },
]

const FAQ_VALUE = [
  {
    q: 'What is the scrap value of a bike?',
    a: 'Scrap value is the amount a bike is worth when treated as raw recyclable material rather than a functional vehicle. It is calculated based on the bike\'s estimated weight, the current scrap metal rate per kg, the bike\'s condition, and location-based adjustments.',
  },
  {
    q: 'Why is the estimate a range and not a fixed price?',
    a: 'Scrap value depends on physical characteristics that can only be fully verified by inspection — exact weight, missing parts, actual metal condition, etc. A range honestly reflects the expected variation before inspection.',
  },
  {
    q: 'What is the average scrap rate per kg for bike metal?',
    a: 'Scrap rates fluctuate based on commodity markets. As a rough reference, steel scrap rates in India typically range from ₹20–₹30 per kg, and aluminium scrap from ₹80–₹120 per kg. The actual rate applied depends on market conditions at the time of scrapping.',
  },
  {
    q: 'Is a newer bike always worth more as scrap?',
    a: 'Not necessarily. Scrap value is based on material weight and condition, not the original market price. A newer bike may yield more if it is heavier and in better condition, but an older heavy bike in reasonable condition could yield comparable value.',
  },
  {
    q: 'Can I get a better price by selling parts separately?',
    a: 'Possibly, depending on which parts are in good condition and the effort involved. However, this requires time, storage, and finding buyers for each part. Scrapping is a simpler, single-transaction option.',
  },
]

export default function BikeScrapValuePage() {
  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        {/* Hero */}
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Bike Scrap Value</span>
            </nav>
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="section-label mb-4">
                  <Scale className="w-3.5 h-3.5" />
                  Scrap Value Calculator
                </div>
                <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
                  How Much Is Your Old Bike Worth for Scrap?
                </h1>
                <p className="text-gray-700 text-lg leading-relaxed mb-5">
                  Get an estimated scrap value range for your motorcycle or scooter. Understand exactly what factors affect your bike&apos;s scrap price before you decide.
                </p>
                <aside aria-label="Quick answer" className="bg-white border border-slate-200 border-l-4 border-l-[#c62828] rounded-xl p-4 mb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#b91c1c] mb-1">Quick Answer</p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    In India, typical two-wheeler scrap estimates range roughly from ₹3,000–₹8,500 for scooters, ₹4,500–₹16,000 for commuter/mid-range motorcycles, and ₹11,000–₹22,000 for heavy cruisers—depending on kerb weight, condition, and city scrap rates.
                  </p>
                </aside>
                <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">
                    All values on this page are <strong className="text-gray-900">indicative estimates</strong>. Final scrap value is determined only after physical inspection.
                  </p>
                </div>
              </div>
              <div id="calculator">
                <BikeCalculator />
              </div>
            </div>
          </div>
        </section>

        {/* Value Factors */}
        <section className="section" aria-labelledby="value-factors-heading">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 id="value-factors-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-3">
                What Affects Your Bike&apos;s Scrap Value?
              </h2>
              <p className="text-gray-600 max-w-lg mx-auto">
                Six key factors determine how much your motorcycle or scooter is worth as scrap.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {VALUE_FACTORS.map((f) => (
                <div key={f.title} className="card-surface p-5">
                  <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center mb-4">
                    <f.icon className="w-5 h-5 text-[#c62828]" />
                  </div>
                  <h3 className="font-display font-600 text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Example Ranges */}
        <section className="section bg-gray-50" aria-labelledby="examples-heading">
          <div className="container-wide">
            <div className="text-center mb-10">
              <h2 id="examples-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-3">
                Indicative Scrap Value Examples
              </h2>
              <p className="text-gray-600 max-w-lg mx-auto text-sm">
                These are rough illustrative ranges based on approximate weights and current market rates. They are <strong>not guaranteed prices</strong>.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-xs font-600 text-gray-600 uppercase tracking-wider">Category</th>
                    <th className="text-left py-3 px-4 text-xs font-600 text-gray-600 uppercase tracking-wider">Examples</th>
                    <th className="text-left py-3 px-4 text-xs font-600 text-[#0b1c2c] uppercase tracking-wider">Running (Est.)</th>
                    <th className="text-left py-3 px-4 text-xs font-600 text-[#c62828] uppercase tracking-wider">Non-Running (Est.)</th>
                  </tr>
                </thead>
                <tbody>
                  {VALUE_EXAMPLES.map((row, i) => (
                    <tr key={row.category} className={`border-b border-gray-200 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                      <td className="py-3.5 px-4">
                        <span className="font-medium text-gray-900">{row.category}</span>
                      </td>
                      <td className="py-3.5 px-4 text-gray-600">{row.examples}</td>
                      <td className="py-3.5 px-4">
                        <span className="text-[#0b1c2c] font-semibold">{row.runningRange}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-[#c62828] font-medium">{row.nonRunningRange}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-gray-500 leading-relaxed">
                All ranges shown are for illustration purposes only, based on approximate industry weight ranges and general scrap metal rates. Actual values may be higher or lower depending on your specific bike, its exact condition, location, and market rates at the time of scrapping.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" aria-labelledby="faq-value-heading">
          <div className="container-wide">
            <div className="text-center mb-10">
              <h2 id="faq-value-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900">
                Scrap Value — Frequently Asked Questions
              </h2>
            </div>
            <div className="max-w-3xl mx-auto space-y-2">
              {FAQ_VALUE.map((faq) => (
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
        </section>

        {/* Bottom CTA */}
        <section className="section bg-gray-50">
          <div className="container-wide text-center">
            <h2 className="font-display font-800 text-3xl text-gray-900 mb-4">Use Our Free Calculator</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Get an estimated scrap value range for your specific bike in under 2 minutes.
            </p>
            <Link href="#calculator" id="value-bottom-cta" className="btn btn-primary btn-lg">
              Calculate Scrap Value
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        <JsonLd
          data={buildWebPageGraph({
            path: '/bike-scrap-value',
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'Bike Scrap Value', path: '/bike-scrap-value' },
            ],
            extraNodes: [buildFaqNode(FAQ_VALUE, '/bike-scrap-value')],
          })}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
