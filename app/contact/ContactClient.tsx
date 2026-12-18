'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MobileStickyBar from '@/components/MobileStickyBar'
import {
  trackContactClick,
  trackFormSubmit,
  trackLeadGenerated,
} from '@/lib/analytics'
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react'

const CITIES = [
  'Delhi', 'Mumbai', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai',
  'Haridwar', 'Dehradun', 'Noida', 'Gurgaon', 'Ahmedabad', 'Jaipur',
  'Lucknow', 'Kolkata', 'Surat', 'Rishikesh', 'Roorkee', 'Chandigarh', 'Other',
]

export default function ContactClient() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', city: '', bikeType: '', message: '', website: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim() || form.name.length < 2) e.name = 'Please enter your name'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s\-\+\(\)]/g, '').replace(/^91/, ''))) {
      e.phone = 'Please enter a valid 10-digit Indian mobile number'
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address'
    if (!form.message.trim() || form.message.length < 10) e.message = 'Please enter a message (at least 10 characters)'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    setServerError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setServerError(data.error || 'Something went wrong. Please try again.')
      } else {
        setSuccess(true)
        trackFormSubmit({ formName: 'contact_inquiry', city: form.city || undefined })
        trackLeadGenerated({ source: 'contact_form', city: form.city || undefined })
      }
    } catch {
      setServerError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  const update = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n })
  }

  return (
    <>
      <Navbar />
      <main className="pb-mobile">
        <section
          className="pt-[calc(var(--nav-height)+4rem)] pb-16"
          style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eef2f6 65%, #fef2f2 100%)' }}
        >
          <div className="container-wide max-w-5xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 mb-6">
              <Link href="/" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="text-gray-700">Contact</span>
            </nav>
            <h1 className="font-display font-800 text-4xl md:text-5xl text-gray-900 leading-tight mb-5">
              Get in Touch
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed max-w-xl">
              Questions about scrapping your bike? Ready to book a pickup? We&apos;re here to help.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-wide max-w-5xl">
            <div className="grid lg:grid-cols-5 gap-10">
              {/* Contact Info */}
              <div className="lg:col-span-2 space-y-5">
                <div>
                  <h2 className="font-display font-700 text-lg text-gray-900 mb-4">Contact Details</h2>
                  <div className="space-y-3">
                    <a
                      href="tel:+919319883351"
                      onClick={() => trackContactClick({ method: 'phone', location: 'contact_page' })}
                      className="flex items-center gap-3 p-3.5 bg-white border border-gray-200 rounded-xl hover:border-[#c62828]/40 transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4 text-[#c62828]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Call Us</p>
                        <p className="text-sm font-medium text-gray-900">+91-9319883351</p>
                      </div>
                    </a>
                    <a
                      href="https://wa.me/919319883351"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContactClick({ method: 'whatsapp', location: 'contact_page' })}
                      className="flex items-center gap-3 p-3.5 bg-white border border-gray-200 rounded-xl hover:border-[#25D366]/50 transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(37, 211, 102, 0.1)' }}>
                        <MessageCircle className="w-4 h-4" style={{ color: '#25D366' }} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">WhatsApp</p>
                        <p className="text-sm font-medium text-gray-900">+91-9319883351</p>
                      </div>
                    </a>
                    <a
                      href="mailto:contact@bikescrap.com"
                      onClick={() => trackContactClick({ method: 'email', location: 'contact_page' })}
                      className="flex items-center gap-3 p-3.5 bg-white border border-gray-200 rounded-xl hover:border-[#c62828]/40 transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4 text-[#c62828]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-sm font-medium text-gray-900">contact@bikescrap.com</p>
                      </div>
                    </a>
                    <div className="flex items-center gap-3 p-3.5 bg-white border border-gray-200 rounded-xl">
                      <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4 text-[#c62828]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Business Hours</p>
                        <p className="text-sm font-medium text-gray-900">Mon–Sat: 9 AM – 6 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-surface p-4">
                  <h3 className="font-display font-600 text-sm text-gray-900 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#c62828]" />
                    Service Cities
                  </h3>
                  <p className="text-xs text-gray-600 mb-2">We currently operate in select cities. Check our locations page for details.</p>
                  <Link href="/locations" className="text-xs text-[#c62828] hover:text-[#a31b1b] font-medium transition-colors">
                    View all locations →
                  </Link>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-3">
                {success ? (
                  <div className="card-surface p-8 text-center">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                    </div>
                    <h2 className="font-display font-700 text-xl text-gray-900 mb-2">Message Sent</h2>
                    <p className="text-gray-600 mb-6">
                      Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSuccess(false); setForm({ name: '', phone: '', email: '', city: '', bikeType: '', message: '', website: '' }) }}
                      className="btn btn-secondary btn-sm"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <div className="card-surface p-6">
                    <h2 className="font-display font-700 text-lg text-gray-900 mb-5">Send a Message</h2>
                    <form onSubmit={handleSubmit} noValidate className="space-y-4" aria-label="Contact form">
                      {/* Honeypot */}
                      <input type="text" name="website" value={form.website} onChange={(e) => update('website', e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-name" className="form-label">Name *</label>
                          <input id="contact-name" type="text" className={`form-input ${errors.name ? 'border-red-500/50' : ''}`}
                            placeholder="Your name" value={form.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" />
                          {errors.name && <p className="form-error">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="contact-phone" className="form-label">Phone *</label>
                          <input id="contact-phone" type="tel" className={`form-input ${errors.phone ? 'border-red-500/50' : ''}`}
                            placeholder="10-digit mobile number" value={form.phone} onChange={(e) => update('phone', e.target.value)} autoComplete="tel" />
                          {errors.phone && <p className="form-error">{errors.phone}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-email" className="form-label">Email (optional)</label>
                          <input id="contact-email" type="email" className={`form-input ${errors.email ? 'border-red-500/50' : ''}`}
                            placeholder="your@email.com" value={form.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" />
                          {errors.email && <p className="form-error">{errors.email}</p>}
                        </div>
                        <div>
                          <label htmlFor="contact-city" className="form-label">City (optional)</label>
                          <select id="contact-city" className="form-select" value={form.city} onChange={(e) => update('city', e.target.value)}>
                            <option value="">Select city</option>
                            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-bike" className="form-label">Bike Details (optional)</label>
                        <input id="contact-bike" type="text" className="form-input"
                          placeholder="e.g. Honda Activa 2015, damaged" value={form.bikeType} onChange={(e) => update('bikeType', e.target.value)} />
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="form-label">Message *</label>
                        <textarea id="contact-message" rows={4} className={`form-input resize-none ${errors.message ? 'border-red-500/50' : ''}`}
                          placeholder="Tell us about your bike or your question..." value={form.message} onChange={(e) => update('message', e.target.value)} />
                        {errors.message && <p className="form-error">{errors.message}</p>}
                      </div>

                      {serverError && (
                        <div className="flex items-start gap-2 bg-red-950/30 border border-red-500/20 rounded-lg px-3 py-2.5">
                          <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-red-300">{serverError}</p>
                        </div>
                      )}

                      <button type="submit" disabled={loading} id="contact-submit" className="btn btn-primary w-full">
                        {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Sending...</> : <><Send className="w-4 h-4" />Send Message</>}
                      </button>

                      <p className="text-xs text-gray-500 text-center">
                        We typically respond within 24 hours on business days.
                      </p>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
