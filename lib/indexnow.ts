import { BLOG_ARTICLES_LIST } from './blog'
import { LOCATIONS_LIST } from './locations'
import { SITE_URL, STATIC_INDEXABLE_ROUTES, absoluteUrl } from './site-config'

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'
const MAX_BATCH_SIZE = 10_000
const DEFAULT_COOLDOWN_MS = 10 * 60 * 1000
const REQUEST_TIMEOUT_MS = 8_000
const MAX_RETRIES = 3

const recentSubmissionCache = new Map<string, number>()

export interface IndexNowSubmissionResult {
  ok: boolean
  configured: boolean
  endpoint: string
  status: number
  submitted: string[]
  skipped: string[]
  invalid: string[]
  errors: string[]
  timestamp: string
}

export function getIndexNowKey(): string | null {
  const raw = process.env.INDEXNOW_KEY?.trim()
  if (!raw) return null
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(raw)) return null
  return raw
}

export function isIndexNowConfigured(): boolean {
  return getIndexNowKey() !== null
}

export function getAllIndexableUrls(): string[] {
  const urls = new Set<string>()
  for (const route of STATIC_INDEXABLE_ROUTES) {
    urls.add(absoluteUrl(route.path))
  }
  for (const city of LOCATIONS_LIST) {
    urls.add(absoluteUrl(`/locations/${city.slug}`))
  }
  for (const article of BLOG_ARTICLES_LIST) {
    urls.add(absoluteUrl(`/blog/${article.slug}`))
  }
  return Array.from(urls)
}

export function validateIndexNowUrls(
  urls: string[],
  siteUrl: string = SITE_URL
): { valid: string[]; invalid: string[] } {
  const base = new URL(siteUrl)
  const validSet = new Set<string>()
  const invalid: string[] = []

  for (const raw of urls) {
    const candidate = raw.trim()
    if (!candidate) continue

    try {
      const normalized = candidate.startsWith('/')
        ? new URL(candidate, base)
        : new URL(candidate)

      const isAllowedProtocol =
        normalized.protocol === base.protocol || normalized.protocol === 'https:'
      const isSameHost = normalized.host === base.host
      const hasQueryOrHash = Boolean(normalized.search || normalized.hash)
      const isPrivateRoute =
        normalized.pathname.startsWith('/admin') ||
        normalized.pathname.startsWith('/api')

      if (!isAllowedProtocol || !isSameHost || hasQueryOrHash || isPrivateRoute) {
        invalid.push(candidate)
        continue
      }

      const cleanUrl =
        normalized.pathname === '/'
          ? base.origin
          : `${base.origin}${normalized.pathname.replace(/\/+$/, '')}`
      validSet.add(cleanUrl)
    } catch {
      invalid.push(candidate)
    }
  }

  return { valid: Array.from(validSet), invalid }
}

async function postBatchWithRetry(payload: {
  host: string
  key: string
  keyLocation: string
  urlList: string[]
}): Promise<{ ok: boolean; status: number; error?: string }> {
  let lastStatus = 0
  let lastError = 'Unknown error'

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      lastStatus = response.status
      if (response.ok || response.status === 202) {
        return { ok: true, status: response.status }
      }

      const text = await response.text().catch(() => '')
      lastError = `HTTP ${response.status}${text ? `: ${text.slice(0, 200)}` : ''}`

      const retryable = response.status === 429 || response.status >= 500
      if (!retryable || attempt === MAX_RETRIES) {
        return { ok: false, status: response.status, error: lastError }
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : 'Network error'
      if (attempt === MAX_RETRIES) {
        return { ok: false, status: 0, error: lastError }
      }
    } finally {
      clearTimeout(timer)
    }

    const backoffMs = 400 * 2 ** (attempt - 1)
    await new Promise((resolve) => setTimeout(resolve, backoffMs))
  }

  return { ok: false, status: lastStatus, error: lastError }
}

export async function submitIndexNowUrls(
  urls: string[],
  options: { force?: boolean; cooldownMs?: number } = {}
): Promise<IndexNowSubmissionResult> {
  const timestamp = new Date().toISOString()
  const key = getIndexNowKey()
  const { valid, invalid } = validateIndexNowUrls(urls)

  if (!key) {
    return {
      ok: false,
      configured: false,
      endpoint: INDEXNOW_ENDPOINT,
      status: 0,
      submitted: [],
      skipped: valid,
      invalid,
      errors: [
        'INDEXNOW_KEY environment variable is missing or invalid (expected 8-128 alphanumeric/hyphen chars).',
      ],
      timestamp,
    }
  }

  const now = Date.now()
  const cooldownMs = options.cooldownMs ?? DEFAULT_COOLDOWN_MS
  const toSubmit: string[] = []
  const skipped: string[] = []

  for (const url of valid) {
    const lastSent = recentSubmissionCache.get(url)
    if (!options.force && lastSent && now - lastSent < cooldownMs) {
      skipped.push(url)
    } else {
      toSubmit.push(url)
    }
  }

  if (toSubmit.length === 0) {
    return {
      ok: true,
      configured: true,
      endpoint: INDEXNOW_ENDPOINT,
      status: 200,
      submitted: [],
      skipped,
      invalid,
      errors: [],
      timestamp,
    }
  }

  const host = new URL(SITE_URL).host
  const keyLocation = `${SITE_URL}/${key}.txt`
  const submitted: string[] = []
  const errors: string[] = []
  let finalStatus = 200

  for (let i = 0; i < toSubmit.length; i += MAX_BATCH_SIZE) {
    const batch = toSubmit.slice(i, i + MAX_BATCH_SIZE)
    const res = await postBatchWithRetry({
      host,
      key,
      keyLocation,
      urlList: batch,
    })

    finalStatus = res.status
    if (res.ok) {
      const sentAt = Date.now()
      for (const u of batch) {
        recentSubmissionCache.set(u, sentAt)
        submitted.push(u)
      }
      console.info(
        `[IndexNow] Submitted ${batch.length} URL(s) to ${host} (status ${res.status})`
      )
    } else {
      errors.push(res.error || 'IndexNow submission failed')
      console.error(
        `[IndexNow] Failed submitting ${batch.length} URL(s) to ${host}: ${res.error}`
      )
    }
  }

  return {
    ok: errors.length === 0,
    configured: true,
    endpoint: INDEXNOW_ENDPOINT,
    status: finalStatus,
    submitted,
    skipped,
    invalid,
    errors,
    timestamp,
  }
}
