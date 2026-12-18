import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import JsonLd from '@/components/JsonLd'
import { createPageMetadata } from '@/lib/metadata'
import { buildWebPageGraph } from '@/lib/schema'
import { Bike, ArrowRight, Target, Eye, CheckCircle2 } from 'lucide-react'

const PAGE_TITLE = 'About BikeScrap — Our Mission & Approach'
const PAGE_DESCRIPTION =
  'BikeScrap is a focused digital platform helping motorcycle and scooter owners scrap their old or damaged two-wheelers responsibly. Learn about our approach.'

export const metadata: Metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/about',
  absoluteTitle: true,
  ogImage: '/images/bikescrap-about-team.jpg',
  ogImageAlt: 'BikeScrap team members inspecting a motorcycle in their workshop',
  keywords: ['about bikescrap', 'bike scrapping platform india'],
})

export default function AboutPage() {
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
              <span className="text-gray-700">About</span>
            </nav>
            <div className="section-label mb-4">
              <Bike className="w-3.5 h-3.5" />
              About BikeScrap
            </div>
            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
              A Focused Platform for Bike Scrapping
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed max-w-2xl">
              BikeScrap is built for one purpose: helping people who own old, damaged or non-running motorcycles and scooters understand their scrap value and take the next step responsibly.
            </p>
          </div>
        </section>

        {/* About Team Image */}
        <div className="w-full relative overflow-hidden" style={{ height: '380px' }}>
          <Image
            src="/images/bikescrap-about-team.jpg"
            alt="BikeScrap team members inspecting a motorcycle in their workshop"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/20" />
        </div>

        <section className="section">
          <div className="container-wide max-w-4xl">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* What We Do */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                    <Target className="w-4 h-4 text-[#c62828]" />
                  </div>
                  <h2 className="font-display font-700 text-xl text-gray-900">What We Do</h2>
                </div>
                <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                  <p>BikeScrap is a digital platform that helps motorcycle and scooter owners in India understand the scrap value of their old or non-functional two-wheelers, and facilitates the scrapping process.</p>
                  <p>We provide an online calculator that generates an estimated scrap value range based on the bike&apos;s type, brand, model, year, condition, and location. This helps owners make an informed decision before they commit to anything.</p>
                  <p>We also help coordinate the pickup and scrapping process — connecting bike owners with appropriate scrapping services in their area.</p>
                </div>
              </div>

              {/* What We Are Not */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                    <Eye className="w-4 h-4 text-[#c62828]" />
                  </div>
                  <h2 className="font-display font-700 text-xl text-gray-900">What We Are Not</h2>
                </div>
                <div className="space-y-2">
                  {[
                    'Not a used-bike marketplace',
                    'Not a vehicle dealership',
                    'Not a general vehicle scrapping service for cars or trucks',
                    'Not an official government agency',
                    'Not affiliated with any specific bike brand',
                    'Not a legal or RTO advisory service',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-graphite-500" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Principles */}
            <div className="mt-12">
              <h2 className="font-display font-700 text-xl text-gray-900 mb-6">Our Principles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: 'Honesty Over Hype', desc: 'We show estimated ranges, not guaranteed prices. Final values depend on physical inspection.' },
                  { title: 'Bike-Specific Only', desc: 'We focus exclusively on two-wheelers. No cars, no trucks, no unrelated services.' },
                  { title: 'No Fake Information', desc: 'We do not show fake reviews, fake certifications, or fabricated testimonials.' },
                  { title: 'Responsible Recycling', desc: 'Bikes processed through us go through appropriate recycling — not dumping.' },
                  { title: 'Clear Communication', desc: 'Every step of the process is communicated honestly, with no pressure tactics.' },
                  { title: 'Privacy Respected', desc: 'Personal information collected is used only for service delivery, not shared unnecessarily.' },
                ].map((p) => (
                  <div key={p.title} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4">
                    <CheckCircle2 className="w-4 h-4 text-[#c62828] flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-600 text-sm text-gray-900 mb-1">{p.title}</h3>
                      <p className="text-xs text-gray-600 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scope */}
            <div className="mt-10 bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="font-display font-700 text-lg text-gray-900 mb-3">Our Scope</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                BikeScrap exclusively serves people looking to scrap motorcycles, scooters and electric two-wheelers. We do not provide services for cars, trucks, commercial vehicles or any other category.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                We are a growing platform and service coverage is currently available in select Indian cities. We are actively expanding.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/bike-scrap-value#calculator" id="about-cta" className="btn btn-primary">
                Get a Scrap Estimate
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
        <JsonLd
          data={buildWebPageGraph({
            path: '/about',
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            type: 'AboutPage',
            breadcrumbs: [
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
            ],
          })}
        />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
