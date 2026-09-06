import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { calculateBikeScrapValue } from '@/lib/pricing'
import { rateLimit, getClientIp, rateLimitResponse, sanitizeInput } from '@/lib/security'
import prisma from '@/lib/prisma'

const calculatorSchema = z.object({
  vehicleType: z.enum(['motorcycle', 'scooter'], {
    errorMap: () => ({ message: 'Vehicle type must be motorcycle or scooter' }),
  }),
  brand: z.string().min(1).max(100),
  model: z.string().min(1).max(100),
  year: z.number().int().min(1990).max(new Date().getFullYear()),
  condition: z.enum(['running', 'non-running', 'damaged', 'accident-damaged', 'severely-damaged']),
  city: z.string().min(1).max(100),
  phone: z.string().optional(),
  registrationNumber: z.string().max(20).optional(),
})

export async function POST(request: NextRequest) {
  // Rate limit: 15 calculations per minute per IP
  const ip = getClientIp(request)
  const { success } = rateLimit(ip, 15, 60_000)
  if (!success) return rateLimitResponse()

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  // Validate
  const parsed = calculatorSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid input', details: parsed.error.flatten().fieldErrors },
      { status: 422 }
    )
  }

  const data = parsed.data

  // Sanitize strings
  const cleanBrand = sanitizeInput(data.brand)
  const cleanModel = sanitizeInput(data.model)
  const cleanCity = sanitizeInput(data.city)

  try {
    // Calculate
    const result = await calculateBikeScrapValue({
      vehicleType: data.vehicleType,
      brand: cleanBrand,
      model: cleanModel,
      year: data.year,
      condition: data.condition,
      city: cleanCity,
    })

    // If phone provided, save as a lead
    if (data.phone) {
      const cleanPhone = data.phone.replace(/[\s\-\+\(\)]/g, '').replace(/^91/, '')
      if (/^[6-9]\d{9}$/.test(cleanPhone)) {
        try {
          await prisma.lead.create({
            data: {
              name: 'Calculator Lead',
              phone: cleanPhone,
              vehicleType: data.vehicleType,
              brand: cleanBrand,
              model: cleanModel,
              manufacturingYear: data.year,
              condition: data.condition,
              city: cleanCity,
              registrationNumber: data.registrationNumber || null,
              estimatedValueMin: result.minValue,
              estimatedValueMax: result.maxValue,
              source: 'website',
              status: 'NEW',
              ipAddress: ip,
            },
          })
        } catch {
          // Non-critical: don't fail if lead save fails
        }
      }
    }

    return NextResponse.json({
      minValue: result.minValue,
      maxValue: result.maxValue,
      conditionLabel: result.conditionLabel,
      disclaimer: result.disclaimer,
    })
  } catch (err) {
    console.error('Calculator error:', err)
    return NextResponse.json(
      { error: 'Could not calculate. Please try again.' },
      { status: 500 }
    )
  }
}
