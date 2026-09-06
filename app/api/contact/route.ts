import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import prisma from '@/lib/prisma'
import { rateLimit, getClientIp, rateLimitResponse, sanitizeInput } from '@/lib/security'

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().email().optional().or(z.literal('')),
  city: z.string().max(100).optional(),
  bikeType: z.string().max(200).optional(),
  message: z.string().min(10).max(1000),
  // Honeypot
  website: z.string().max(0).optional(),
})

export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const { success } = rateLimit(ip, 5, 60_000)
  if (!success) return rateLimitResponse()

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid input', details: parsed.error.flatten().fieldErrors },
      { status: 422 }
    )
  }

  const data = parsed.data

  if (data.website) {
    return NextResponse.json({ success: true })
  }

  try {
    await prisma.contactMessage.create({
      data: {
        name: sanitizeInput(data.name),
        phone: data.phone,
        email: data.email ? sanitizeInput(data.email) : null,
        city: data.city ? sanitizeInput(data.city) : null,
        bikeType: data.bikeType ? sanitizeInput(data.bikeType) : null,
        message: sanitizeInput(data.message),
        ipAddress: ip,
      },
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact message error:', err)
    return NextResponse.json({ error: 'Could not send message. Please try again.' }, { status: 500 })
  }
}
