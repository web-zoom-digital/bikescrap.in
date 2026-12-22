'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Bike,
  Phone,
  Calculator,
  Home,
  Wrench,
  TrendingUp,
  MapPin,
  BookOpen,
  Info,
  Mail,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { trackContactClick } from '@/lib/analytics'
import { cn } from '@/lib/utils'

const navigation = [
  {
    label: 'Home',
    href: '/',
    icon: Home,
  },
  {
    label: 'Bike Scrapping',
    href: '/bike-scrap',
    icon: Wrench,
    dropdown: [
      { label: 'Bike Scrap Service', href: '/bike-scrap', desc: 'What we do & how it works' },
      { label: 'Bike Scrap Process', href: '/bike-scrap-process', desc: 'Step-by-step journey' },
      { label: 'How It Works', href: '/how-it-works', desc: 'Simple 3-minute overview' },
      { label: 'Documents Required', href: '/documents-required', desc: 'What you may need' },
    ],
  },
  {
    label: 'Scrap Value',
    href: '/bike-scrap-value',
    icon: Calculator,
  },
  {
    label: 'Scrap Rate',
    href: '/scrap-rate',
    icon: TrendingUp,
  },
  {
    label: 'Locations',
    href: '/locations',
    icon: MapPin,
  },
  {
    label: 'Resources',
    href: '/faq',
    icon: BookOpen,
    dropdown: [
      { label: 'FAQ', href: '/faq', desc: 'Common questions answered' },
      { label: 'Blog', href: '/blog', desc: 'Guides & articles' },
    ],
  },
  {
    label: 'About',
    href: '/about',
    icon: Info,
  },
  {
    label: 'Contact',
    href: '/contact',
    icon: Mail,
  },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('Bike Scrapping')
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-lg shadow-[#0b1c2c]/10'
            : 'bg-white/95 backdrop-blur-md border-b border-slate-200/80'
        )}
        style={{ height: 'var(--nav-height)' }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-wide h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="BikeScrap Home"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0b1c2c] flex items-center justify-center group-hover:bg-[#c62828] transition-colors shadow-sm">
              <Bike className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-800 text-xl text-[#0b1c2c]">
                Bike<span className="text-[#c62828]">Scrap</span>
              </span>
              <span className="text-[9px] font-semibold tracking-[0.16em] text-slate-500 uppercase sm:hidden">
                Ride Responsibly
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div ref={dropdownRef} className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div key={item.label} className="relative">
                {item.dropdown ? (
                  <button
                    onClick={() =>
                      setActiveDropdown(activeDropdown === item.label ? null : item.label)
                    }
                    className={cn(
                      'flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive(item.href)
                        ? 'text-[#c62828] bg-red-50'
                        : 'text-slate-700 hover:text-[#0b1c2c] hover:bg-slate-100/80'
                    )}
                    aria-expanded={activeDropdown === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-200',
                        activeDropdown === item.label ? 'rotate-180' : ''
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive(item.href)
                        ? 'text-[#c62828] bg-red-50'
                        : 'text-slate-700 hover:text-[#0b1c2c] hover:bg-slate-100/80'
                    )}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown */}
                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl shadow-black/20 overflow-hidden animate-fade-in">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="flex flex-col gap-0.5 px-4 py-3 hover:bg-slate-50 transition-colors group"
                      >
                        <span className="text-sm font-medium text-[#0b1c2c] group-hover:text-[#c62828] transition-colors">
                          {sub.label}
                        </span>
                        <span className="text-xs text-gray-600">{sub.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919319883351"
              onClick={() => trackContactClick({ method: 'phone', location: 'navbar_desktop' })}
              className="btn btn-sm text-white border-transparent hover:opacity-95"
              style={{ backgroundColor: '#0b1c2c' }}
              aria-label="Call BikeScrap"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us</span>
            </a>
            <Link
              href="/bike-scrap-value#calculator"
              id="nav-cta-get-value"
              className="btn btn-primary btn-sm"
            >
              Get Scrap Value
            </Link>
          </div>

          {/* Mobile Quick Actions + Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="https://wa.me/919319883351?text=Hi%2C%20I%20want%20to%20scrap%20my%20bike.%20Please%20give%20me%20an%20estimate."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick({ method: 'whatsapp', location: 'navbar_mobile_top' })}
              aria-label="Chat on WhatsApp"
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#25D366] text-white shadow-sm shadow-[#25D366]/30 active:scale-95 transition-transform"
            >
              <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#0b1c2c] text-white shadow-sm active:scale-95 transition-all"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer — sits above top bar & sticky bar (z-[60]) */}
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 z-[60] lg:hidden transition-all duration-300',
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        aria-hidden={!isOpen}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-[#07131e]/70 backdrop-blur-sm transition-opacity duration-300',
            isOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setIsOpen(false)}
        />

        {/* Drawer Panel */}
        <div
          className={cn(
            'absolute top-0 right-0 h-[100dvh] w-[86vw] max-w-[340px] bg-white shadow-2xl shadow-black/40 flex flex-col transition-transform duration-300 ease-out',
            isOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          {/* Premium Midnight Navy Drawer Header (single close button, no overlap) */}
          <div className="bg-gradient-to-r from-[#07131e] via-[#0b1c2c] to-[#132b42] px-5 py-4 flex items-center justify-between border-b border-white/10">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#c62828] flex items-center justify-center shadow-md shadow-[#c62828]/30">
                <Bike className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <span className="font-display font-800 text-lg text-white block">
                  Bike<span className="text-[#ef4444]">Scrap</span>
                </span>
                <span className="text-[10px] tracking-[0.14em] uppercase text-slate-300 block">
                  Ride Responsibly
                </span>
              </div>
            </Link>

            <button
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Nav Links */}
          <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1.5" aria-label="Mobile navigation">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              const expanded = mobileExpanded === item.label

              if (item.dropdown) {
                return (
                  <div key={item.label} className="rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className={cn(
                        'flex items-center justify-between w-full px-3.5 py-3 rounded-xl text-sm font-semibold transition-colors',
                        active
                          ? 'bg-red-50 text-[#c62828]'
                          : 'text-[#0b1c2c] hover:bg-slate-100'
                      )}
                      aria-expanded={expanded}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center',
                            active ? 'bg-[#c62828] text-white' : 'bg-slate-100 text-[#0b1c2c]'
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        {item.label}
                      </span>
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 text-slate-400 transition-transform duration-200',
                          expanded ? 'rotate-180 text-[#c62828]' : ''
                        )}
                      />
                    </button>

                    {expanded && (
                      <div className="ml-6 mt-1 mb-1 space-y-1 border-l-2 border-red-200 pl-3.5">
                        {item.dropdown.map((sub) => {
                          const subActive = pathname === sub.href
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setIsOpen(false)}
                              className={cn(
                                'flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors',
                                subActive
                                  ? 'bg-red-50 text-[#c62828] font-semibold'
                                  : 'text-slate-600 hover:bg-slate-50 hover:text-[#0b1c2c]'
                              )}
                            >
                              <span>{sub.label}</span>
                              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'flex items-center justify-between w-full px-3.5 py-3 rounded-xl text-sm font-semibold transition-colors',
                    active
                      ? 'bg-red-50 text-[#c62828]'
                      : 'text-[#0b1c2c] hover:bg-slate-100'
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        'w-8 h-8 rounded-lg flex items-center justify-center',
                        active ? 'bg-[#c62828] text-white' : 'bg-slate-100 text-[#0b1c2c]'
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    {item.label}
                  </span>
                  <ChevronRight
                    className={cn(
                      'w-4 h-4',
                      active ? 'text-[#c62828]' : 'text-slate-400'
                    )}
                  />
                </Link>
              )
            })}
          </nav>

          {/* Mobile Bottom CTAs (unobstructed, full-width premium cards) */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
            <Link
              href="/bike-scrap-value#calculator"
              id="mobile-menu-cta"
              onClick={() => setIsOpen(false)}
              className="btn btn-primary w-full py-3 rounded-xl shadow-md shadow-[#c62828]/25"
            >
              <Calculator className="w-4 h-4" />
              Get Scrap Value
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="tel:+919319883351"
                id="mobile-menu-call"
                onClick={() => trackContactClick({ method: 'phone', location: 'navbar_mobile' })}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold text-white bg-[#0b1c2c] hover:bg-[#132b42] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#f87171]" />
                <span>Call Us</span>
              </a>
              <a
                href="https://wa.me/919319883351?text=Hi%2C%20I%20want%20to%20scrap%20my%20bike.%20Please%20give%20me%20an%20estimate."
                id="mobile-menu-whatsapp"
                onClick={() => trackContactClick({ method: 'whatsapp', location: 'navbar_mobile' })}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold text-white bg-[#25D366] hover:bg-[#1fb857] shadow-sm shadow-[#25D366]/25 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
