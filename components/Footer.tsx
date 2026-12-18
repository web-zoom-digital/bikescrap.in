'use client'

import Link from 'next/link'
import { Bike, Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react'
import { trackContactClick } from '@/lib/analytics'

const footerLinks = {
  services: [
    { label: 'Bike Scrap Service', href: '/bike-scrap' },
    { label: 'Bike Scrap Value', href: '/bike-scrap-value' },
    { label: 'Bike Scrap Rate Today', href: '/scrap-rate' },
    { label: 'Bike Scrap Process', href: '/bike-scrap-process' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Documents Required', href: '/documents-required' },
  ],
  resources: [
    { label: 'FAQ', href: '/faq' },
    { label: 'Blog & Guides', href: '/blog' },
    { label: 'Locations', href: '/locations' },
    { label: 'About BikeScrap', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
  ],
}

const topCities = [
  { label: 'Delhi NCR', href: '/locations/delhi' },
  { label: 'Mumbai', href: '/locations/mumbai' },
  { label: 'Bangalore', href: '/locations/bangalore' },
  { label: 'Pune', href: '/locations/pune' },
  { label: 'Hyderabad', href: '/locations/hyderabad' },
  { label: 'Chennai', href: '/locations/chennai' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#07131e] text-slate-300 border-t border-white/10" role="contentinfo">
      {/* Main Footer */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5" aria-label="BikeScrap">
              <div className="w-9 h-9 rounded-xl bg-[#c62828] flex items-center justify-center">
                <Bike className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-800 text-xl text-white">
                Bike<span className="text-[#ef4444]">Scrap</span><span className="text-slate-300">.com</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              A focused digital platform for people who want to scrap their old, damaged or non-running motorcycles and scooters. Ride responsibly with a transparent process.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+919319883351"
                onClick={() => trackContactClick({ method: 'phone', location: 'footer' })}
                className="flex items-center gap-3 text-sm text-slate-300 hover:text-[#f87171] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#c62828]/25 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#f87171]" />
                </div>
                <span>+91-9319883351</span>
              </a>
              <a
                href="mailto:contact@bikescrap.com"
                onClick={() => trackContactClick({ method: 'email', location: 'footer' })}
                className="flex items-center gap-3 text-sm text-slate-300 hover:text-[#f87171] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#c62828]/25 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#f87171]" />
                </div>
                <span>contact@bikescrap.com</span>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8 pt-2">
            {/* Services */}
            <div>
              <h3 className="text-sm font-display font-700 text-white uppercase tracking-wider mb-6">
                Services
              </h3>
              <ul className="space-y-3.5">
                {footerLinks.services.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-[#f87171] transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-[#ef4444] transition-colors"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-display font-700 text-white uppercase tracking-wider mb-6">
                Resources
              </h3>
              <ul className="space-y-3.5">
                {footerLinks.resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-[#f87171] transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-[#ef4444] transition-colors"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Locations */}
            <div>
              <h3 className="text-sm font-display font-700 text-white uppercase tracking-wider mb-6">
                Top Cities
              </h3>
              <ul className="space-y-3.5">
                {topCities.map((city) => (
                  <li key={city.href}>
                    <Link
                      href={city.href}
                      className="text-sm text-slate-400 hover:text-[#f87171] transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-[#ef4444] transition-colors"></span>
                      {city.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 p-4 bg-white/5 border border-white/10 rounded-xl">
          <p className="text-xs text-gray-400 leading-relaxed">
            <strong className="text-gray-300">Disclaimer:</strong> Estimated scrap values shown on this website are indicative only. Final value is determined after physical inspection and verification of the two-wheeler.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {year} BikeScrap.com — All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
