import jwt from 'jsonwebtoken'
import { NextRequest } from 'next/server'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-dev-secret-change-in-production'

export interface AdminTokenPayload {
  userId: string
  email: string
  role: string
}

export async function verifyAdminToken(request: NextRequest): Promise<AdminTokenPayload | null> {
  try {
    const token = request.cookies.get('admin_token')?.value
    if (!token) return null

    const payload = jwt.verify(token, JWT_SECRET) as AdminTokenPayload
    return payload
  } catch {
    return null
  }
}

export function isAdmin(payload: AdminTokenPayload | null): boolean {
  return payload !== null && ['ADMIN', 'SUPER_ADMIN'].includes(payload.role)
}
