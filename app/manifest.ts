import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BikeScrap',
    short_name: 'BikeScrap',
    description:
      'Estimate scrap value and arrange doorstep pickup and responsible recycling for old, damaged, or non-running motorcycles and scooters in India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f0f13',
    theme_color: '#16a34a',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
    ],
  }
}
