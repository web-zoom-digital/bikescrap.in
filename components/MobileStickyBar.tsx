'use client'

import Link from 'next/link'
import { Phone, Calculator } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { trackContactClick } from '@/lib/analytics'

export default function MobileStickyBar() {
  return (
    <div
      className="mobile-sticky-bar"
      role="navigation"
      aria-label="Quick actions"
    >
      <a
        href="tel:+919319883351"
        id="sticky-bar-call"
        onClick={() => trackContactClick({ method: 'phone', location: 'mobile_sticky_bar' })}
        className="flex items-center justify-center flex-1 gap-2 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 active:scale-95 text-white transition-all"
        aria-label="Call BikeScrap"
      >
        <Phone className="w-4 h-4 text-[#f87171] flex-shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-wide">Call</span>
      </a>

      <a
        href="https://wa.me/919319883351?text=Hi%2C%20I%20want%20to%20scrap%20my%20bike.%20Please%20help%20me%20with%20the%20estimated%20scrap%20value."
        id="sticky-bar-whatsapp"
        onClick={() => trackContactClick({ method: 'whatsapp', location: 'mobile_sticky_bar' })}
        className="flex items-center justify-center flex-1 gap-2 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#1fb857] active:scale-95 text-white shadow-md shadow-[#25D366]/25 transition-all"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp BikeScrap"
      >
        <FaWhatsapp className="w-4.5 h-4.5 flex-shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-wide">WhatsApp</span>
      </a>

      <Link
        href="/bike-scrap-value#calculator"
        id="sticky-bar-get-value"
        className="flex-[1.2] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#c62828] hover:bg-[#a31b1b] active:scale-95 text-white shadow-md shadow-[#c62828]/30 transition-all"
        aria-label="Get bike scrap value"
      >
        <Calculator className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
        <span className="text-xs font-bold tracking-wide whitespace-nowrap">Get Value</span>
      </Link>
    </div>
  )
}
