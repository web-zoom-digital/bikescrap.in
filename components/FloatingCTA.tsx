'use client'

import { useState, useEffect } from 'react'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import { trackContactClick } from '@/lib/analytics'

export default function FloatingCTA() {
  const [show, setShow]   = useState(false)
  const [pulse, setPulse] = useState(true)

  // Slide in from right after 1.5s
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500)
    return () => clearTimeout(t)
  }, [])

  // Stop pulsing after 10s
  useEffect(() => {
    const t = setTimeout(() => setPulse(false), 10000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <style>{`
        @keyframes float-bob {
          0%, 100% { transform: translateY(0px);  }
          50%       { transform: translateY(-7px); }
        }
        @keyframes wa-pulse {
          0%   { box-shadow: 0 0 0 0   rgba(37,211,102,0.55); }
          70%  { box-shadow: 0 0 0 18px rgba(37,211,102,0);   }
          100% { box-shadow: 0 0 0 0   rgba(37,211,102,0);    }
        }
        @keyframes slide-right {
          from { transform: translateX(110px); opacity: 0; }
          to   { transform: translateX(0);     opacity: 1; }
        }
        .float-bob  { animation: float-bob  3.2s ease-in-out infinite; }
        .wa-pulse   { animation: wa-pulse   1.8s ease-out   infinite; }
        .slide-right{ animation: slide-right 0.65s cubic-bezier(0.22,1,0.36,1) both; }
      `}</style>

      {/* Container — bottom-right corner, desktop only */}
      <div
        className="fixed bottom-6 right-5 z-50 hidden lg:flex flex-col items-end gap-3"
        style={{
          opacity:   show ? 1 : 0,
          transform: show ? 'translateX(0)' : 'translateX(110px)',
          transition: 'transform 0.65s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease',
          pointerEvents: show ? 'auto' : 'none',
        }}
        aria-label="Quick contact buttons"
      >

        {/* ── WhatsApp ── */}
        <div className="group relative flex items-center justify-end">

          {/* Hover label — appears to the LEFT of button */}
          <span
            className="absolute right-full mr-3 whitespace-nowrap
                       text-white text-xs font-semibold tracking-wide
                       px-3 py-1.5 rounded-full
                       opacity-0 translate-x-2 pointer-events-none select-none
                       group-hover:opacity-100 group-hover:translate-x-0
                       transition-all duration-250 ease-out"
            style={{ background: '#128C7E', boxShadow: '0 4px 14px rgba(18,140,126,0.45)' }}
          >
            Chat on WhatsApp
          </span>

          <a
            href="https://wa.me/919319883351?text=Hi%2C%20I%20want%20to%20scrap%20my%20bike.%20Please%20give%20me%20an%20estimate."
            id="floating-cta-whatsapp"
            onClick={() => trackContactClick({ method: 'whatsapp', location: 'floating_cta' })}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={`float-bob w-14 h-14 rounded-2xl flex items-center justify-center
                        hover:scale-110 active:scale-95
                        transition-transform duration-200
                        ${pulse ? 'wa-pulse' : ''}`}
            style={{
              backgroundColor: '#25D366',
              boxShadow:   '0 8px 28px rgba(37,211,102,0.40)',
            }}
          >
            <FaWhatsapp size={30} color="white" aria-hidden="true" />
          </a>
        </div>

        {/* ── Call ── */}
        <div className="group relative flex items-center justify-end">

          {/* Hover label */}
          <span
            className="absolute right-full mr-3 whitespace-nowrap
                       bg-gray-900 text-white text-xs font-semibold tracking-wide
                       px-3 py-1.5 rounded-full shadow-lg
                       opacity-0 translate-x-2 pointer-events-none select-none
                       group-hover:opacity-100 group-hover:translate-x-0
                       transition-all duration-250 ease-out"
          >
            Call Us Now
          </span>

          <a
            href="tel:+919319883351"
            id="floating-cta-call"
            onClick={() => trackContactClick({ method: 'phone', location: 'floating_cta' })}
            aria-label="Call BikeScrap"
            className="w-14 h-14 rounded-2xl flex items-center justify-center
                       hover:scale-110 active:scale-95
                       transition-transform duration-200"
            style={{
              background:  'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              boxShadow:   '0 8px 24px rgba(15,23,42,0.5)',
              border:      '1.5px solid rgba(255,255,255,0.08)',
            }}
          >
            <FaPhone size={22} color="#4ade80" aria-hidden="true" />
          </a>
        </div>

      </div>
    </>
  )
}
