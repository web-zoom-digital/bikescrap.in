import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import BikeCalculator from '@/components/BikeCalculator'
import JsonLd from '@/components/JsonLd'
import {
  CITY_BY_SLUG,
  VALID_CITY_SLUGS,
  getCityBySlug,
} from '@/lib/locations'
import { createPageMetadata } from '@/lib/metadata'
import {
  buildFaqNode,
  buildLocalBusinessNode,
  buildWebPageGraph,
} from '@/lib/schema'
import { MapPin, Phone, Clock, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react'

type Props = { params: Promise<{ city: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params
  const data = getCityBySlug(slug)

  if (!data) {
    return createPageMetadata({
      title: 'Location Not Found',
      description: 'Requested bike scrap service location was not found.',
      path: `/locations/${slug}`,
      noIndex: true,
    })
  }

  return createPageMetadata({
    title: `Bike Scrap in ${data.city} — Old Bike Pickup & Value`,
    description: `Bike scrapping service in ${data.city}, ${data.state}. Get an estimated scrap value for your old, damaged or non-running motorcycle or scooter in ${data.city}.`,
    path: `/locations/${slug}`,
    keywords: [
      `bike scrap in ${data.city.toLowerCase()}`,
      `scrap bike pickup ${data.city.toLowerCase()}`,
      `old bike scrap value ${data.city.toLowerCase()}`,
      `two wheeler scrap ${data.city.toLowerCase()}`,
    ],
  })
}

export async function generateStaticParams() {
  return VALID_CITY_SLUGS.map((city) => ({ city }))
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params
  const data = getCityBySlug(slug)
  if (!data) notFound()

  const nearbyCities = data.nearbyCitySlugs
    .map((s) => CITY_BY_SLUG[s])
    .filter((c): c is NonNullable<typeof c> => Boolean(c))

  const extraNodes: Array<Record<string, unknown>> = [
    buildLocalBusinessNode(data),
  ]
  if (data.faqs.length > 0) {
    extraNodes.push(buildFaqNode(data.faqs, `/locations/${slug}`))
  }

  const schema = buildWebPageGraph({
    path: `/locations/${slug}`,
    name: `Bike Scrap Service in ${data.city}`,
    description: data.description,
    dateModified: data.lastModified,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations' },
      { name: data.city, path: `/locations/${slug}` },
    ],
    extraNodes,
  })

  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link href="/locations" className="hover:text-gray-700">Locations</Link>
              <span>/</span>
              <span className="text-gray-700">{data.city}</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="section-label mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  {data.city}, {data.state}
                </div>
                <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
                  Bike Scrap Service in {data.city}
                </h1>
                <p className="text-gray-700 text-lg leading-relaxed mb-5">{data.description}</p>

                {/* Answer-First AEO Block */}
                <aside
                  aria-label={`${data.city} service overview`}
                  className="mb-6 p-4 rounded-xl bg-white border border-slate-200 border-l-4 border-l-[#c62828]"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#b91c1c] mb-1">
                    {data.regionNote}
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed mb-2">{data.quickAnswer}</p>
                  <p className="text-xs text-gray-500">
                    Areas commonly covered: {data.nearbyAreas.join(', ')}
                  </p>
                </aside>

                {/* Service Info */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white border border-gray-200 rounded-xl p-3.5">
                    <Clock className="w-4 h-4 text-[#c62828] mb-1.5" />
                    <p className="text-xs text-gray-500 mb-0.5">Operating Hours</p>
                    <p className="text-sm text-gray-800 font-medium">{data.operatingHours}</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-3.5">
                    <Phone className="w-4 h-4 text-[#c62828] mb-1.5" />
                    <p className="text-xs text-gray-500 mb-0.5">Contact</p>
                    <a href="tel:+919319883351" className="text-sm text-gray-800 font-medium hover:text-[#c62828]">
                      +91-9319883351
                    </a>
                  </div>
                </div>

                {/* Bike Types */}
                <div className="mb-6">
                  <h2 className="font-display font-700 text-sm text-gray-600 uppercase tracking-wider mb-3">
                    Bikes Accepted in {data.city}
                  </h2>
                  <ul className="space-y-1.5">
                    {data.bikeTypes.map((type) => (
                      <li key={type} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-[#c62828] flex-shrink-0" />
                        {type}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href="/contact" id={`location-${slug}-cta`} className="btn btn-primary">
                  Request Pickup in {data.city}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div>
                <BikeCalculator />
              </div>
            </div>
          </div>
        </section>

        {/* Local FAQs */}
        {data.faqs.length > 0 && (
          <section className="section bg-gray-50" aria-labelledby={`faq-${slug}-heading`}>
            <div className="container-wide max-w-3xl">
              <h2 id={`faq-${slug}-heading`} className="font-display font-800 text-2xl text-gray-900 mb-6">
                Common Questions — Bike Scrap in {data.city}
              </h2>
              <div className="space-y-2">
                {data.faqs.map((faq) => (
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
        )}

        {/* Internal links & Nearby Cities */}
        <section className="section">
          <div className="container-wide max-w-3xl space-y-8">
            {nearbyCities.length > 0 && (
              <div>
                <h2 className="font-display font-700 text-lg text-gray-900 mb-3">
                  Nearby Service Cities
                </h2>
                <div className="flex flex-wrap gap-2">
                  {nearbyCities.map((nc) => (
                    <Link
                      key={nc.slug}
                      href={`/locations/${nc.slug}`}
                      className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-[#c62828] hover:border-[#c62828]/40 transition-all"
                    >
                      Bike Scrap in {nc.city}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="font-display font-700 text-lg text-gray-900 mb-4">Related Pages</h2>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Bike Scrap Value', href: '/bike-scrap-value' },
                  { label: 'Today’s Scrap Rates', href: '/scrap-rate' },
                  { label: 'Bike Scrap Process', href: '/bike-scrap-process' },
                  { label: 'Documents Required', href: '/documents-required' },
                  { label: 'All Locations', href: '/locations' },
                  { label: 'Contact Us', href: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-[#c62828] hover:border-[#c62828]/40 transition-all"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <JsonLd data={schema} />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
