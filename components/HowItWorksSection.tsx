'use client'

import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, FileText, CreditCard, Truck, Wrench } from 'lucide-react'

const HOW_IT_WORKS = [
  { step: '01', title: 'Submit Details',  desc: 'Tell us about your bike',                          icon: FileText  },
  { step: '02', title: 'Get Estimate',    desc: 'Receive an estimated scrap value',                  icon: CreditCard },
  { step: '03', title: 'Book Pickup',     desc: 'Schedule a convenient date and time',               icon: Truck     },
  { step: '04', title: 'Bike Inspection', desc: 'Our team inspects your bike',                       icon: Wrench    },
  { step: '05', title: 'Get Paid',        desc: 'Receive payment and bike is sent for recycling',    icon: CreditCard },
]

// Each card flies in from a very different direction before aligning
const SCATTER = [
  { x: -480, y: -260, r: -35 },  // top-far-left
  { x: -220, y:  320, r:  22 },  // bottom-left
  { x:    0, y: -380, r:  -8 },  // straight up top
  { x:  280, y:  300, r:  28 },  // bottom-right
  { x:  520, y: -240, r: -30 },  // top-far-right
]

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay so user sees the scattered state first
          setTimeout(() => setVisible(true), 80)
          setTriggered(true)
        } else {
          // Reset when scrolled away so animation re-plays on next visit
          setVisible(false)
          setTriggered(false)
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 bg-[#0b1c2c] border-y border-white/10"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="section-label mb-4 text-[#fca5a5] bg-[#c62828]/15 border-[#ef4444]/30">A Simple Process</div>
            <h2
              id="how-it-works-heading"
              className="font-display font-800 text-3xl md:text-5xl text-white mb-2"
            >
              How It Works
            </h2>
            <p className="text-gray-400 max-w-xl text-lg">
              Scrapping your old bike is easy. Just follow these simple steps.
            </p>
          </div>
          <Link
            href="/how-it-works"
            className="btn border border-white/20 hover:bg-white/10 text-white shrink-0"
          >
            Learn More
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        {/* Cards — overflow-hidden prevents scrollbar flash during scatter */}
        <div className="flex flex-col lg:flex-row gap-4 relative overflow-hidden lg:overflow-visible">
          {HOW_IT_WORKS.map((item, i) => {
            const sc = SCATTER[i]
            return (
              <div
                key={item.step}
                className="flex-1 relative group"
                style={{
                  transform: visible
                    ? 'translate(0px, 0px) rotate(0deg) scale(1)'
                    : `translate(${sc.x}px, ${sc.y}px) rotate(${sc.r}deg) scale(0.75)`,
                  opacity: visible ? 1 : 0,
                  transition: visible
                    ? `transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.08}s,
                       opacity   0.55s ease                            ${i * 0.08}s`
                    : 'none',  // instant reset so it looks scattered before entering
                  willChange: 'transform, opacity',
                }}
              >
                {/* Desktop connector arrow */}
                {i < HOW_IT_WORKS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-6 right-0 translate-x-1/2 z-10"
                    style={{
                      opacity: visible ? 1 : 0,
                      transition: `opacity 0.4s ease ${i * 0.08 + 0.6}s`,
                      color: '#475569',
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8" strokeWidth="1.5">
                      <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}

                <div className="flex flex-col items-center text-center px-4">
                  {/* Icon box */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#ef4444]/60 transition-colors duration-300">
                      <item.icon className="w-7 h-7 text-[#f87171]" />
                    </div>
                    {/* Step badge */}
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#c62828] text-white text-xs font-bold flex items-center justify-center shadow-lg shadow-[#c62828]/30">
                      {item.step}
                    </div>
                  </div>

                  <h3 className="font-display font-700 text-lg text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Progress dots — fill as cards align */}
        <div className="flex justify-center gap-2 mt-8">
          {HOW_IT_WORKS.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-500"
              style={{
                width:  visible ? (i === 2 ? '24px' : '8px') : '8px',
                height: '8px',
                backgroundColor: visible ? '#c62828' : '#334155',
                transitionDelay: `${i * 0.1 + 0.5}s`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
