import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import { ArrowRight, Calculator, MapPin, BookOpen, Phone, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="pb-mobile pt-[calc(var(--nav-height)+4rem)] pb-20 bg-gray-50 min-h-[75vh] flex items-center">
        <div className="container-wide max-w-3xl text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#b91c1c] border border-red-200 mb-4">
            404 — Page Not Found
          </span>
          <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 mb-4">
            We Could Not Find That Page
          </h1>
          <p className="text-gray-600 text-base md:text-lg mb-8 max-w-xl mx-auto">
            The page you are looking for may have moved or does not exist. Use the links below to estimate your bike scrap value or check pickup availability.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <Link href="/" className="btn btn-primary">
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <Link href="/bike-scrap-value#calculator" className="btn btn-secondary">
              <Calculator className="w-4 h-4" />
              Scrap Value Calculator
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-left">
            {[
              { label: 'Today’s Scrap Rates', href: '/scrap-rate', icon: Calculator },
              { label: 'Service Locations', href: '/locations', icon: MapPin },
              { label: 'Blog & Guides', href: '/blog', icon: BookOpen },
              { label: 'Contact Us', href: '/contact', icon: Phone },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white border border-gray-200 hover:border-[#c62828]/40 rounded-xl p-4 flex items-center gap-2.5 text-sm font-medium text-gray-800 hover:text-[#c62828] transition-colors"
              >
                <item.icon className="w-4 h-4 text-[#c62828] flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
