'use client'

import Link from 'next/link'
import { Phone, MessageCircle, Calculator } from 'lucide-react'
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
        className="flex flex-col items-center justify-center flex-1 gap-1 text-slate-200 hover:text-white active:text-[#f87171] transition-colors py-2"
        aria-label="Call BikeScrap"
      >
        <Phone className="w-5 h-5" />
        <span className="text-[10px] font-medium">Call</span>
      </a>

      <div className="w-px bg-white/10 my-3" />

      <a
        href="https://wa.me/919319883351?text=Hi%2C%20I%20want%20to%20scrap%20my%20bike.%20Please%20help%20me%20with%20the%20estimated%20scrap%20value."
        id="sticky-bar-whatsapp"
        onClick={() => trackContactClick({ method: 'whatsapp', location: 'mobile_sticky_bar' })}
        className="flex flex-col items-center justify-center flex-1 gap-1 text-slate-200 hover:text-[#25D366] active:text-[#25D366] transition-colors py-2"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp BikeScrap"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-[10px] font-medium">WhatsApp</span>
      </a>

      <div className="w-px bg-white/10 my-3" />

      <Link
        href="/bike-scrap-value#calculator"
        id="sticky-bar-get-value"
        className="flex-1 flex flex-col items-center justify-center gap-1 mx-1 my-2 bg-[#c62828] hover:bg-[#a31b1b] active:bg-[#991b1b] text-white rounded-xl transition-colors"
        aria-label="Get bike scrap value"
      >
        <Calculator className="w-5 h-5" />
        <span className="text-[10px] font-600">Get Value</span>
      </Link>
    </div>
  )
}
