import prisma from './prisma'

interface PricingInput {
  vehicleType: 'motorcycle' | 'scooter'
  brand: string
  model: string
  year: number
  condition: 'running' | 'non-running' | 'damaged' | 'accident-damaged' | 'severely-damaged'
  city: string
}

interface PricingResult {
  minValue: number
  maxValue: number
  baseValue: number
  conditionLabel: string
  disclaimer: string
}

// Condition multipliers
const CONDITION_MULTIPLIERS: Record<string, number> = {
  running: 1.0,
  'non-running': 0.78,
  damaged: 0.62,
  'accident-damaged': 0.48,
  'severely-damaged': 0.35,
}

const CONDITION_LABELS: Record<string, string> = {
  running: 'Running Condition',
  'non-running': 'Non-Running',
  damaged: 'Damaged',
  'accident-damaged': 'Accident Damaged',
  'severely-damaged': 'Severely Damaged',
}

// Default weights in kg
const DEFAULT_WEIGHTS: Record<string, number> = {
  motorcycle: 130,
  scooter: 95,
}

// Base scrap metal rate per kg (configurable via admin)
const BASE_RATE_PER_KG = 24

// City adjustment factors
const CITY_ADJUSTMENTS: Record<string, number> = {
  mumbai: 1.08,
  delhi: 1.05,
  bangalore: 1.06,
  pune: 1.04,
  hyderabad: 1.03,
  chennai: 1.03,
  kolkata: 1.02,
  ahmedabad: 1.02,
  surat: 1.01,
  default: 1.0,
}

export async function calculateBikeScrapValue(input: PricingInput): Promise<PricingResult> {
  const conditionMultiplier = CONDITION_MULTIPLIERS[input.condition] ?? 0.5
  const conditionLabel = CONDITION_LABELS[input.condition] ?? input.condition
  const defaultWeight = DEFAULT_WEIGHTS[input.vehicleType] ?? 110

  // Check DB for specific pricing rule
  let baseValue: number | null = null
  let minValue: number | null = null
  let maxValue: number | null = null

  try {
    const brand = await prisma.bikeBrand.findFirst({
      where: { slug: input.brand.toLowerCase().replace(/\s+/g, '-'), isActive: true },
    })

    if (brand) {
      const rule = await prisma.pricingRule.findFirst({
        where: {
          brandId: brand.id,
          isActive: true,
          OR: [
            { yearFrom: null, yearTo: null },
            {
              yearFrom: { lte: input.year },
              yearTo: { gte: input.year },
            },
          ],
        },
        orderBy: { priority: 'desc' },
      })

      if (rule) {
        const weight = rule.estimatedWeightKg ?? defaultWeight
        const rate = rule.baseRatePerKg
        const cityKey = input.city.toLowerCase()
        const cityAdj = CITY_ADJUSTMENTS[cityKey] ?? CITY_ADJUSTMENTS.default
        const locAdj = 1 + rule.locationAdjustment / 100

        baseValue = weight * rate * conditionMultiplier * cityAdj * locAdj + rule.additionalAdjustment
        minValue = Math.max(rule.minimumValue, Math.round(baseValue! * 0.88))
        maxValue = Math.min(rule.maximumValue, Math.round(baseValue! * 1.12))
      }
    }
  } catch {
    // Fall through to formula-based calculation
  }

  if (baseValue === null || minValue === null || maxValue === null) {
    // Formula-based calculation
    const ageYears = new Date().getFullYear() - input.year
    const ageFactor = Math.max(0.6, 1 - ageYears * 0.015)
    const cityKey = input.city.toLowerCase()
    const cityAdj = CITY_ADJUSTMENTS[cityKey] ?? CITY_ADJUSTMENTS.default

    baseValue = defaultWeight * BASE_RATE_PER_KG * conditionMultiplier * ageFactor * cityAdj
    minValue = Math.round(Math.max(1500, baseValue * 0.88))
    maxValue = Math.round(Math.min(50000, baseValue * 1.12))
  }

  return {
    minValue,
    maxValue,
    baseValue: Math.round(baseValue),
    conditionLabel,
    disclaimer:
      'This is an estimated range only. The final scrap value will be determined after physical inspection, verification of vehicle condition and applicable documentation.',
  }
}
