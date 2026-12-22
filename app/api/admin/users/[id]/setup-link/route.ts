import { NextRequest, NextResponse } from 'next/server'
import { UserRole, UserStatus } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { AuditLogger } from '@/lib/audit'
import { contactSelect, getAdmin } from '@/lib/client-accounts'
import { createSetupLink } from '@/lib/setup-link'

// POST /api/admin/users/[id]/setup-link — a fresh link for a client contact to
// choose their password. Earlier links stop working.
export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdmin()
  if (!admin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  try {
    const { id } = await params
    const found = await prisma.user.findUnique({
      where: { id },
      select: { ...contactSelect, role: true, organization: { select: { name: true, slug: true } } },
    })
    if (!found || !found.organization || found.role === UserRole.SUPER_ADMIN) {
      return NextResponse.json({ error: 'Client contact not found' }, { status: 404 })
    }
    if (found.status !== UserStatus.ACTIVE && found.status !== UserStatus.PENDING) {
      return NextResponse.json({ error: 'This account is turned off' }, { status: 409 })
    }
    const { organization, role: _role, ...user } = found
    const setupPath = await prisma.$transaction((tx) => createSetupLink(tx, user))
    await AuditLogger.logUserAction(admin.id, 'PASSWORD_RESET', 'User', user.id)
    return NextResponse.json({ organization, user, setupPath }, { status: 201 })
  } catch (error) {
    console.error('[POST /api/admin/users/[id]/setup-link]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
