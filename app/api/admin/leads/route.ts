import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import prisma from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-dev-secret-change-in-production'

// GET all leads (admin only)
export async function GET(request: NextRequest) {
  const auth = await verifyAdminToken(request)
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '25')
  const search = searchParams.get('search') || ''

  try {
    const where = {
      ...(status && status !== 'ALL' ? { status } : {}),
      ...(search ? {
        OR: [
          { name: { contains: search } },
          { phone: { contains: search } },
          { brand: { contains: search } },
          { model: { contains: search } },
          { city: { contains: search } },
        ],
      } : {}),
    }

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true, name: true, phone: true, email: true,
          vehicleType: true, brand: true, model: true,
          manufacturingYear: true, condition: true, city: true,
          estimatedValueMin: true, estimatedValueMax: true,
          status: true, source: true, createdAt: true,
        },
      }),
      prisma.lead.count({ where }),
    ])

    return NextResponse.json({
      leads,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (err) {
    console.error('Leads fetch error:', err)
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 })
  }
}

// PATCH — update lead status
export async function PATCH(request: NextRequest) {
  const auth = await verifyAdminToken(request)
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let body: { id: string; status: string; notes?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid body' }, { status: 400 })
  }

  const validStatuses = ['NEW', 'CONTACTED', 'PICKUP_SCHEDULED', 'INSPECTION_DONE', 'CONVERTED', 'REJECTED', 'LOST']
  if (!validStatuses.includes(body.status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 422 })
  }

  try {
    const lead = await prisma.lead.update({
      where: { id: body.id },
      data: {
        status: body.status,
        ...(body.notes !== undefined ? { notes: body.notes } : {}),
      },
    })
    return NextResponse.json({ success: true, lead })
  } catch {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}
