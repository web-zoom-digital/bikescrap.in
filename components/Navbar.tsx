'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Bike, Phone, MessageCircle, Calculator } from 'lucide-react'
import { trackContactClick } from '@/lib/analytics'
import { cn } from '@/lib/utils'

const navigation = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Bike Scrapping',
    href: '/bike-scrap',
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
  },
  {
    label: 'Scrap Rate',
    href: '/scrap-rate',
  },
  {
    label: 'Locations',
    href: '/locations',
  },
  {
    label: 'Resources',
    href: '/faq',
    dropdown: [
      { label: 'FAQ', href: '/faq', desc: 'Common questions answered' },
      { label: 'Blog', href: '/blog', desc: 'Guides & articles' },
    ],
  },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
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

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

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
            <div className="w-9 h-9 rounded-xl bg-[#0b1c2c] flex items-center justify-center group-hover:bg-[#c62828] transition-colors">
              <Bike className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-display font-800 text-xl text-[#0b1c2c]">
              Bike<span className="text-[#c62828]">Scrap</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div ref={dropdownRef} className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div key={item.label} className="relative">
                {item.dropdown ? (
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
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
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl shadow-black/40 overflow-hidden animate-fade-in">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="flex flex-col gap-0.5 px-4 py-3 hover:bg-black/[0.04] transition-colors group"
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

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-black/5 border border-gray-200 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-300',
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        aria-hidden={!isOpen}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300',
            isOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setIsOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-white border-l border-slate-200 flex flex-col transition-transform duration-300 ease-out',
            isOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200" style={{ marginTop: 'var(--nav-height)' }}>
            <span className="font-display font-700 text-sm text-gray-600 uppercase tracking-widest">Menu</span>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-black/5 text-gray-600"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Nav Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {navigation.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive(item.href)
                      ? 'bg-red-50 text-[#c62828]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0b1c2c]'
                  )}
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <div className="ml-3 mt-0.5 space-y-0.5 border-l border-gray-200 pl-3">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-2 py-1.5 text-xs text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile Bottom CTAs */}
          <div className="p-4 border-t border-gray-200 space-y-2">
            <Link
              href="/bike-scrap-value#calculator"
              id="mobile-menu-cta"
              className="btn btn-primary w-full"
            >
              <Calculator className="w-4 h-4" />
              Get Scrap Value
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:+919319883351"
                id="mobile-menu-call"
                onClick={() => trackContactClick({ method: 'phone', location: 'navbar_mobile' })}
                className="btn text-sm text-white"
                style={{ backgroundColor: '#0b1c2c', borderColor: '#0b1c2c' }}
              >
                <Phone className="w-4 h-4" />
                Call Us
              </a>
              <a
                href="https://wa.me/919319883351"
                id="mobile-menu-whatsapp"
                onClick={() => trackContactClick({ method: 'whatsapp', location: 'navbar_mobile' })}
                className="btn text-sm text-white"
                style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
