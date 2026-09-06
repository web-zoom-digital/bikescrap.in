import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') // 'motorcycle' | 'scooter'

  try {
    const where = type ? { isActive: true, models: { some: { vehicleType: type } } } : { isActive: true }

    const brands = await prisma.bikeBrand.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      select: { id: true, name: true, slug: true },
    })

    return NextResponse.json({ brands })
  } catch {
    return NextResponse.json({ brands: getFallbackBrands() })
  }
}

// Fallback brands if DB is not available
function getFallbackBrands() {
  return [
    { id: '1', name: 'Hero', slug: 'hero' },
    { id: '2', name: 'Honda', slug: 'honda' },
    { id: '3', name: 'Bajaj', slug: 'bajaj' },
    { id: '4', name: 'TVS', slug: 'tvs' },
    { id: '5', name: 'Yamaha', slug: 'yamaha' },
    { id: '6', name: 'Royal Enfield', slug: 'royal-enfield' },
    { id: '7', name: 'Suzuki', slug: 'suzuki' },
    { id: '8', name: 'KTM', slug: 'ktm' },
    { id: '9', name: 'Jawa', slug: 'jawa' },
    { id: '10', name: 'Mahindra', slug: 'mahindra' },
    { id: '11', name: 'Vespa', slug: 'vespa' },
    { id: '12', name: 'Aprilia', slug: 'aprilia' },
    { id: '13', name: 'Ola Electric', slug: 'ola-electric' },
    { id: '14', name: 'Ather', slug: 'ather' },
    { id: '15', name: 'Other', slug: 'other' },
  ]
}
