import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import { MapPin, ArrowRight, Phone, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Bike Scrap Service Locations — Cities We Serve | BikeScrap',
  description:
    'BikeScrap operates in select cities across India including Delhi, Mumbai, Bangalore, Pune, Haridwar, Dehradun, Noida and more. Check if we serve your city.',
  alternates: { canonical: 'https://bikescrap.in/locations' },
}

const LOCATIONS = [
  { city: 'Delhi', state: 'Delhi', slug: 'delhi', available: true },
  { city: 'Mumbai', state: 'Maharashtra', slug: 'mumbai', available: true },
  { city: 'Bangalore', state: 'Karnataka', slug: 'bangalore', available: true },
  { city: 'Pune', state: 'Maharashtra', slug: 'pune', available: true },
  { city: 'Hyderabad', state: 'Telangana', slug: 'hyderabad', available: true },
  { city: 'Chennai', state: 'Tamil Nadu', slug: 'chennai', available: true },
  { city: 'Haridwar', state: 'Uttarakhand', slug: 'haridwar', available: true },
  { city: 'Dehradun', state: 'Uttarakhand', slug: 'dehradun', available: true },
  { city: 'Noida', state: 'Uttar Pradesh', slug: 'noida', available: true },
  { city: 'Gurgaon', state: 'Haryana', slug: 'gurgaon', available: true },
  { city: 'Ahmedabad', state: 'Gujarat', slug: 'ahmedabad', available: true },
  { city: 'Jaipur', state: 'Rajasthan', slug: 'jaipur', available: true },
  { city: 'Lucknow', state: 'Uttar Pradesh', slug: 'lucknow', available: true },
  { city: 'Kolkata', state: 'West Bengal', slug: 'kolkata', available: true },
  { city: 'Surat', state: 'Gujarat', slug: 'surat', available: true },
  { city: 'Rishikesh', state: 'Uttarakhand', slug: 'rishikesh', available: true },
  { city: 'Roorkee', state: 'Uttarakhand', slug: 'roorkee', available: true },
  { city: 'Chandigarh', state: 'Chandigarh', slug: 'chandigarh', available: true },
]

export default function LocationsPage() {
  const states = [...new Set(LOCATIONS.map((l) => l.state))].sort()

  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f9fafb 0%, #f0fdf4 100%)' }}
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
              BikeScrap currently operates in select cities across India. Click on your city to see local service details.
            </p>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 max-w-md">
              <MapPin className="w-4 h-4 text-green-400 flex-shrink-0" />
              <p className="text-sm text-gray-700">
                Don&apos;t see your city? <Link href="/contact" className="text-green-400 hover:text-green-300">Contact us</Link> — we may still be able to help.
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
              {LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="location-card group"
                >
                  <div className="flex items-start justify-between mb-1.5">
                    <MapPin className="w-4 h-4 text-gray-400 group-hover:text-green-400 transition-colors" />
                    {loc.available && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                    )}
                  </div>
                  <h3 className="font-display font-600 text-gray-900 text-sm group-hover:text-green-400 transition-colors">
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
                We are continuously adding new service areas. If your city is not listed, please get in touch — we may be able to assist or can let you know when we expand to your area.
              </p>
              <Link href="/contact" id="locations-contact-cta" className="btn btn-primary btn-sm">
                <Phone className="w-4 h-4" />
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              name: 'BikeScrap Service Locations',
              itemListElement: LOCATIONS.map((loc, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: `Bike Scrap ${loc.city}`,
                url: `https://bikescrap.in/locations/${loc.slug}`,
              })),
            }),
          }}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
