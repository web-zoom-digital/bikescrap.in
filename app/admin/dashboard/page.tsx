import type { Metadata } from 'next'
import AdminDashboardClient from './AdminDashboardClient'

export const metadata: Metadata = {
  title: 'Admin Dashboard | BikeScrap',
  robots: 'noindex, nofollow',
}

export default function AdminDashboardPage() {
  return <AdminDashboardClient />
}
