import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import BikeCalculator from '@/components/BikeCalculator'
import { MapPin, Phone, Clock, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react'

// City data — admin-configurable in production
const CITY_DATA: Record<string, {
  city: string
  state: string
  slug: string
  description: string
  operatingHours: string
  bikeTypes: string[]
  faqs: { q: string; a: string }[]
}> = {
  delhi: {
    city: 'Delhi',
    state: 'Delhi',
    slug: 'delhi',
    description: 'BikeScrap provides bike scrapping and scrap value estimation services in Delhi. Whether your bike is old, damaged or non-running, get an estimated scrap value and request pickup from your location in Delhi.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged motorcycles', 'Scooters', 'Electric two-wheelers'],
    faqs: [
      { q: 'Do you pick up bikes from all areas of Delhi?', a: 'We provide pickup support across many areas of Delhi. Contact us with your specific location to confirm availability.' },
      { q: 'What is the estimated scrap value of a bike in Delhi?', a: 'Values depend on bike type, condition, and current rates. Use our calculator for an estimate.' },
    ],
  },
  mumbai: {
    city: 'Mumbai',
    state: 'Maharashtra',
    slug: 'mumbai',
    description: 'BikeScrap offers bike scrapping services in Mumbai and surrounding areas. Get an estimated scrap value for your old or damaged motorcycle or scooter in Mumbai.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters', 'Electric scooters'],
    faqs: [
      { q: 'Do you cover areas like Thane, Navi Mumbai?', a: 'Please contact us with your specific location in the Mumbai metro area to confirm service availability.' },
      { q: 'How is scrap value calculated in Mumbai?', a: 'Scrap value is based on bike weight, condition, and local Mumbai scrap rates. Use our calculator for an estimate.' },
    ],
  },
  haridwar: {
    city: 'Haridwar',
    state: 'Uttarakhand',
    slug: 'haridwar',
    description: 'BikeScrap provides bike scrapping and scrap value services in Haridwar, Uttarakhand. Old, non-running or damaged motorcycles and scooters accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged motorcycles', 'Old scooters'],
    faqs: [
      { q: 'Do you cover nearby areas like Roorkee?', a: 'We also serve Roorkee and nearby areas in the Haridwar region. Contact us to confirm.' },
      { q: 'What bikes do you accept in Haridwar?', a: 'All two-wheelers — motorcycles, scooters, running and non-running.' },
    ],
  },
  dehradun: {
    city: 'Dehradun',
    state: 'Uttarakhand',
    slug: 'dehradun',
    description: 'BikeScrap provides bike scrapping services in Dehradun. Get an estimated scrap value for your old, damaged or non-running motorcycle or scooter.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged motorcycles', 'Old scooters'],
    faqs: [
      { q: 'Do you cover Rishikesh and Mussoorie?', a: 'Rishikesh and nearby areas may be covered. Please contact us to confirm service availability in your specific location.' },
      { q: 'How does bike scrap pickup work in Dehradun?', a: 'Request a pickup through our website or call us. We\'ll schedule based on your preferred date and availability.' },
    ],
  },
  noida: {
    city: 'Noida',
    state: 'Uttar Pradesh',
    slug: 'noida',
    description: 'BikeScrap offers bike scrapping and pickup services in Noida, Uttar Pradesh. All bike conditions accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    faqs: [
      { q: 'Do you cover Greater Noida?', a: 'Please contact us to confirm service coverage in Greater Noida.' },
    ],
  },
  bangalore: {
    city: 'Bangalore',
    state: 'Karnataka',
    slug: 'bangalore',
    description: 'BikeScrap provides bike scrapping services in Bangalore. Get an estimated scrap value for your old motorcycle or scooter in Bangalore.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters', 'Electric two-wheelers'],
    faqs: [
      { q: 'Do you serve all areas in Bangalore?', a: 'We serve most areas of Bangalore. Contact us with your location to confirm.' },
    ],
  },
  pune: {
    city: 'Pune',
    state: 'Maharashtra',
    slug: 'pune',
    description: 'BikeScrap provides bike scrapping and pickup services in Pune. Old, damaged, or non-running motorcycles and scooters accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    faqs: [
      { q: 'Do you serve Pimpri-Chinchwad?', a: 'Please contact us to confirm service availability in Pimpri-Chinchwad and surrounding Pune areas.' },
    ],
  },
  hyderabad: {
    city: 'Hyderabad',
    state: 'Telangana',
    slug: 'hyderabad',
    description: 'BikeScrap offers bike scrapping services in Hyderabad and Secunderabad. Motorcycles and scooters of all conditions accepted.',
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'Scooters'],
    faqs: [
      { q: 'Do you cover Secunderabad?', a: 'Yes, we generally cover the greater Hyderabad area including Secunderabad. Contact us to confirm.' },
    ],
  },
}

// Generate fallback for cities not in the data
function getCityData(slug: string) {
  if (CITY_DATA[slug]) return CITY_DATA[slug]
  // Generic fallback for any valid city
  const cityName = slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ')
  return {
    city: cityName,
    state: 'India',
    slug,
    description: `BikeScrap provides bike scrapping and scrap value estimation services in ${cityName}. Get an estimated scrap value for your old, damaged or non-running motorcycle or scooter.`,
    operatingHours: 'Mon–Sat: 9 AM – 6 PM',
    bikeTypes: ['Old motorcycles', 'Non-running bikes', 'Damaged bikes', 'All scooters'],
    faqs: [
      {
        q: `Do you provide bike scrap pickup in ${cityName}?`,
        a: `Please contact us to confirm service availability and pickup scheduling in ${cityName}.`,
      },
    ],
  }
}

const VALID_SLUGS = Object.keys(CITY_DATA)

type Props = { params: Promise<{ city: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params
  const data = getCityData(slug)
  return {
    title: `Bike Scrap in ${data.city} — Old Bike Scrapping Service | BikeScrap`,
    description: `Bike scrapping service in ${data.city}, ${data.state}. Get an estimated scrap value for your old, damaged or non-running motorcycle or scooter in ${data.city}.`,
    alternates: { canonical: `https://bikescrap.in/locations/${slug}` },
    robots: VALID_SLUGS.includes(slug) ? 'index, follow' : 'noindex',
  }
}

export async function generateStaticParams() {
  return VALID_SLUGS.map((city) => ({ city }))
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params
  const data = getCityData(slug)

  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f9fafb 0%, #f0fdf4 100%)' }}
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
                <p className="text-gray-700 text-lg leading-relaxed mb-6">{data.description}</p>

                {/* Service Info */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white border border-gray-200 rounded-xl p-3.5">
                    <Clock className="w-4 h-4 text-green-400 mb-1.5" />
                    <p className="text-xs text-gray-500 mb-0.5">Operating Hours</p>
                    <p className="text-sm text-gray-800 font-medium">{data.operatingHours}</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-3.5">
                    <Phone className="w-4 h-4 text-green-400 mb-1.5" />
                    <p className="text-xs text-gray-500 mb-0.5">Contact</p>
                    <a href="tel:+919319883351" className="text-sm text-gray-800 font-medium hover:text-green-400">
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
                        <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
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
                      <span className="font-display font-600 text-sm text-gray-900 pr-4">{faq.q}</span>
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

        {/* Internal links */}
        <section className="section">
          <div className="container-wide max-w-3xl">
            <h2 className="font-display font-700 text-lg text-gray-900 mb-4">Related Pages</h2>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Bike Scrap Value', href: '/bike-scrap-value' },
                { label: 'Bike Scrap Process', href: '/bike-scrap-process' },
                { label: 'Documents Required', href: '/documents-required' },
                { label: 'All Locations', href: '/locations' },
                { label: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:text-gray-900 hover:border-white/[0.12] transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: `BikeScrap ${data.city}`,
              description: data.description,
              url: `https://bikescrap.in/locations/${slug}`,
              telephone: '+91-9319883351',
              openingHours: 'Mo-Sa 09:00-18:00',
              areaServed: { '@type': 'City', name: data.city },
              '@id': `https://bikescrap.in/locations/${slug}`,
            }),
          }}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
