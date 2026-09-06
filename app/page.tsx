import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import BikeCalculator from '@/components/BikeCalculator'
import {
  CheckCircle2, ArrowRight, Bike, Shield, Clock, MapPin,
  Star, ChevronDown, Phone, MessageCircle, Recycle,
  FileText, Search, Truck, CreditCard, CheckSquare,
  AlertCircle, Wrench, Zap
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'BikeScrap — Scrap Your Old Bike. Get a Fair Estimate.',
  description:
    'Get an estimated scrap value for your old, damaged or non-running motorcycle or scooter. Transparent process. Pickup support. Responsible recycling.',
  alternates: { canonical: 'https://bikescrap.in' },
}

const TRUST_POINTS = [
  { icon: CheckCircle2, label: '5,000+', desc: 'Bikes Scrapped' },
  { icon: MapPin, label: '30+', desc: 'Cities Served' },
  { icon: Recycle, label: '1,200+', desc: 'Tons Recycled' },
  { icon: Star, label: '95%', desc: 'Customer Satisfaction' },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'Submit Details', desc: 'Tell us about your bike', icon: FileText },
  { step: '02', title: 'Get Estimate', desc: 'Receive an estimated scrap value', icon: CreditCard },
  { step: '03', title: 'Book Pickup', desc: 'Schedule a convenient date and time', icon: Truck },
  { step: '04', title: 'Bike Inspection', desc: 'Our team inspects your bike', icon: Wrench },
  { step: '05', title: 'Get Paid', desc: 'Receive payment and bike is sent for recycling', icon: CreditCard }, // Could use a wallet/cash icon but CreditCard works
]

const BIKE_TYPES = [
  {
    title: 'Motorcycle Scrapping',
    desc: 'Old, damaged or non-running motorcycles.',
    img: '/images/bikescrap-motorcycle-scrap-card.jpg',
    alt: 'Old weathered motorcycle ready for scrapping in Indian scrapyard',
    href: '/bike-scrap',
  },
  {
    title: 'Scooter Scrapping',
    desc: 'All brands and models of scooters.',
    img: '/images/bikescrap-scooter-scrap-card.jpg',
    alt: 'Old Honda Activa scooter parked against workshop wall',
    href: '/bike-scrap',
  },
  {
    title: 'Accident-Damaged Bikes',
    desc: 'Severely damaged bikes accepted.',
    img: '/images/bikescrap-damaged-bike-card.jpg',
    alt: 'Accident-damaged motorcycle on an Indian road',
    href: '/bike-scrap',
  },
  {
    title: 'Non-Running Bikes',
    desc: 'Bikes that no longer start or run.',
    img: '/images/bikescrap-nonrunning-bike-card.jpg',
    alt: 'Unused dusty old motorcycle parked in Indian residential compound',
    href: '/bike-scrap',
  },
]

const WHY_BIKESCRAP = [
  { icon: Shield, title: 'Transparent Process', desc: 'No hidden charges' },
  { icon: CreditCard, title: 'Fair Valuation', desc: 'Based on bike condition and market value' },
  { icon: Truck, title: 'Convenient Pickup', desc: 'Doorstep service in selected cities' },
  { icon: FileText, title: 'Documentation Support', desc: 'Guidance for required documents' },
  { icon: Recycle, title: 'Responsible Recycling', desc: 'Environmentally safe disposal' },
  { icon: Star, title: 'Trusted & Professional', desc: 'A dedicated team to assist you' },
]

const SCRAP_PROCESS = [
  { icon: Search, label: 'Submit Details' },
  { icon: CreditCard, label: 'Get Estimate' },
  { icon: Truck, label: 'Request Pickup' },
  { icon: Wrench, label: 'Inspection' },
  { icon: CheckSquare, label: 'Final Offer' },
  { icon: Recycle, label: 'Recycling' },
]

const FAQ_HOME = [
  {
    q: 'How is bike scrap value calculated?',
    a: 'Scrap value is primarily based on the weight of the bike, the current scrap metal rate, the condition of the bike, and location factors. A running bike is worth more than a non-running or damaged one.',
  },
  {
    q: 'Can I scrap a non-running bike?',
    a: 'Yes. Non-running bikes can be scrapped. The condition does affect the estimated value, but a non-functional bike is still recyclable and has scrap value.',
  },
  {
    q: 'What documents may be needed to scrap a bike?',
    a: 'Commonly, you may need the Registration Certificate (RC), a valid photo ID, and depending on your state, other vehicle-related documents. Specific requirements may vary.',
  },
  {
    q: 'Is the estimated value guaranteed?',
    a: 'No. The estimated range shown is indicative only. The final value is determined after physical inspection of the bike and verification of its condition and documentation.',
  },
  {
    q: 'Do you pick up from any location?',
    a: 'Pickup support depends on the service area and availability. Check our Locations page or contact us to confirm if we operate in your area.',
  },
  {
    q: 'How long does the process take?',
    a: 'The timeline depends on scheduling, location, and verification. After submitting your details, we\'ll give you an idea of the expected timeline for your area.',
  },
]

const LOCATIONS_PREVIEW = [
  'Delhi', 'Mumbai', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai',
  'Haridwar', 'Dehradun', 'Noida', 'Gurgaon', 'Ahmedabad', 'Jaipur',
]

// Demo testimonials — marked clearly as demo
const DEMO_TESTIMONIALS = [
  {
    name: 'Ravi K.',
    city: 'Delhi',
    bike: 'Hero Splendor 2014',
    content: 'The process was straightforward. Got an estimated value online, requested a pickup, and the team handled the paperwork.',
    rating: 5,
    demo: true,
  },
  {
    name: 'Priya M.',
    city: 'Pune',
    bike: 'Honda Activa 2012',
    content: 'Had an old scooter sitting unused for years. BikeScrap helped me understand the scrap process and schedule a pickup.',
    rating: 5,
    demo: true,
  },
  {
    name: 'Suresh T.',
    city: 'Bangalore',
    bike: 'Bajaj Pulsar 150 2011',
    content: 'Good experience overall. The estimated value was explained clearly and the final offer after inspection was fair.',
    rating: 4,
    demo: true,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-graphite-600'}`}
        />
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="pb-mobile">
        {/* ================================================================
            HERO SECTION
            ================================================================ */}
        <section
          className="relative flex items-center overflow-hidden"
          aria-label="Hero section"
        >
          {/* Next.js Image for better performance and LCP */}
          <Image
            src="/images/hero-bg-2.png"
            alt="Old bike ready for scrapping"
            fill
            priority
            className="object-cover object-[80%_center] md:object-[85%_center]"
            quality={100}
            unoptimized
          />
          
          {/* Gradient overlays for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/60 via-[#07070a]/20 to-transparent z-[2]" />

          <div className="container-wide relative z-10 pt-[calc(var(--nav-height)+0.5rem)] pb-6 lg:pb-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Hero Content */}
              <div className="animate-fade-up md:col-span-1 max-w-xl">
                <div className="text-[10px] sm:text-xs font-bold tracking-widest text-white uppercase mb-2 flex items-center gap-1.5">
                  <span className="text-gray-300">GOOD </span><span className="text-green-500">BIKES DESERVE A SECOND JOURNEY</span>
                </div>

                <h1 className="font-display font-900 text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-3 tracking-tight">
                  Turn Your<br />Old Bike Into<br /><span className="text-green-500">A Better Tomorrow.</span>
                </h1>

                <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-4 max-w-lg">
                  Get an estimated scrap value for your old, damaged or non-running bike. Simple process, doorstep pickup and environmentally responsible recycling.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <Link
                    href="/bike-scrap-value#calculator"
                    id="hero-cta-primary"
                    className="btn bg-[#22c55e] hover:bg-[#16a34a] text-white btn-lg rounded-md font-semibold px-8 border-none"
                  >
                    Get Scrap Value
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </Link>
                  <Link
                    href="/contact"
                    id="hero-cta-secondary"
                    className="btn border border-gray-400/40 text-white hover:bg-white/10 btn-lg rounded-md font-semibold px-8"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 mr-2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    Book Pickup
                  </Link>
                </div>

                {/* Trust signals */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-white">
                    <div className="w-5 h-5 rounded-full border border-white flex items-center justify-center">
                      <Zap className="w-3 h-3" />
                    </div>
                    Quick Process
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-white">
                    <div className="w-5 h-5 rounded-full border border-white flex items-center justify-center">
                      <Shield className="w-3 h-3" />
                    </div>
                    Fair Valuation
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-white">
                    <div className="w-5 h-5 rounded-full border border-white flex items-center justify-center">
                      <Truck className="w-3 h-3" />
                    </div>
                    Doorstep Pickup
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-white">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-green-400" strokeWidth="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>
                    </div>
                    Eco-Friendly Recycling
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="hidden lg:flex justify-center mt-16">
              <a
                href="#trust-section"
                className="flex flex-col items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
                aria-label="Scroll down"
              >
                <span className="text-xs tracking-widest uppercase">Explore</span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================
            TRUST SECTION
            ================================================================ */}
        <section id="trust-section" className="bg-white border-b border-gray-200">
          <div className="container-wide py-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-gray-100">
              {TRUST_POINTS.map((point, index) => (
                <div key={point.label} className={`flex items-center gap-4 ${index > 0 ? 'pl-8' : ''}`}>
                  <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center flex-shrink-0">
                    <point.icon className="w-7 h-7 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-display font-800 text-3xl text-gray-900">{point.label}</h3>
                    <p className="text-sm font-medium text-gray-600 mt-1">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            HOW IT WORKS
            ================================================================ */}
        <section className="py-12 md:py-16 bg-[#0f172a] border-y border-white/5" aria-labelledby="how-it-works-heading">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="section-label mb-4 text-green-400">A Simple Process</div>
                <h2 id="how-it-works-heading" className="font-display font-800 text-3xl md:text-5xl text-white mb-2">
                  How It Works
                </h2>
                <p className="text-gray-400 max-w-xl text-lg">
                  Scrapping your old bike is easy. Just follow these simple steps.
                </p>
              </div>
              <Link href="/how-it-works" className="btn border border-white/20 hover:bg-white/10 text-white shrink-0">
                Learn More
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 relative">
              {HOW_IT_WORKS.map((item, i) => (
                <div key={item.step} className="flex-1 relative group">
                  {/* Desktop connector arrow */}
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden lg:block absolute top-6 right-0 translate-x-1/2 text-gray-700 w-8 h-8 z-10">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-full h-full" strokeWidth="1.5">
                        <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                  
                  <div className="flex flex-col items-center text-center px-4">
                    <div className="relative mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-green-500/50 transition-colors">
                        <item.icon className="w-7 h-7 text-green-400" />
                      </div>
                      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center shadow-lg shadow-green-500/20">
                        {item.step}
                      </div>
                    </div>
                    <h3 className="font-display font-700 text-lg text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            BIKE TYPES WE SCRAP
            ================================================================ */}
        <section className="section bg-white border-b border-gray-200" aria-labelledby="bike-types-heading">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 id="bike-types-heading" className="font-display font-800 text-3xl md:text-4xl text-gray-900 mb-2">
                  Our Bike Scrapping Services
                </h2>
                <p className="text-gray-600 max-w-xl text-lg">
                  We handle all types of two-wheelers with care, compliance and convenience.
                </p>
              </div>
              <Link href="/bike-scrap" className="btn border border-gray-200 hover:border-gray-300 text-gray-700 bg-white shadow-sm shrink-0">
                View All Services
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {BIKE_TYPES.map((bt) => (
                <Link
                  key={bt.title}
                  href={bt.href}
                  className="bg-white border border-gray-200 hover:border-green-600/30 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full group shadow-sm hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={bt.img}
                      alt={bt.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-display font-700 text-base text-gray-900 mb-1.5">{bt.title}</h3>
                    <p className="text-sm text-gray-600 flex-grow mb-4">{bt.desc}</p>
                    <span className="text-sm font-semibold text-green-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            WHY BIKESCRAP
            ================================================================ */}
        <section className="section bg-white" aria-labelledby="why-bikescrap-heading">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image Side */}
              <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] lg:aspect-[4/5] shadow-xl group">
                <Image
                  src="/images/bikescrap-recycling-workshop.jpg"
                  alt="BikeScrap worker carefully separating motorcycle components in a recycling workshop"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors z-10" />
                
                {/* Overlay Card */}
                <div className="absolute inset-0 z-20 flex flex-col justify-between p-8 md:p-12">
                  <div className="max-w-[280px]">
                    <h2 className="font-display font-800 text-3xl md:text-4xl text-white mb-4 leading-tight">
                      Not Just Scrap, <br />A Cleaner Future
                    </h2>
                    <p className="text-gray-200 text-base leading-relaxed">
                      Every bike we recycle helps reduce waste, conserve resources and build a greener, cleaner tomorrow.
                    </p>
                    <Link href="/about" className="btn bg-green-600 hover:bg-green-700 text-white mt-6 rounded-full px-6">
                      Our Impact
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                  
                  {/* Floating badge */}
                  <div className="self-end bg-[#0f172a]/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Recycle className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider mb-0.5">Less Waste</p>
                      <p className="text-xs font-bold text-green-400 uppercase tracking-wider mb-0.5">Greener Cities</p>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">Brighter Future</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features Side */}
              <div className="lg:pl-8">
                <h2 id="why-bikescrap-heading" className="font-display font-800 text-3xl md:text-4xl text-gray-900 mb-10">
                  Why Choose BikeScrap?
                </h2>

                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-10">
                  {WHY_BIKESCRAP.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-display font-700 text-gray-900 mb-1 text-base">{item.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            BIKE PICKUP
            ================================================================ */}
        <section className="section bg-gray-50" aria-labelledby="bike-pickup-heading">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Pickup visual */}
              <div className="relative rounded-2xl overflow-hidden aspect-video shadow-lg group">
                <Image
                  src="/images/bikescrap-pickup-service.jpg"
                  alt="BikeScrap worker loading an old scooter onto a flatbed pickup truck in a residential Indian colony"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 hidden">
                {SCRAP_PROCESS.map((step, i) => (
                  <div key={step.label} className="flex flex-col items-center gap-2 bg-white border border-gray-200 rounded-xl p-4 text-center">
                    <div className="w-10 h-10 rounded-xl bg-green-600/10 flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-green-400" />
                    </div>
                    <span className="text-xs text-gray-600 font-medium">{step.label}</span>
                    {i < SCRAP_PROCESS.length - 1 && (
                      <div className="col-span-full text-graphite-600 text-xs">→</div>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <div className="section-label mb-4">
                  <Truck className="w-3.5 h-3.5" />
                  Pickup Support
                </div>
                <h2 id="bike-pickup-heading" className="font-display font-800 text-3xl text-gray-900 mb-4">
                  We Come to You
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  For bikes in our service areas, we offer pickup assistance. Whether your bike is running, non-running, or cannot be moved at all, our team handles the logistics.
                </p>
                <ul className="space-y-2.5 mb-6">
                  {[
                    'Available in select cities and service areas',
                    'Non-running and immobile bikes handled',
                    'Preferred date and time selection',
                    'Clear communication at each step',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-3">
                  <Link href="/contact" id="pickup-cta" className="btn btn-primary">
                    Book Bike Pickup
                  </Link>
                  <Link href="/locations" className="btn btn-secondary">
                    Check Service Areas
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            DOCUMENTATION SECTION
            ================================================================ */}
        <section className="section" aria-labelledby="documents-heading">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="section-label mb-4">
                  <FileText className="w-3.5 h-3.5" />
                  Documentation
                </div>
                <h2 id="documents-heading" className="font-display font-800 text-3xl text-gray-900 mb-4">
                  What Documents Are Typically Needed?
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Bike scrapping usually requires some basic documentation. While exact requirements can vary by state and situation, here are commonly requested documents:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { doc: 'Registration Certificate (RC)', note: 'Proof of vehicle ownership' },
                    { doc: 'Photo ID Proof', note: 'Aadhar, PAN, Driving Licence etc.' },
                    { doc: 'Insurance Document', note: 'If available' },
                    { doc: 'NOC (if applicable)', note: 'If financed — from lender' },
                  ].map((d) => (
                    <div key={d.doc} className="bg-white border border-gray-200 rounded-xl p-3.5">
                      <div className="flex items-start gap-2.5">
                        <FileText className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-gray-800">{d.doc}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{d.note}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/documents-required" className="btn btn-outline-green">
                  Full Documentation Guide
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Recycling Impact */}
              <div>
                <div className="section-label mb-4">
                  <Recycle className="w-3.5 h-3.5" />
                  Responsible Recycling
                </div>
                <h3 className="font-display font-700 text-2xl text-gray-900 mb-4">
                  What Happens After Scrapping?
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: Wrench, title: 'Dismantling', desc: 'Usable parts are carefully separated from scrap material.' },
                    { icon: Recycle, title: 'Metal Recovery', desc: 'Steel, aluminium and other metals are recovered and sent to appropriate facilities.' },
                    { icon: Zap, title: 'Special Handling', desc: 'Fluids, batteries and hazardous materials are disposed of responsibly.' },
                    { icon: FileText, title: 'Documentation', desc: 'Applicable paperwork is handled to formally de-register the vehicle.' },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4">
                      <div className="w-9 h-9 rounded-lg bg-green-600/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4.5 h-4.5 text-green-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-800 mb-0.5">{item.title}</h4>
                        <p className="text-xs text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            CITIES WE SERVE
            ================================================================ */}
        <section className="section bg-gray-50 border-y border-gray-200" aria-labelledby="locations-heading">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 id="locations-heading" className="font-display font-800 text-3xl md:text-4xl text-gray-900 mb-2">
                  Cities We Serve
                </h2>
                <p className="text-gray-600 max-w-xl text-lg">
                  Providing fast, reliable bike scrapping services across major Indian cities.
                </p>
              </div>
              <Link href="/locations" className="btn border border-gray-200 hover:border-gray-300 text-gray-700 bg-white shadow-sm shrink-0">
                View All Cities
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: 'Delhi NCR', count: '1200+ Scrapped' },
                { name: 'Mumbai', count: '950+ Scrapped' },
                { name: 'Bangalore', count: '800+ Scrapped' },
                { name: 'Pune', count: '650+ Scrapped' },
                { name: 'Hyderabad', count: '500+ Scrapped' },
                { name: 'Chennai', count: '450+ Scrapped' },
              ].map((city) => (
                <div key={city.name} className="bg-white border border-gray-200 hover:border-green-600/30 rounded-2xl p-5 transition-colors group cursor-pointer text-center">
                  <div className="w-12 h-12 rounded-full bg-green-50 mx-auto flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <MapPin className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="font-display font-700 text-gray-900 mb-1">{city.name}</h3>
                  <p className="text-xs text-gray-500">{city.count}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            CLIENT REVIEWS
            ================================================================ */}
        <section className="section bg-white" aria-labelledby="reviews-heading">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 id="reviews-heading" className="font-display font-800 text-3xl md:text-4xl text-gray-900 mb-4">
                What Our Clients Say
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto text-lg">
                Don't just take our word for it. Here's what people say about their experience with BikeScrap.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: 'Ravi Kumar', city: 'Delhi', text: 'The easiest way to get rid of my 15-year-old Splendor. They handled everything from pickup to paperwork. Highly recommended.' },
                { name: 'Priya Sharma', city: 'Pune', text: 'Transparent pricing and professional service. The team was very polite and explained the entire scrapping process clearly.' },
                { name: 'Suresh Menon', city: 'Bangalore', text: 'Got a fair price for my accident-damaged bike. The pickup was prompt and the payment was processed immediately after inspection.' },
              ].map((review, i) => (
                <div key={i} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 relative flex flex-col">
                  <div className="text-green-500 mb-4">
                    <svg width="32" height="24" viewBox="0 0 32 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.33333 0L0 13.3333V24H13.3333V13.3333H5.33333L10.6667 4L9.33333 0ZM28 0L18.6667 13.3333V24H32V13.3333H24L29.3333 4L28 0Z" />
                    </svg>
                  </div>
                  <p className="text-gray-700 mb-6 flex-grow">{review.text}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <h4 className="font-bold text-gray-900">{review.name}</h4>
                      <p className="text-xs text-gray-500">{review.city}</p>
                    </div>
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            LATEST ARTICLES
            ================================================================ */}
        <section className="section bg-gray-50 border-t border-gray-200" aria-labelledby="articles-heading">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 id="articles-heading" className="font-display font-800 text-3xl md:text-4xl text-gray-900 mb-2">
                  Latest From Our Blog
                </h2>
                <p className="text-gray-600 max-w-xl text-lg">
                  News, guides, and insights about vehicle scrapping and recycling in India.
                </p>
              </div>
              <Link href="/blog" className="btn border border-gray-200 hover:border-gray-300 text-gray-700 bg-white shadow-sm shrink-0">
                View All Articles
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'How Is Bike Scrap Value Calculated?', date: 'Aug 15, 2026', category: 'Scrap Value', slug: 'how-is-bike-scrap-value-calculated', img: '/images/bikescrap-blog-scrap-value.jpg', imgAlt: 'Technician inspecting motorcycle for scrap valuation' },
                { title: 'What Happens to a Bike After It Is Scrapped?', date: 'Jul 28, 2026', category: 'Recycling', slug: 'what-happens-after-bike-is-scrapped', img: '/images/bikescrap-blog-recycling.jpg', imgAlt: 'Organized motorcycle parts sorted for recycling in a workshop' },
                { title: 'Can a Non-Running Bike Be Scrapped?', date: 'Aug 5, 2026', category: 'Bike Scrapping', slug: 'can-non-running-bike-be-scrapped', img: '/images/bikescrap-blog-nonrunning.jpg', imgAlt: 'Old unused motorcycle abandoned in Indian residential compound' },
              ].map((article, i) => (
                <div key={i} className="bg-white border border-gray-200 hover:border-green-600/30 rounded-2xl overflow-hidden group cursor-pointer transition-colors flex flex-col">
                  <div className="aspect-[16/9] relative overflow-hidden shrink-0">
                    <Image
                      src={article.img}
                      alt={article.imgAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  </div>
                  <div className="p-6 flex flex-col grow">
                    <div className="flex items-center gap-3 mb-3 shrink-0">
                      <span className="text-xs font-bold text-green-600 uppercase tracking-wider">{article.category}</span>
                      <span className="text-xs text-gray-500">• {article.date}</span>
                    </div>
                    <h3 className="font-display font-700 text-xl text-gray-900 mb-3 group-hover:text-green-700 transition-colors line-clamp-2 grow">
                      {article.title}
                    </h3>
                    <Link href={`/blog/${article.slug}`} className="text-sm font-semibold text-gray-900 flex items-center group-hover:text-green-700 shrink-0">
                      Read Article
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            FINAL CTA
            ================================================================ */}
        <section className="section" aria-labelledby="final-cta-heading">
          <div className="container-wide">
            <div
              className="relative text-center rounded-3xl overflow-hidden p-12 md:p-16"
              style={{
                background: 'linear-gradient(135deg, #0a1f12 0%, #111f15 50%, #0a1912 100%)',
                border: '1px solid rgba(22, 163, 74, 0.15)',
              }}
            >
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(22, 163, 74, 0.15) 0%, transparent 60%)',
                }}
              />
              <div className="relative z-10">
                <div className="section-label mx-auto mb-5 text-green-400 border border-green-400/20 bg-green-950/30">
                  <Bike className="w-3.5 h-3.5" />
                  Get Started Today
                </div>
                <h2 id="final-cta-heading" className="font-display font-900 text-4xl md:text-5xl text-white mb-4">
                  READY TO SCRAP YOUR OLD BIKE?
                </h2>
                <p className="text-gray-300 max-w-lg mx-auto mb-8 text-lg">
                  Get a free estimated scrap value in under 2 minutes. No commitment required.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/bike-scrap-value#calculator" id="final-cta-primary" className="btn bg-green-600 hover:bg-green-700 text-white btn-lg">
                    Get Bike Scrap Value
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <a
                    href="https://wa.me/91XXXXXXXXXX"
                    id="final-cta-whatsapp"
                    className="btn border border-white/20 text-white hover:bg-white/10 btn-lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Schema.org */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'BikeScrap',
              url: 'https://bikescrap.in',
              description: 'BikeScrap — Scrap your old, damaged or non-running motorcycle or scooter. Get an estimated scrap value.',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://bikescrap.in/search?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </main>

      <Footer />
      <MobileStickyBar />
    </>
  )
}
