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
        className="flex flex-col items-center justify-center flex-1 gap-1 text-gray-600 hover:text-gray-900 active:text-green-400 transition-colors py-2"
        aria-label="Call BikeScrap"
      >
        <Phone className="w-5 h-5" />
        <span className="text-[10px] font-medium">Call</span>
      </a>

      <div className="w-px bg-black/[0.06] my-3" />

      <a
        href="https://wa.me/919319883351?text=Hi%2C%20I%20want%20to%20scrap%20my%20bike.%20Please%20help%20me%20with%20the%20estimated%20scrap%20value."
        id="sticky-bar-whatsapp"
        onClick={() => trackContactClick({ method: 'whatsapp', location: 'mobile_sticky_bar' })}
        className="flex flex-col items-center justify-center flex-1 gap-1 text-gray-600 hover:text-[#25D366] active:text-[#25D366] transition-colors py-2"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp BikeScrap"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-[10px] font-medium">WhatsApp</span>
      </a>

      <div className="w-px bg-black/[0.06] my-3" />

      <Link
        href="/bike-scrap-value#calculator"
        id="sticky-bar-get-value"
        className="flex-1 flex flex-col items-center justify-center gap-1 mx-1 my-2 bg-green-600 hover:bg-green-500 active:bg-green-700 text-gray-900 rounded-xl transition-colors"
        aria-label="Get bike scrap value"
      >
        <Calculator className="w-5 h-5" />
        <span className="text-[10px] font-600">Get Value</span>
      </Link>
    </div>
  )
}
