import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { verifyAdminToken } from '@/lib/auth'

// GET dashboard stats
export async function GET(request: NextRequest) {
  const auth = await verifyAdminToken(request)
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const [
      totalLeads,
      newLeads,
      contactedLeads,
      convertedLeads,
      totalMessages,
      recentLeads,
    ] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: 'NEW' } }),
      prisma.lead.count({ where: { status: 'CONTACTED' } }),
      prisma.lead.count({ where: { status: 'CONVERTED' } }),
      prisma.contactMessage.count(),
      prisma.lead.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true, name: true, phone: true, vehicleType: true,
          brand: true, model: true, condition: true, city: true,
          estimatedValueMin: true, estimatedValueMax: true,
          status: true, createdAt: true,
        },
      }),
    ])

    return NextResponse.json({
      stats: {
        totalLeads,
        newLeads,
        contactedLeads,
        convertedLeads,
        totalMessages,
      },
      recentLeads,
    })
  } catch (err) {
    console.error('Stats error:', err)
    return NextResponse.json({ error: 'Failed to load stats' }, { status: 500 })
  }
}
