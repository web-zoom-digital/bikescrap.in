import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// Fallback models indexed by brand slug
const FALLBACK_MODELS: Record<string, { motorcycles: string[]; scooters: string[] }> = {
  hero: {
    motorcycles: ['Splendor Plus', 'Splendor Pro', 'HF Deluxe', 'Passion Pro', 'Glamour', 'Super Splendor', 'Xtreme 160R', 'Xpulse 200'],
    scooters: ['Pleasure Plus', 'Destini 125', 'Maestro Edge', 'Xoom'],
  },
  honda: {
    motorcycles: ['CD 110 Dream', 'Shine', 'SP 125', 'Unicorn', 'CB Hornet', 'CB350', 'CBF 190R'],
    scooters: ['Activa 6G', 'Activa 125', 'Dio', 'Grazia', 'Aviator'],
  },
  bajaj: {
    motorcycles: ['Platina', 'CT100', 'Pulsar 125', 'Pulsar 150', 'Pulsar 180', 'Pulsar 200NS', 'Pulsar RS200', 'Pulsar N250', 'Avenger 160', 'Dominar 400'],
    scooters: ['Chetak Electric'],
  },
  tvs: {
    motorcycles: ['Star City+', 'Radeon', 'Apache RTR 160', 'Apache RTR 200', 'Apache RR 310', 'Raider 125'],
    scooters: ['Jupiter', 'NTORQ 125', 'Scooty Pep+', 'Zest 110', 'iQube Electric'],
  },
  yamaha: {
    motorcycles: ['SZ-RR', 'Saluto 125', 'FZ-S V3', 'FZ-X', 'MT-15 V2', 'R15 V4'],
    scooters: ['Fascino 125', 'Ray ZR 125', 'RayZR Street Rally'],
  },
  'royal-enfield': {
    motorcycles: ['Bullet 350', 'Classic 350', 'Meteor 350', 'Thunderbird 350X', 'Himalayan', 'Interceptor 650', 'Continental GT 650', 'Scram 411'],
    scooters: [],
  },
  suzuki: {
    motorcycles: ['Gixxer 150', 'Gixxer SF 250', 'Intruder'],
    scooters: ['Access 125', 'Burgman Street'],
  },
  ktm: {
    motorcycles: ['Duke 125', 'Duke 200', 'Duke 390', 'RC 200', 'RC 390', 'Adventure 390'],
    scooters: [],
  },
  jawa: {
    motorcycles: ['Jawa 42', 'Jawa Perak', 'Jawa 350'],
    scooters: [],
  },
  mahindra: {
    motorcycles: ['Mojo 300', 'Centuro'],
    scooters: ['Gusto 125'],
  },
  vespa: {
    motorcycles: [],
    scooters: ['VXL 125', 'SXL 150', 'VXL 150'],
  },
  aprilia: {
    motorcycles: [],
    scooters: ['SR 125', 'SR 160', 'Storm 125'],
  },
  'ola-electric': {
    motorcycles: [],
    scooters: ['S1', 'S1 Pro', 'S1 Air', 'S1 X'],
  },
  ather: {
    motorcycles: [],
    scooters: ['450X', '450 Plus', 'Rizta'],
  },
  other: {
    motorcycles: ['Other Motorcycle'],
    scooters: ['Other Scooter'],
  },
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const brandSlug = searchParams.get('brand')
  const type = searchParams.get('type') // 'motorcycle' | 'scooter'

  if (!brandSlug) {
    return NextResponse.json({ models: [] })
  }

  try {
    const brand = await prisma.bikeBrand.findFirst({
      where: { slug: brandSlug, isActive: true },
    })

    if (!brand) {
      return NextResponse.json({ models: getFallbackModels(brandSlug, type) })
    }

    const models = await prisma.bikeModel.findMany({
      where: {
        brandId: brand.id,
        isActive: true,
        ...(type ? { vehicleType: type } : {}),
      },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      select: { id: true, name: true, slug: true, vehicleType: true },
    })

    if (models.length === 0) {
      return NextResponse.json({ models: getFallbackModels(brandSlug, type) })
    }

    return NextResponse.json({ models })
  } catch {
    return NextResponse.json({ models: getFallbackModels(brandSlug, type) })
  }
}

function getFallbackModels(brandSlug: string, type?: string | null) {
  const brand = FALLBACK_MODELS[brandSlug]
  if (!brand) {
    return [{ id: '0', name: 'Other', slug: 'other', vehicleType: type || 'motorcycle' }]
  }

  const list = type === 'scooter'
    ? brand.scooters
    : type === 'motorcycle'
    ? brand.motorcycles
    : [...brand.motorcycles, ...brand.scooters]

  return list.map((name, i) => ({
    id: String(i),
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    vehicleType: type || 'motorcycle',
  }))
}
