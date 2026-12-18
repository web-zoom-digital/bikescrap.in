'use client'

import { useState, useEffect, useCallback } from 'react'
import { Calculator, ChevronRight, AlertCircle, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  trackCalculatorEstimate,
  trackContactClick,
  trackLeadGenerated,
} from '@/lib/analytics'
import { z } from 'zod'

const VEHICLE_TYPES = [
  { value: 'motorcycle', label: 'Motorcycle', icon: '🏍️' },
  { value: 'scooter', label: 'Scooter', icon: '🛵' },
]

const CONDITIONS = [
  { value: 'running', label: 'Running', desc: 'Starts and runs', color: 'text-emerald-600' },
  { value: 'non-running', label: 'Non-Running', desc: 'Does not start', color: 'text-yellow-400' },
  { value: 'damaged', label: 'Damaged', desc: 'Visible damage', color: 'text-orange-400' },
  { value: 'accident-damaged', label: 'Accident Damaged', desc: 'Post-accident', color: 'text-red-400' },
  { value: 'severely-damaged', label: 'Severely Damaged', desc: 'Major structural damage', color: 'text-red-500' },
]

const CITIES = [
  'Ahmedabad', 'Bangalore', 'Bhopal', 'Chandigarh', 'Chennai',
  'Coimbatore', 'Dehradun', 'Delhi', 'Faridabad', 'Ghaziabad',
  'Gurgaon', 'Haridwar', 'Hyderabad', 'Indore', 'Jaipur',
  'Kanpur', 'Kochi', 'Kolkata', 'Lucknow', 'Ludhiana',
  'Mumbai', 'Nagpur', 'Nashik', 'Noida', 'Patna',
  'Pune', 'Raipur', 'Rishikesh', 'Roorkee', 'Surat',
  'Vadodara', 'Varanasi', 'Visakhapatnam',
]

const calcSchema = z.object({
  vehicleType: z.enum(['motorcycle', 'scooter']),
  brand: z.string().min(1, 'Please select a brand'),
  model: z.string().min(1, 'Please select a model'),
  year: z.number().int().min(1990).max(new Date().getFullYear()),
  condition: z.enum(['running', 'non-running', 'damaged', 'accident-damaged', 'severely-damaged']),
  city: z.string().min(1, 'Please select your city'),
})

interface CalcResult {
  minValue: number
  maxValue: number
  conditionLabel: string
  disclaimer: string
}

interface Brand {
  id: string
  name: string
  slug: string
}

interface Model {
  id: string
  name: string
  slug: string
}

interface BikeCalculatorProps {
  compact?: boolean
  className?: string
}

export default function BikeCalculator({ compact = false, className }: BikeCalculatorProps) {
  const [step, setStep] = useState(1)
  const [vehicleType, setVehicleType] = useState<'motorcycle' | 'scooter'>('motorcycle')
  const [brand, setBrand] = useState('')
  const [brandSlug, setBrandSlug] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')
  const [condition, setCondition] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [regNumber, setRegNumber] = useState('')
  const [result, setResult] = useState<CalcResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [brands, setBrands] = useState<Brand[]>([])
  const [models, setModels] = useState<Model[]>([])
  const [loadingBrands, setLoadingBrands] = useState(false)
  const [loadingModels, setLoadingModels] = useState(false)
  const [phoneError, setPhoneError] = useState('')
  const [leadSubmitted, setLeadSubmitted] = useState(false)

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: currentYear - 1989 }, (_, i) => currentYear - i)

  // Fetch brands
  useEffect(() => {
    setLoadingBrands(true)
    fetch('/api/brands?type=' + vehicleType)
      .then(r => r.json())
      .then(data => { setBrands(data.brands || []); setLoadingBrands(false) })
      .catch(() => { setLoadingBrands(false) })
  }, [vehicleType])

  // Fetch models when brand changes
  useEffect(() => {
    if (!brandSlug) { setModels([]); return }
    setLoadingModels(true)
    fetch(`/api/models?brand=${brandSlug}&type=${vehicleType}`)
      .then(r => r.json())
      .then(data => { setModels(data.models || []); setLoadingModels(false) })
      .catch(() => { setLoadingModels(false) })
  }, [brandSlug, vehicleType])

  const validatePhone = useCallback((p: string) => {
    const cleaned = p.replace(/[\s\-\+\(\)]/g, '').replace(/^91/, '')
    if (p && !/^[6-9]\d{9}$/.test(cleaned)) {
      setPhoneError('Please enter a valid 10-digit Indian mobile number')
      return false
    }
    setPhoneError('')
    return true
  }, [])

  const canProceedStep1 = vehicleType && brand && model && year
  const canProceedStep2 = condition && city

  const handleCalculate = async () => {
    if (!canProceedStep1 || !canProceedStep2) return
    if (phone && !validatePhone(phone)) return

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/calculator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicleType,
          brand: brandSlug || brand.toLowerCase().replace(/\s+/g, '-'),
          model: model.toLowerCase().replace(/\s+/g, '-'),
          year: parseInt(year),
          condition,
          city,
          phone: phone || undefined,
          registrationNumber: regNumber || undefined,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.')
        return
      }

      setResult(data)
      setStep(3)
      setLeadSubmitted(!!phone)
      trackCalculatorEstimate({ vehicleType, condition, city })
      if (phone) {
        trackLeadGenerated({ source: 'calculator', vehicleType, city })
      }
    } catch {
      setError('Could not connect. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setStep(1)
    setBrand('')
    setBrandSlug('')
    setModel('')
    setYear('')
    setCondition('')
    setCity('')
    setPhone('')
    setRegNumber('')
    setResult(null)
    setError('')
    setLeadSubmitted(false)
  }

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

  return (
    <div className={cn('calculator-card', className)}>
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center">
            <Calculator className="w-4 h-4 text-[#c62828]" />
          </div>
          <div>
            <h2 className="font-display font-700 text-sm text-[#0b1c2c]">Bike Scrap Value</h2>
            <p className="text-xs text-slate-600">Free estimated range</p>
          </div>
        </div>
        {/* Step indicator */}
        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map(s => (
            <div
              key={s}
              className={cn(
                'w-1.5 h-1.5 rounded-full transition-all duration-300',
                s < step ? 'bg-[#c62828]' : s === step ? 'bg-[#0b1c2c] w-4' : 'bg-slate-300'
              )}
            />
          ))}
        </div>
      </div>

      <div className="p-5">
        {/* STEP 1: Bike Details */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            {/* Vehicle Type */}
            <div>
              <label className="form-label">Vehicle Type</label>
              <div className="grid grid-cols-2 gap-2">
                {VEHICLE_TYPES.map(vt => (
                  <button
                    key={vt.value}
                    type="button"
                    onClick={() => { setVehicleType(vt.value as 'motorcycle' | 'scooter'); setBrand(''); setBrandSlug(''); setModel('') }}
                    className={cn(
                      'flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium transition-all',
                      vehicleType === vt.value
                        ? 'border-[#c62828] bg-red-50 text-[#b91c1c]'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    )}
                    aria-pressed={vehicleType === vt.value}
                  >
                    <span className="text-lg">{vt.icon}</span>
                    {vt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand */}
            <div>
              <label className="form-label" htmlFor="calc-brand">Brand</label>
              <select
                id="calc-brand"
                className="form-select"
                value={brandSlug}
                onChange={(e) => {
                  setBrandSlug(e.target.value)
                  const b = brands.find(br => br.slug === e.target.value)
                  setBrand(b?.name || '')
                  setModel('')
                }}
              >
                <option value="">Select brand</option>
                {loadingBrands ? (
                  <option disabled>Loading...</option>
                ) : (
                  brands.map(b => (
                    <option key={b.id} value={b.slug}>{b.name}</option>
                  ))
                )}
              </select>
            </div>

            {/* Model */}
            <div>
              <label className="form-label" htmlFor="calc-model">Model</label>
              <select
                id="calc-model"
                className="form-select"
                value={model}
                onChange={e => setModel(e.target.value)}
                disabled={!brandSlug}
              >
                <option value="">{brandSlug ? 'Select model' : 'Select brand first'}</option>
                {loadingModels ? (
                  <option disabled>Loading...</option>
                ) : (
                  models.map(m => (
                    <option key={m.id} value={m.slug}>{m.name}</option>
                  ))
                )}
                {!loadingModels && brandSlug && models.length === 0 && (
                  <option value="other">Other / Not listed</option>
                )}
              </select>
            </div>

            {/* Year */}
            <div>
              <label className="form-label" htmlFor="calc-year">Manufacturing Year</label>
              <select
                id="calc-year"
                className="form-select"
                value={year}
                onChange={e => setYear(e.target.value)}
              >
                <option value="">Select year</option>
                {years.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!canProceedStep1}
              className="btn btn-primary w-full mt-2"
              id="calc-step1-next"
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: Condition, City, Optional */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-800 transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>

            {/* Bike summary */}
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
              <span className="text-sm">{vehicleType === 'motorcycle' ? '🏍️' : '🛵'}</span>
              <span className="text-xs text-gray-700">{brand} · {model} · {year}</span>
            </div>

            {/* Condition */}
            <div>
              <label className="form-label">Bike Condition</label>
              <div className="space-y-1.5">
                {CONDITIONS.map(c => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setCondition(c.value)}
                    className={cn(
                      'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm transition-all',
                      condition === c.value
                        ? 'border-[#c62828] bg-red-50'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    )}
                    aria-pressed={condition === c.value}
                    id={`calc-condition-${c.value}`}
                  >
                    <span className={cn('font-medium', condition === c.value ? 'text-[#b91c1c]' : 'text-slate-700')}>
                      {c.label}
                    </span>
                    <span className="text-xs text-gray-500">{c.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* City */}
            <div>
              <label className="form-label" htmlFor="calc-city">Your City</label>
              <select
                id="calc-city"
                className="form-select"
                value={city}
                onChange={e => setCity(e.target.value)}
              >
                <option value="">Select city</option>
                {CITIES.map(c => (
                  <option key={c} value={c.toLowerCase()}>{c}</option>
                ))}
              </select>
            </div>

            {/* Optional Fields */}
            <details className="group">
              <summary className="text-xs text-gray-600 hover:text-gray-800 cursor-pointer select-none flex items-center gap-1 transition-colors">
                <span>+ Optional details for a more accurate estimate</span>
              </summary>
              <div className="mt-3 space-y-3">
                <div>
                  <label className="form-label" htmlFor="calc-phone">Phone Number</label>
                  <input
                    id="calc-phone"
                    type="tel"
                    className="form-input"
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={e => { setPhone(e.target.value); if (phoneError) validatePhone(e.target.value) }}
                    onBlur={() => phone && validatePhone(phone)}
                    maxLength={13}
                    autoComplete="tel"
                  />
                  {phoneError && <p className="form-error">{phoneError}</p>}
                  <p className="text-xs text-gray-500 mt-1">We may contact you with the estimate (optional)</p>
                </div>
                <div>
                  <label className="form-label" htmlFor="calc-reg">Registration Number (optional)</label>
                  <input
                    id="calc-reg"
                    type="text"
                    className="form-input"
                    placeholder="e.g. UK07AB1234"
                    value={regNumber}
                    onChange={e => setRegNumber(e.target.value.toUpperCase())}
                    maxLength={15}
                  />
                </div>
              </div>
            </details>

            {error && (
              <div className="flex items-start gap-2 bg-red-950/30 border border-red-500/20 rounded-lg px-3 py-2.5">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}

            <button
              type="button"
              onClick={handleCalculate}
              disabled={!canProceedStep2 || loading}
              className="btn btn-primary w-full mt-2"
              id="calc-calculate"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Calculating...
                </>
              ) : (
                <>
                  Calculate Scrap Value
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* STEP 3: Result */}
        {step === 3 && result && (
          <div className="space-y-4 animate-fade-in">
            {/* Success badge */}
            <div className="flex items-center gap-2 text-emerald-700 font-medium text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Estimated range calculated</span>
            </div>

            {/* Bike info */}
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
              <span className="text-sm">{vehicleType === 'motorcycle' ? '🏍️' : '🛵'}</span>
              <span className="text-xs text-gray-700">{brand} · {model} · {year} · {result.conditionLabel}</span>
            </div>

            {/* Result */}
            <div className="calculator-result text-center">
              <p className="text-xs text-gray-600 mb-2">Estimated Scrap Value</p>
              <div className="font-display font-800 text-3xl text-gray-900 mb-1">
                {formatCurrency(result.minValue)} – {formatCurrency(result.maxValue)}
              </div>
              <p className="text-xs text-gray-500">Based on {city} rates · {result.conditionLabel}</p>
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5">
              <AlertCircle className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-gray-500 leading-relaxed">{result.disclaimer}</p>
            </div>

            {/* CTAs */}
            <div className="space-y-2">
              {!leadSubmitted && (
                <a
                  href={`https://wa.me/919319883351?text=Hi%2C%20I%20have%20a%20${brand}%20${model}%20(${year})%20bike%20in%20${result.conditionLabel}%20condition.%20The%20estimated%20value%20is%20${formatCurrency(result.minValue)}%E2%80%93${formatCurrency(result.maxValue)}.%20Can%20you%20help%20me%20proceed?`}
                  id="calc-result-whatsapp"
                  onClick={() => trackContactClick({ method: 'whatsapp', location: 'calculator_result' })}
                  className="btn w-full text-white"
                  style={{ backgroundColor: '#25D366' }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Request Pickup on WhatsApp
                </a>
              )}
              {leadSubmitted && (
                <div className="text-center py-2">
                  <p className="text-xs text-emerald-700 font-medium flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Your request has been noted. We&apos;ll be in touch.
                  </p>
                </div>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-secondary w-full text-sm"
                id="calc-reset"
              >
                Calculate for another bike
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
