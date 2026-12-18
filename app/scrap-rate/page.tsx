import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildFaqNode, buildWebPageGraph } from '@/lib/schema'
import {
  ArrowRight, TrendingUp, TrendingDown, Minus,
  RefreshCw, Info, MapPin, Bike, Recycle, ChevronDown,
  Calculator, AlertCircle, Zap
} from 'lucide-react'

const PAGE_TITLE = 'Bike Scrap Rate Today — Two-Wheeler Scrap Metal Rates India'
const PAGE_DESCRIPTION =
  "Check today's bike scrap rates in India. See estimated scrap metal rates for motorcycles and scooters — steel, aluminium, copper and city-wise averages."

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/scrap-rate',
  keywords: ['bike scrap rate today', 'bike scrap price per kg india', 'two wheeler scrap metal rate'],
})

const METAL_RATES = [
  {
    metal: 'Steel / Iron (MS Scrap)',
    priceRange: '₹28 – ₹34 / kg',
    trend: 'up' as const,
    trendNote: '+₹1.5 this week',
    relevance: 'Frame, chassis, swingarm, footpegs',
    icon: '🔩',
  },
  {
    metal: 'Aluminium Scrap',
    priceRange: '₹110 – ₹135 / kg',
    trend: 'stable' as const,
    trendNote: 'Stable',
    relevance: 'Engine casing, wheels, handle grips',
    icon: '⚙️',
  },
  {
    metal: 'Copper Scrap',
    priceRange: '₹480 – ₹520 / kg',
    trend: 'up' as const,
    trendNote: '+₹8 this week',
    relevance: 'Wiring harness, starter motor coils',
    icon: '🔌',
  },
  {
    metal: 'Rubber / Tyres',
    priceRange: '₹4 – ₹8 / kg',
    trend: 'down' as const,
    trendNote: '-₹0.5 this week',
    relevance: 'Tyres, tubes, grips, seals',
    icon: '🔄',
  },
  {
    metal: 'Plastic Parts',
    priceRange: '₹5 – ₹12 / kg',
    trend: 'stable' as const,
    trendNote: 'Stable',
    relevance: 'Body panels, fairings, mudguards',
    icon: '🧩',
  },
  {
    metal: 'Lead (Battery Scrap)',
    priceRange: '₹100 – ₹120 / kg',
    trend: 'up' as const,
    trendNote: '+₹3 this week',
    relevance: 'Lead-acid battery (safe disposal required)',
    icon: '🔋',
  },
]

const CITY_RATES = [
  { city: 'Delhi NCR', slug: 'delhi',     steelRate: '₹30–34 / kg', alumRate: '₹118–135 / kg', avgBikeValue: '₹2,800–₹6,500' },
  { city: 'Mumbai',    slug: 'mumbai',    steelRate: '₹29–33 / kg', alumRate: '₹115–130 / kg', avgBikeValue: '₹2,500–₹6,000' },
  { city: 'Bangalore', slug: 'bangalore', steelRate: '₹28–32 / kg', alumRate: '₹112–128 / kg', avgBikeValue: '₹2,400–₹5,800' },
  { city: 'Pune',      slug: 'pune',      steelRate: '₹28–32 / kg', alumRate: '₹110–126 / kg', avgBikeValue: '₹2,300–₹5,500' },
  { city: 'Hyderabad', slug: 'hyderabad', steelRate: '₹28–31 / kg', alumRate: '₹110–125 / kg', avgBikeValue: '₹2,200–₹5,200' },
  { city: 'Chennai',   slug: 'chennai',   steelRate: '₹27–31 / kg', alumRate: '₹110–124 / kg', avgBikeValue: '₹2,200–₹5,000' },
  { city: 'Ahmedabad', slug: 'ahmedabad', steelRate: '₹28–32 / kg', alumRate: '₹112–128 / kg', avgBikeValue: '₹2,300–₹5,400' },
  { city: 'Jaipur',    slug: 'jaipur',    steelRate: '₹27–31 / kg', alumRate: '₹108–122 / kg', avgBikeValue: '₹2,000–₹4,800' },
]

const BIKE_WEIGHT_REFERENCE = [
  { type: 'Light Commuter (e.g. Hero Splendor, HF Deluxe)', weightRange: '90–105 kg',  scrapEstimate: '₹2,000–₹4,000' },
  { type: 'Mid-size Commuter (e.g. Bajaj Pulsar 150)',       weightRange: '130–150 kg', scrapEstimate: '₹2,800–₹5,200' },
  { type: 'Heavy Motorcycle (e.g. Royal Enfield Classic)',   weightRange: '180–220 kg', scrapEstimate: '₹4,500–₹8,000' },
  { type: 'Gearless Scooter (e.g. Honda Activa)',            weightRange: '100–115 kg', scrapEstimate: '₹2,200–₹4,200' },
  { type: 'Performance Scooter (e.g. TVS NTorq)',            weightRange: '115–130 kg', scrapEstimate: '₹2,500–₹5,000' },
  { type: 'Electric Scooter (e.g. Ola S1, Ather 450)',       weightRange: '100–120 kg', scrapEstimate: '₹1,800–₹4,500*' },
]

const RATE_FAQ = [
  {
    q: 'Why do scrap rates change?',
    a: 'Metal scrap prices are influenced by global and domestic commodity markets, steel demand from manufacturing, import/export conditions, and seasonal demand patterns. Rates can fluctuate weekly or even daily.',
  },
  {
    q: 'Is the scrap rate the same as the bike scrap value?',
    a: 'No. The scrap rate is the per-kg rate for raw metal. The actual bike scrap value is calculated based on the total estimated weight of the bike, the metal composition, minus deductions for non-metallic parts like rubber, plastic, and fluids. Condition and location also affect the final offer.',
  },
  {
    q: 'Why is the electric scooter scrap value lower?',
    a: 'Electric scooters often have more expensive-to-recycle lithium-ion batteries that require special handling and disposal. The battery is not sold as regular scrap — this typically reduces the net scrap payout compared to a petrol two-wheeler of similar weight.',
  },
  {
    q: 'Are the rates on this page guaranteed?',
    a: "No. All rates shown are indicative estimates for reference only. Actual rates applicable at the time of your bike's inspection may differ. Final values are confirmed after physical inspection of the bike.",
  },
  {
    q: 'Which city gets the best scrap rate?',
    a: 'Delhi NCR and Mumbai typically have slightly higher scrap rates due to proximity to large recycling facilities and higher demand. However, differences between cities are usually marginal and other factors like bike condition matter more.',
  },
]

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  if (trend === 'up')     return <TrendingUp   className="w-3.5 h-3.5 text-emerald-600" />
  if (trend === 'down')   return <TrendingDown className="w-3.5 h-3.5 text-red-500" />
  return <Minus className="w-3.5 h-3.5 text-gray-400" />
}

function TrendBadge({ trend, note }: { trend: 'up' | 'down' | 'stable'; note: string }) {
  const color =
    trend === 'up'   ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
    trend === 'down' ? 'bg-red-50 text-red-600 border-red-200' :
                       'bg-gray-100 text-gray-500 border-gray-200'
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${color}`}>
      <TrendIcon trend={trend} />
      {note}
    </span>
  )
}

const FACTORS = [
  { num: '01', title: 'Bike Weight',        desc: 'Heavier bikes yield more metal and command a higher scrap value. Weight is measured after all fluids are removed.' },
  { num: '02', title: 'Metal Composition',  desc: 'A bike with more aluminium (expensive metal) is worth more than one primarily made of steel.' },
  { num: '03', title: 'Running vs Non-Running', desc: 'A running bike often has higher value as usable parts can be sold separately. Non-running bikes are valued purely on scrap metal weight.' },
  { num: '04', title: 'Condition of Parts', desc: 'If the engine, battery or other parts are in reusable condition, they may be sold separately at higher rates.' },
  { num: '05', title: 'Location',           desc: 'Cities with larger recycling hubs tend to offer better rates due to competition and proximity to processing facilities.' },
  { num: '06', title: 'Current Market Rate',desc: 'The commodity market determines per-kg metal prices. A strong steel or aluminium market means higher scrap payouts.' },
]

export default function ScrapRatePage() {
  return (
    <>
      <Navbar />
      <main className="pb-mobile">

        {/* HERO */}
        <section
          className="pt-[calc(var(--nav-height)+3rem)] pb-12"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide max-w-5xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Scrap Rate</span>
            </nav>

            <div className="section-label mb-4">
              <TrendingUp className="w-3.5 h-3.5" />
              Today&apos;s Rates
            </div>

            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-4">
              Bike Scrap Rate Today
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mb-5">
              Indicative scrap metal rates for two-wheelers in India. Rates vary by city, condition, and the current commodity market. Use these as a reference — get a personalised estimate using our calculator.
            </p>

            <aside aria-label="Quick answer" className="bg-white border border-slate-200 border-l-4 border-l-[#c62828] rounded-xl p-4 mb-5 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b91c1c] mb-1">Quick Answer</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Indicative two-wheeler scrap metal rates in India are around ₹28–₹34/kg for steel, ₹110–₹135/kg for aluminium, and ₹480–₹520/kg for copper wiring. Raw scrap metal baseline payouts generally start around ₹2,000–₹8,000 by bike weight, with higher offers possible for running or recoverable bikes.
              </p>
            </aside>

            <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 max-w-2xl">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">
                <strong>Indicative only.</strong> These are estimated reference rates. The final scrap value of your specific bike is determined after physical inspection and may differ.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-gray-500">
              <span className="flex items-center gap-1.5"><RefreshCw className="w-3.5 h-3.5" /> Updated regularly</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Pan-India reference rates</span>
              <span className="flex items-center gap-1.5"><Info className="w-3.5 h-3.5" /> Rates in ₹ per kg</span>
            </div>
          </div>
        </section>

        {/* METAL RATES */}
        <section className="section" aria-labelledby="metal-rates-heading">
          <div className="container-wide max-w-5xl">
            <div className="mb-8">
              <h2 id="metal-rates-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-2">
                Scrap Metal Rates — Two-Wheeler Components
              </h2>
              <p className="text-gray-600 text-sm max-w-xl">
                A motorcycle or scooter is made up of multiple materials. Each has a different scrap rate per kilogram.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {METAL_RATES.map((rate) => (
                <div key={rate.metal} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#c62828]/40 hover:shadow-sm transition-all">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{rate.icon}</span>
                      <h3 className="font-display font-700 text-sm text-gray-900 leading-snug">{rate.metal}</h3>
                    </div>
                    <TrendBadge trend={rate.trend} note={rate.trendNote} />
                  </div>
                  <div className="font-display font-800 text-2xl text-gray-900 mb-2">{rate.priceRange}</div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    <span className="text-gray-700 font-medium">Found in: </span>{rate.relevance}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-red-50/70 border border-red-200 rounded-2xl p-5">
              <div className="flex-1">
                <p className="font-display font-700 text-gray-900 mb-1">Want your bike&apos;s estimated total scrap value?</p>
                <p className="text-sm text-gray-600">Enter your bike details and get a personalised estimate in under 2 minutes.</p>
              </div>
              <Link href="/bike-scrap-value#calculator" id="scrap-rate-mid-cta" className="btn btn-primary shrink-0">
                <Calculator className="w-4 h-4" />
                Use Our Calculator
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* CITY-WISE RATES */}
        <section className="section bg-gray-50 border-y border-gray-200" aria-labelledby="city-rates-heading">
          <div className="container-wide max-w-5xl">
            <div className="mb-8">
              <h2 id="city-rates-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-2">
                City-wise Scrap Rates
              </h2>
              <p className="text-gray-600 text-sm max-w-xl">
                Scrap rates vary slightly by location due to transportation costs, local market demand and availability of recycling facilities.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full bg-white text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-5 py-3.5 font-display font-700 text-xs text-gray-500 uppercase tracking-wider">City</th>
                    <th className="text-left px-5 py-3.5 font-display font-700 text-xs text-gray-500 uppercase tracking-wider">Steel / Iron</th>
                    <th className="text-left px-5 py-3.5 font-display font-700 text-xs text-gray-500 uppercase tracking-wider">Aluminium</th>
                    <th className="text-left px-5 py-3.5 font-display font-700 text-xs text-gray-500 uppercase tracking-wider">Avg. Bike Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {CITY_RATES.map((row) => (
                    <tr key={row.city} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center">
                            <MapPin className="w-3.5 h-3.5 text-[#c62828]" />
                          </div>
                          <Link
                            href={`/locations/${row.slug}`}
                            className="font-medium text-gray-900 hover:text-[#c62828] transition-colors"
                          >
                            {row.city}
                          </Link>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-gray-700 font-medium">{row.steelRate}</td>
                      <td className="px-5 py-4 text-gray-700 font-medium">{row.alumRate}</td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center text-[#b91c1c] font-display font-700 bg-red-50 px-2.5 py-1 rounded-full text-xs">
                          {row.avgBikeValue}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              * Average bike scrap value shown for a standard commuter motorcycle in fair condition. Electric vehicles may vary.
            </p>
          </div>
        </section>

        {/* BIKE TYPE REFERENCE */}
        <section className="section" aria-labelledby="weight-ref-heading">
          <div className="container-wide max-w-5xl">
            <div className="mb-8">
              <h2 id="weight-ref-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-2">
                Scrap Value by Bike Type
              </h2>
              <p className="text-gray-600 text-sm max-w-xl">
                A bike&apos;s scrap value is closely linked to its weight and metal composition. Approximate ranges for common two-wheeler categories.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BIKE_WEIGHT_REFERENCE.map((bike) => (
                <div key={bike.type} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#c62828]/40 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
                    <Bike className="w-5 h-5 text-[#c62828]" />
                  </div>
                  <h3 className="font-display font-700 text-sm text-gray-900 mb-3 leading-snug">{bike.type}</h3>
                  <div className="flex flex-col gap-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Approx. Weight</span>
                      <span className="font-medium text-gray-700">{bike.weightRange}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-gray-100 pt-1.5">
                      <span className="text-gray-500">Est. Scrap Value</span>
                      <span className="font-display font-700 text-[#c62828]">{bike.scrapEstimate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2 text-xs text-gray-500">
              <Zap className="w-3.5 h-3.5 flex-shrink-0 text-amber-500 mt-0.5" />
              <span>* Electric scooter values are lower due to the cost of lithium-ion battery handling and disposal. The battery is handled separately from regular metal scrap.</span>
            </div>
          </div>
        </section>

        {/* FACTORS */}
        <section className="section bg-[#0b1c2c]" aria-labelledby="factors-heading">
          <div className="container-wide max-w-5xl">
            <div className="mb-10">
              <div className="section-label mb-4 text-[#fca5a5] bg-[#c62828]/15 border-[#ef4444]/30">Key Factors</div>
              <h2 id="factors-heading" className="font-display font-800 text-2xl md:text-3xl text-white mb-2">
                What Affects the Scrap Value of Your Bike?
              </h2>
              <p className="text-slate-300 text-base max-w-xl">
                The final amount you receive is based on more than just the current metal rate.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FACTORS.map((factor) => (
                <div key={factor.num} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-[#ef4444]/40 transition-colors">
                  <div className="text-[#f87171] font-display font-800 text-xs mb-3 tracking-widest">{factor.num}</div>
                  <h3 className="font-display font-700 text-white text-sm mb-2">{factor.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{factor.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section bg-gray-50 border-y border-gray-200" aria-labelledby="scrap-rate-faq">
          <div className="container-wide max-w-3xl">
            <h2 id="scrap-rate-faq" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-2">
              {RATE_FAQ.map((faq) => (
                <details key={faq.q} className="group bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none">
                    <h3 className="font-display font-600 text-sm text-gray-900 pr-4">{faq.q}</h3>
                    <ChevronDown className="w-4 h-4 text-gray-500 group-open:rotate-180 transition-transform flex-shrink-0" />
                  </summary>
                  <div className="px-5 pb-4 border-t border-gray-100">
                    <p className="text-sm text-gray-700 leading-relaxed pt-3">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="section" aria-labelledby="scrap-rate-cta">
          <div className="container-wide max-w-5xl">
            <div
              className="relative text-center rounded-3xl overflow-hidden p-12 md:p-16"
              style={{
                background: 'linear-gradient(135deg, #07131e 0%, #0b1c2c 55%, #1d141c 100%)',
                border: '1px solid rgba(198, 40, 40, 0.30)',
              }}
            >
              <div
                className="absolute inset-0 opacity-30"
                style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(198, 40, 40, 0.24) 0%, transparent 60%)' }}
              />
              <div className="relative z-10">
                <div className="section-label mx-auto mb-5 text-[#fca5a5] border border-[#ef4444]/30 bg-[#c62828]/20">
                  <Recycle className="w-3.5 h-3.5" />
                  Get Your Estimate
                </div>
                <h2 id="scrap-rate-cta" className="font-display font-900 text-3xl md:text-4xl text-white mb-4">
                  Know the Rate. Know Your Value.
                </h2>
                <p className="text-gray-300 max-w-lg mx-auto mb-8">
                  Rates are just one part of the picture. Get a full personalised estimate for your specific bike based on its model, condition, and location.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/bike-scrap-value#calculator" id="scrap-rate-cta-primary" className="btn bg-[#c62828] hover:bg-[#a31b1b] text-white btn-lg">
                    <Calculator className="w-5 h-5" />
                    Get Bike Scrap Value
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link href="/contact" className="btn border border-white/20 text-white hover:bg-white/10 btn-lg">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <JsonLd
          data={buildWebPageGraph({
            path: '/scrap-rate',
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'Scrap Rate', path: '/scrap-rate' },
            ],
            extraNodes: [buildFaqNode(RATE_FAQ, '/scrap-rate')],
          })}
        />
      </main>

      <Footer />
      <MobileStickyBar />
    </>
  )
}
