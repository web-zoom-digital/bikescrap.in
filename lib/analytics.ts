declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>
    gtag?: (...args: unknown[]) => void
  }
}

type EventParams = Record<string, string | number | boolean | undefined>

function cleanParams(params: EventParams = {}): Record<string, string | number | boolean> {
  const cleaned: Record<string, string | number | boolean> = {}
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      cleaned[key] = value
    }
  }
  return cleaned
}

function ensureGtag(): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments as unknown as unknown[])
    }
  }
}

export function trackEvent(eventName: string, params: EventParams = {}): void {
  if (typeof window === 'undefined') return
  const payload = cleanParams(params)

  try {
    ensureGtag()
    window.gtag!('event', eventName, payload)
  } catch {
    // Analytics must never break UX
  }
}

export function trackPageView(pagePath: string): void {
  if (typeof window === 'undefined') return
  const pageLocation = `${window.location.origin}${pagePath}`
  const pageTitle = document.title

  try {
    ensureGtag()
    window.gtag!('event', 'page_view', {
      page_path: pagePath,
      page_location: pageLocation,
      page_title: pageTitle,
    })
  } catch {
    // No-op
  }
}

export function trackCalculatorEstimate({
  vehicleType,
  condition,
  city,
}: {
  vehicleType: string
  condition: string
  city: string
}): void {
  trackEvent('view_item', {
    item_category: vehicleType,
    item_variant: condition,
    city,
  })
}

export function trackLeadGenerated({
  source,
  vehicleType,
  city,
}: {
  source: 'calculator' | 'contact_form'
  vehicleType?: string
  city?: string
}): void {
  trackEvent('generate_lead', {
    lead_source: source,
    vehicle_type: vehicleType,
    city,
  })
}

export function trackFormSubmit({
  formName,
  city,
}: {
  formName: string
  city?: string
}): void {
  trackEvent('form_submit', {
    form_name: formName,
    city,
  })
}

export function trackContactClick({
  method,
  location,
}: {
  method: 'phone' | 'whatsapp' | 'email'
  location: string
}): void {
  trackEvent('contact_click', {
    contact_method: method,
    link_location: location,
  })
}
