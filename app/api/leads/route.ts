import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import prisma from '@/lib/prisma'
import { rateLimit, getClientIp, rateLimitResponse, sanitizeInput } from '@/lib/security'

const leadSchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().email().optional().or(z.literal('')),
  vehicleType: z.enum(['motorcycle', 'scooter']),
  brand: z.string().min(1).max(100),
  model: z.string().min(1).max(100),
  manufacturingYear: z.number().int().min(1990).max(new Date().getFullYear()),
  registrationNumber: z.string().max(20).optional(),
  condition: z.enum(['running', 'non-running', 'damaged', 'accident-damaged', 'severely-damaged']),
  fuelType: z.enum(['petrol', 'electric', 'other']).optional(),
  city: z.string().min(1).max(100),
  address: z.string().max(500).optional(),
  pincode: z.string().max(10).optional(),
  preferredPickupDate: z.string().optional(),
  estimatedValueMin: z.number().int().optional(),
  estimatedValueMax: z.number().int().optional(),
  source: z.string().max(50).optional(),
  // Honeypot
  website: z.string().max(0, 'Bot detected').optional(),
})

export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const { success } = rateLimit(ip, 10, 60_000)
  if (!success) return rateLimitResponse()

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const parsed = leadSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid input', details: parsed.error.flatten().fieldErrors },
      { status: 422 }
    )
  }

  const data = parsed.data

  // Honeypot check
  if (data.website) {
    return NextResponse.json({ success: true }) // Silent pass for bots
  }

  try {
    const lead = await prisma.lead.create({
      data: {
        name: sanitizeInput(data.name),
        phone: data.phone,
        email: data.email ? sanitizeInput(data.email) : null,
        vehicleType: data.vehicleType,
        brand: sanitizeInput(data.brand),
        model: sanitizeInput(data.model),
        manufacturingYear: data.manufacturingYear,
        registrationNumber: data.registrationNumber ? sanitizeInput(data.registrationNumber) : null,
        condition: data.condition,
        fuelType: data.fuelType || 'petrol',
        city: sanitizeInput(data.city),
        address: data.address ? sanitizeInput(data.address) : null,
        pincode: data.pincode || null,
        preferredPickupDate: data.preferredPickupDate || null,
        estimatedValueMin: data.estimatedValueMin || null,
        estimatedValueMax: data.estimatedValueMax || null,
        source: data.source || 'website',
        status: 'NEW',
        ipAddress: ip,
        userAgent: request.headers.get('user-agent') || null,
      },
    })

    return NextResponse.json({ success: true, id: lead.id })
  } catch (err) {
    console.error('Lead creation error:', err)
    return NextResponse.json({ error: 'Could not submit. Please try again.' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  // This endpoint is for admin only — auth check needed
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}
