import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import BikeCalculator from '@/components/BikeCalculator'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildFaqNode, buildServiceNode, buildWebPageGraph } from '@/lib/schema'
import { ArrowRight, CheckCircle2, Bike, FileText, Truck, Wrench, CreditCard, Recycle, ChevronDown, AlertCircle } from 'lucide-react'

const PAGE_TITLE = 'Bike Scrapping Service — Old & Damaged Bike Scrap'
const PAGE_DESCRIPTION =
  'Bike scrapping service for old, damaged, non-running and accident motorcycles and scooters. Check scrap value, process, and request pickup.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/bike-scrap',
  keywords: ['bike scrapping service', 'old motorcycle scrap', 'non running bike scrap'],
})

const ACCEPTED_BIKES = [
  { type: 'Old Motorcycles', desc: 'Any old motorcycle regardless of how long it has been unused' },
  { type: 'Non-Running Bikes', desc: 'Engine seized, battery dead, fuel system issues — all accepted' },
  { type: 'Damaged Motorcycles', desc: 'Body damage, bent frame, broken parts — still has scrap value' },
  { type: 'Accident-Damaged Bikes', desc: 'Post-accident bikes, even total losses, can be scrapped' },
  { type: 'Old Scooters', desc: 'All brands of scooters — running, non-running or damaged' },
  { type: 'Damaged Scooters', desc: 'Scooters with mechanical or body damage accepted' },
  { type: 'Electric Two-Wheelers', desc: 'Electric scooters and motorcycles — handled with appropriate care' },
  { type: 'End-of-Life Bikes', desc: 'Bikes whose repair cost exceeds their market value' },
]

const PROCESS_STEPS = [
  {
    num: '01',
    icon: Bike,
    title: 'Submit Your Bike Details',
    desc: 'Use our online form or call us to tell us about your bike — type, brand, model, year, condition and your location.',
  },
  {
    num: '02',
    icon: CreditCard,
    title: 'Get Estimated Scrap Value',
    desc: 'Receive an estimated scrap value range based on your bike details and current market rates. This is an estimate, not a guaranteed price.',
  },
  {
    num: '03',
    icon: Truck,
    title: 'Request Pickup (Optional)',
    desc: 'If you wish to proceed, request a pickup. We\'ll coordinate based on your preferred date and location.',
  },
  {
    num: '04',
    icon: Wrench,
    title: 'Physical Inspection',
    desc: 'Our team inspects the bike to verify its actual condition. The final offer is made after this step.',
  },
  {
    num: '05',
    icon: CreditCard,
    title: 'Final Offer & Agreement',
    desc: 'A final price is shared based on actual inspection. You choose whether to accept it.',
  },
  {
    num: '06',
    icon: Recycle,
    title: 'Pickup & Scrapping',
    desc: 'The bike is collected and sent for responsible scrapping and recycling.',
  },
  {
    num: '07',
    icon: FileText,
    title: 'Documentation',
    desc: 'Applicable paperwork is completed to formally record the scrapping and de-registration.',
  },
]

const FAQ_BIKE_SCRAP = [
  {
    q: 'What is bike scrapping?',
    a: 'Bike scrapping is the process of dismantling an old, damaged or end-of-life motorcycle or scooter for its recyclable materials — primarily steel, aluminium and other metals. The owner receives a payment based on the scrap value of the bike.',
  },
  {
    q: 'Who can scrap a bike?',
    a: 'Any individual who legally owns a bike can scrap it. You will typically need to provide proof of ownership (Registration Certificate) and valid ID. If the bike is under finance, a No Objection Certificate from the lender may be needed.',
  },
  {
    q: 'Is a non-running bike worth scrapping?',
    a: 'Yes. Non-running bikes still have scrap metal value. The condition affects the estimated price, but a non-functional bike is still valuable as raw material.',
  },
  {
    q: 'How long does the scrapping process take?',
    a: 'The timeline varies based on scheduling, location and documentation. Generally, from inquiry to completion it can take a few days to a couple of weeks depending on factors like pickup availability and inspection scheduling.',
  },
  {
    q: 'Can I scrap a bike if I have lost the RC?',
    a: 'This is a complex situation that depends on the RTO and applicable rules in your state. It is advisable to contact your local RTO or consult with us to understand the options available.',
  },
]

export default function BikeScrapPage() {
  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        {/* Hero */}
        <section
          className="relative pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Bike Scrap</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="section-label mb-4">
                  <Bike className="w-3.5 h-3.5" />
                  Bike Scrapping Service
                </div>
                <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
                  Scrap Your Old or Damaged Bike
                </h1>
                <p className="text-gray-700 text-lg leading-relaxed mb-5">
                  Whether your bike is old, non-running, damaged or simply not worth repairing — we help you understand its estimated scrap value and take the next steps.
                </p>
                <aside aria-label="Quick answer" className="mb-6 p-4 rounded-xl bg-white border border-slate-200 border-l-4 border-l-[#c62828]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#b91c1c] mb-1">Quick Answer</p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    BikeScrap accepts old, non-running, accident-damaged, and electric two-wheelers across 18 Indian cities—providing instant online scrap estimates, on-site inspection, doorstep pickup, and responsible metal recycling.
                  </p>
                </aside>
                <div className="flex flex-wrap gap-3">
                  <Link href="#calculator" id="bike-scrap-cta" className="btn btn-primary">
                    Get Estimated Value
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/bike-scrap-process" className="btn btn-secondary">
                    View Full Process
                  </Link>
                </div>
              </div>
              <div>
                <BikeCalculator />
              </div>
            </div>
          </div>
        </section>

        {/* What Bike Scrapping Means */}
        <section className="section" aria-labelledby="what-scrapping-heading">
          <div className="container-wide">
            <div className="max-w-3xl">
              <h2 id="what-scrapping-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-4">
                What Does Bike Scrapping Mean?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Bike scrapping — also called two-wheeler scrapping or motorcycle recycling — is the process of retiring a vehicle by dismantling it for its component materials. Unlike selling a used bike to another rider, scrapping treats the bike as raw material: its steel frame, aluminium engine casing, copper wiring and other metals are recovered and reused in manufacturing.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Scrapping is typically the best option when a bike is too old to sell, too damaged to be road-worthy, costs more to repair than its market value, or has been non-running for a long time with little prospect of restoration.
              </p>
              <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-[#c62828] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">
                  <strong className="text-gray-900">Important:</strong> All estimated scrap values provided by BikeScrap are indicative ranges. The final price is determined after physical inspection of your bike.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Types Accepted */}
        <section className="section bg-gray-50" id="calculator" aria-labelledby="accepted-heading">
          <div className="container-wide">
            <div className="text-center mb-10">
              <h2 id="accepted-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-3">
                Types of Bikes We Accept for Scrapping
              </h2>
              <p className="text-gray-600 max-w-lg mx-auto">
                We accept all two-wheelers — motorcycles, scooters and electric vehicles. Condition does not disqualify a bike.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ACCEPTED_BIKES.map((bike) => (
                <div key={bike.type} className="card-surface p-4">
                  <CheckCircle2 className="w-5 h-5 text-[#c62828] mb-2.5" />
                  <h3 className="font-display font-600 text-sm text-gray-900 mb-1">{bike.type}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{bike.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="section" aria-labelledby="process-heading">
          <div className="container-wide">
            <div className="text-center mb-10">
              <h2 id="process-heading" className="font-display font-800 text-2xl md:text-3xl text-gray-900 mb-3">
                How Bike Scrapping Works at BikeScrap
              </h2>
              <p className="text-gray-600 max-w-lg mx-auto text-sm">
                A straightforward process from inquiry to completion.
              </p>
            </div>

            <div className="space-y-4 max-w-3xl mx-auto">
              {PROCESS_STEPS.map((step, i) => (
                <div key={step.num} className="flex items-start gap-5 group">
                  <div className="flex flex-col items-center">
                    <div className="process-number">{step.num}</div>
                    {i < PROCESS_STEPS.length - 1 && (
                      <div className="w-px flex-1 min-h-[2rem] bg-gradient-to-b from-[#0b1c2c] to-transparent mt-2" />
                    )}
                  </div>
                  <div className="card-surface p-5 flex-1">
                    <div className="flex items-center gap-2.5 mb-2">
                      <step.icon className="w-4 h-4 text-[#c62828]" />
                      <h3 className="font-display font-600 text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section bg-gray-50" aria-labelledby="faq-bike-scrap">
          <div className="container-wide">
            <div className="text-center mb-10">
              <h2 id="faq-bike-scrap" className="font-display font-800 text-2xl md:text-3xl text-gray-900">
                Frequently Asked Questions — Bike Scrapping
              </h2>
            </div>
            <div className="max-w-3xl mx-auto space-y-2">
              {FAQ_BIKE_SCRAP.map((faq) => (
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

        {/* CTA */}
        <section className="section">
          <div className="container-wide text-center">
            <h2 className="font-display font-800 text-3xl text-gray-900 mb-4">
              Ready to Scrap Your Bike?
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Get an estimated scrap value in minutes. No commitment, no pressure.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="#calculator" id="bike-scrap-bottom-cta" className="btn btn-primary btn-lg">
                Get Scrap Value
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="btn btn-secondary btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        <JsonLd
          data={buildWebPageGraph({
            path: '/bike-scrap',
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'Bike Scrap', path: '/bike-scrap' },
            ],
            extraNodes: [
              buildServiceNode({
                name: 'Bike Scrapping Service',
                description:
                  'Bike scrapping and recycling service for old, damaged and non-running motorcycles and scooters.',
                path: '/bike-scrap',
              }),
              buildFaqNode(FAQ_BIKE_SCRAP, '/bike-scrap'),
            ],
          })}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
