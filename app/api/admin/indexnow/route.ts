import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { isAdmin, verifyAdminToken } from '@/lib/auth'
import {
  getAllIndexableUrls,
  isIndexNowConfigured,
  submitIndexNowUrls,
} from '@/lib/indexnow'
import { SITE_URL } from '@/lib/site-config'
import { getClientIp, rateLimit, rateLimitResponse } from '@/lib/security'

const indexNowBodySchema = z.object({
  urls: z.array(z.string().min(1)).max(1000).optional(),
  submitAllSitemap: z.boolean().optional(),
  force: z.boolean().optional(),
})

export async function GET(request: NextRequest) {
  const auth = await verifyAdminToken(request)
  if (!isAdmin(auth)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const indexableUrls = getAllIndexableUrls()
  return NextResponse.json({
    configured: isIndexNowConfigured(),
    host: new URL(SITE_URL).host,
    keyVerificationPathConfigured: isIndexNowConfigured(),
    indexableUrlCount: indexableUrls.length,
  })
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const limit = rateLimit(`indexnow:${ip}`, 10, 60_000)
  if (!limit.success) {
    return rateLimitResponse()
  }

  const auth = await verifyAdminToken(request)
  if (!isAdmin(auth)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const parsed = indexNowBodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const urls = parsed.data.submitAllSitemap
    ? getAllIndexableUrls()
    : parsed.data.urls || []

  if (urls.length === 0) {
    return NextResponse.json(
      { error: 'Provide either urls[] or submitAllSitemap: true' },
      { status: 400 }
    )
  }

  const result = await submitIndexNowUrls(urls, {
    force: parsed.data.force,
  })

  if (!result.configured) {
    return NextResponse.json(result, { status: 503 })
  }

  return NextResponse.json(result, { status: result.ok ? 200 : 502 })
}
