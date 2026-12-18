import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { LOCATIONS_LIST } from '@/lib/locations'
import { createPageMetadata } from '@/lib/metadata'
import { buildWebPageGraph } from '@/lib/schema'
import { absoluteUrl } from '@/lib/site-config'
import { MapPin, Phone, CheckCircle2 } from 'lucide-react'

const PAGE_TITLE = 'Bike Scrap Service Locations — Cities We Serve'
const PAGE_DESCRIPTION =
  'BikeScrap serves 18 Indian cities including Delhi, Mumbai, Bangalore, Pune, Hyderabad, Chennai, Haridwar, Dehradun, and Noida. Check pickup near you.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/locations',
  keywords: ['bike scrap near me', 'bike scrap cities india', 'two wheeler scrap pickup locations'],
})

export default function LocationsPage() {
  const schema = buildWebPageGraph({
    path: '/locations',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations' },
    ],
    extraNodes: [
      {
        '@type': 'ItemList',
        name: 'BikeScrap Service Locations',
        itemListElement: LOCATIONS_LIST.map((loc, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `Bike Scrap in ${loc.city}`,
          url: absoluteUrl(`/locations/${loc.slug}`),
        })),
      },
    ],
  })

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
              <span className="text-gray-700">Locations</span>
            </nav>
            <div className="section-label mb-4">
              <MapPin className="w-3.5 h-3.5" />
              Service Cities
            </div>
            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
              Bike Scrap Service Locations
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mb-6">
              BikeScrap currently operates in 18 cities across India. Select your city to check local bike scrap estimates, accepted two-wheelers, and pickup availability.
            </p>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 max-w-md">
              <MapPin className="w-4 h-4 text-[#c62828] flex-shrink-0" />
              <p className="text-sm text-gray-700">
                Don&apos;t see your city? <Link href="/contact" className="text-[#c62828] hover:text-[#a31b1b] font-medium">Contact us</Link> — we may still be able to help.
              </p>
            </div>
          </div>
        </section>

        {/* Location Grid */}
        <section className="section" aria-labelledby="locations-grid-heading">
          <div className="container-wide">
            <h2 id="locations-grid-heading" className="font-display font-800 text-2xl text-gray-900 mb-8">
              Cities We Serve
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {LOCATIONS_LIST.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="location-card group"
                >
                  <div className="flex items-start justify-between mb-1.5">
                    <MapPin className="w-4 h-4 text-gray-400 group-hover:text-[#c62828] transition-colors" />
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c62828]" />
                  </div>
                  <h3 className="font-display font-600 text-gray-900 text-sm group-hover:text-[#c62828] transition-colors">
                    {loc.city}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">{loc.state}</p>
                </Link>
              ))}
            </div>

            {/* Expansion note */}
            <div className="mt-10 card-surface p-6 max-w-2xl">
              <h3 className="font-display font-600 text-gray-900 mb-2">Expanding Coverage</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                We are continuously adding new service areas. If your city is not listed, please get in touch — we may be able to assist or let you know when we expand to your area.
              </p>
              <Link href="/contact" id="locations-contact-cta" className="btn btn-primary btn-sm">
                <Phone className="w-4 h-4" />
                Contact Us
              </Link>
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
