import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-dev-secret-change-in-production'

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase()

  // Enforce canonical non-www host via 301 redirect
  if (host === 'www.bikescrap.com') {
    const targetUrl = new URL(`https://bikescrap.com${pathname}${search}`)
    return NextResponse.redirect(targetUrl, { status: 301 })
  }

  // Serve dynamic Bing IndexNow key verification file if configured
  const indexNowKey = process.env.INDEXNOW_KEY?.trim()
  if (
    indexNowKey &&
    /^[a-zA-Z0-9-]{8,128}$/.test(indexNowKey) &&
    pathname === `/${indexNowKey}.txt`
  ) {
    return new NextResponse(indexNowKey, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    })
  }

  // Protect /admin routes (except /admin/login)
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    const token = request.cookies.get('admin_token')?.value

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }

    try {
      jwt.verify(token, JWT_SECRET)
    } catch {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  // Security headers on all responses
  const response = NextResponse.next()
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')

  if (pathname.startsWith('/admin')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api/|images/).*)',
  ],
}
