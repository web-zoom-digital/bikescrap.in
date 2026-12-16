/**
 * Prisma Seed Script — BikeScrap.com
 * Run with: npx prisma db seed
 * OR: npx ts-node prisma/seed.ts
 */

import prisma from '../lib/prisma'
import bcrypt from 'bcryptjs'

const BRANDS = [
  { name: 'Hero', slug: 'hero', sortOrder: 1 },
  { name: 'Honda', slug: 'honda', sortOrder: 2 },
  { name: 'Bajaj', slug: 'bajaj', sortOrder: 3 },
  { name: 'TVS', slug: 'tvs', sortOrder: 4 },
  { name: 'Yamaha', slug: 'yamaha', sortOrder: 5 },
  { name: 'Royal Enfield', slug: 'royal-enfield', sortOrder: 6 },
  { name: 'Suzuki', slug: 'suzuki', sortOrder: 7 },
  { name: 'KTM', slug: 'ktm', sortOrder: 8 },
  { name: 'Jawa', slug: 'jawa', sortOrder: 9 },
  { name: 'Mahindra', slug: 'mahindra', sortOrder: 10 },
  { name: 'Vespa', slug: 'vespa', sortOrder: 11 },
  { name: 'Aprilia', slug: 'aprilia', sortOrder: 12 },
  { name: 'Ola Electric', slug: 'ola-electric', sortOrder: 13 },
  { name: 'Ather', slug: 'ather', sortOrder: 14 },
  { name: 'Other', slug: 'other', sortOrder: 99 },
]

const MODELS: Record<string, { name: string; slug: string; vehicleType: string; weightKg: number }[]> = {
  hero: [
    { name: 'Splendor Plus', slug: 'splendor-plus', vehicleType: 'motorcycle', weightKg: 109 },
    { name: 'Splendor Pro', slug: 'splendor-pro', vehicleType: 'motorcycle', weightKg: 109 },
    { name: 'HF Deluxe', slug: 'hf-deluxe', vehicleType: 'motorcycle', weightKg: 104 },
    { name: 'Passion Pro', slug: 'passion-pro', vehicleType: 'motorcycle', weightKg: 110 },
    { name: 'Glamour', slug: 'glamour', vehicleType: 'motorcycle', weightKg: 125 },
    { name: 'Xtreme 160R', slug: 'xtreme-160r', vehicleType: 'motorcycle', weightKg: 138 },
    { name: 'Pleasure Plus', slug: 'pleasure-plus', vehicleType: 'scooter', weightKg: 109 },
    { name: 'Destini 125', slug: 'destini-125', vehicleType: 'scooter', weightKg: 110 },
  ],
  honda: [
    { name: 'CD 110 Dream', slug: 'cd-110-dream', vehicleType: 'motorcycle', weightKg: 102 },
    { name: 'Shine', slug: 'shine', vehicleType: 'motorcycle', weightKg: 124 },
    { name: 'SP 125', slug: 'sp-125', vehicleType: 'motorcycle', weightKg: 123 },
    { name: 'Unicorn', slug: 'unicorn', vehicleType: 'motorcycle', weightKg: 142 },
    { name: 'CB350', slug: 'cb350', vehicleType: 'motorcycle', weightKg: 181 },
    { name: 'Activa 6G', slug: 'activa-6g', vehicleType: 'scooter', weightKg: 107 },
    { name: 'Activa 125', slug: 'activa-125', vehicleType: 'scooter', weightKg: 110 },
    { name: 'Dio', slug: 'dio', vehicleType: 'scooter', weightKg: 102 },
  ],
  bajaj: [
    { name: 'Platina', slug: 'platina', vehicleType: 'motorcycle', weightKg: 112 },
    { name: 'CT100', slug: 'ct100', vehicleType: 'motorcycle', weightKg: 106 },
    { name: 'Pulsar 125', slug: 'pulsar-125', vehicleType: 'motorcycle', weightKg: 135 },
    { name: 'Pulsar 150', slug: 'pulsar-150', vehicleType: 'motorcycle', weightKg: 150 },
    { name: 'Pulsar 180', slug: 'pulsar-180', vehicleType: 'motorcycle', weightKg: 155 },
    { name: 'Pulsar 200NS', slug: 'pulsar-200ns', vehicleType: 'motorcycle', weightKg: 156 },
    { name: 'Pulsar RS200', slug: 'pulsar-rs200', vehicleType: 'motorcycle', weightKg: 166 },
    { name: 'Dominar 400', slug: 'dominar-400', vehicleType: 'motorcycle', weightKg: 187 },
  ],
  tvs: [
    { name: 'Star City+', slug: 'star-city-plus', vehicleType: 'motorcycle', weightKg: 115 },
    { name: 'Apache RTR 160', slug: 'apache-rtr-160', vehicleType: 'motorcycle', weightKg: 138 },
    { name: 'Apache RTR 200', slug: 'apache-rtr-200', vehicleType: 'motorcycle', weightKg: 147 },
    { name: 'Apache RR 310', slug: 'apache-rr-310', vehicleType: 'motorcycle', weightKg: 174 },
    { name: 'Jupiter', slug: 'jupiter', vehicleType: 'scooter', weightKg: 109 },
    { name: 'NTORQ 125', slug: 'ntorq-125', vehicleType: 'scooter', weightKg: 118 },
    { name: 'iQube Electric', slug: 'iqube-electric', vehicleType: 'scooter', weightKg: 117 },
  ],
  yamaha: [
    { name: 'FZ-S V3', slug: 'fz-s-v3', vehicleType: 'motorcycle', weightKg: 133 },
    { name: 'FZ-X', slug: 'fz-x', vehicleType: 'motorcycle', weightKg: 139 },
    { name: 'MT-15 V2', slug: 'mt-15-v2', vehicleType: 'motorcycle', weightKg: 141 },
    { name: 'R15 V4', slug: 'r15-v4', vehicleType: 'motorcycle', weightKg: 142 },
    { name: 'Fascino 125', slug: 'fascino-125', vehicleType: 'scooter', weightKg: 99 },
    { name: 'Ray ZR 125', slug: 'ray-zr-125', vehicleType: 'scooter', weightKg: 99 },
  ],
  'royal-enfield': [
    { name: 'Bullet 350', slug: 'bullet-350', vehicleType: 'motorcycle', weightKg: 191 },
    { name: 'Classic 350', slug: 'classic-350', vehicleType: 'motorcycle', weightKg: 195 },
    { name: 'Meteor 350', slug: 'meteor-350', vehicleType: 'motorcycle', weightKg: 191 },
    { name: 'Himalayan', slug: 'himalayan', vehicleType: 'motorcycle', weightKg: 199 },
    { name: 'Interceptor 650', slug: 'interceptor-650', vehicleType: 'motorcycle', weightKg: 202 },
    { name: 'Continental GT 650', slug: 'continental-gt-650', vehicleType: 'motorcycle', weightKg: 198 },
  ],
  suzuki: [
    { name: 'Gixxer 150', slug: 'gixxer-150', vehicleType: 'motorcycle', weightKg: 135 },
    { name: 'Gixxer SF 250', slug: 'gixxer-sf-250', vehicleType: 'motorcycle', weightKg: 161 },
    { name: 'Access 125', slug: 'access-125', vehicleType: 'scooter', weightKg: 101 },
    { name: 'Burgman Street', slug: 'burgman-street', vehicleType: 'scooter', weightKg: 107 },
  ],
  ktm: [
    { name: 'Duke 125', slug: 'duke-125', vehicleType: 'motorcycle', weightKg: 148 },
    { name: 'Duke 200', slug: 'duke-200', vehicleType: 'motorcycle', weightKg: 150 },
    { name: 'Duke 390', slug: 'duke-390', vehicleType: 'motorcycle', weightKg: 163 },
    { name: 'Adventure 390', slug: 'adventure-390', vehicleType: 'motorcycle', weightKg: 179 },
  ],
  other: [
    { name: 'Other Motorcycle', slug: 'other-motorcycle', vehicleType: 'motorcycle', weightKg: 125 },
    { name: 'Other Scooter', slug: 'other-scooter', vehicleType: 'scooter', weightKg: 105 },
  ],
}

async function main() {
  console.log('🌱 Seeding BikeScrap database...')

  // Seed brands
  console.log('📦 Seeding brands...')
  for (const brand of BRANDS) {
    await prisma.bikeBrand.upsert({
      where: { slug: brand.slug },
      update: {},
      create: { name: brand.name, slug: brand.slug, sortOrder: brand.sortOrder, isActive: true },
    })
  }
  console.log(`✅ ${BRANDS.length} brands seeded`)

  // Seed models
  console.log('🏍️ Seeding models...')
  let modelCount = 0
  for (const [brandSlug, models] of Object.entries(MODELS)) {
    const brand = await prisma.bikeBrand.findFirst({ where: { slug: brandSlug } })
    if (!brand) continue

    for (let i = 0; i < models.length; i++) {
      const m = models[i]
      await prisma.bikeModel.upsert({
        where: { brandId_slug: { brandId: brand.id, slug: m.slug } },
        update: {},
        create: {
          brandId: brand.id,
          name: m.name,
          slug: m.slug,
          vehicleType: m.vehicleType,
          estimatedWeight: m.weightKg,
          sortOrder: i + 1,
          isActive: true,
        },
      })
      modelCount++
    }
  }
  console.log(`✅ ${modelCount} models seeded`)

  // Seed default admin user
  console.log('👤 Creating admin user...')
  const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'BikeScrap@2024!'
  const hash = await bcrypt.hash(adminPassword, 12)

  await prisma.adminUser.upsert({
    where: { email: 'admin@bikescrap.com' },
    update: {},
    create: {
      email: 'admin@bikescrap.com',
      password: hash,
      name: 'BikeScrap Admin',
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  })
  console.log('✅ Admin user created')
  console.log('   Email: admin@bikescrap.com')
  console.log(`   Password: ${adminPassword}`)
  console.log('   ⚠️  Change the default password immediately after first login!')

  console.log('\n🎉 Seeding complete!')
}

main()
  .catch((e) => {
    console.error('Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
