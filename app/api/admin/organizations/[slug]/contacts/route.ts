import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { AuditLogger } from '@/lib/audit'
import { addContact, getAdmin, isDuplicate, parseContact } from '@/lib/client-accounts'

// POST /api/admin/organizations/[slug]/contacts — add another person to a client
export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const admin = await getAdmin()
  if (!admin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  try {
    const { slug } = await params
    const parsed = parseContact(await req.json())
    if ('error' in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 })

    const organization = await prisma.organization.findUnique({
      where: { slug },
      select: { id: true, name: true, slug: true },
    })
    if (!organization) return NextResponse.json({ error: 'Organization not found' }, { status: 404 })

    const { user, setupPath } = await prisma.$transaction((tx) =>
      addContact(tx, organization.id, parsed.contact)
    )
    await AuditLogger.logDataModification(admin.id, 'CREATE', 'User', user.id)
    return NextResponse.json({ organization, user, setupPath }, { status: 201 })
  } catch (error) {
    if (isDuplicate(error)) {
      return NextResponse.json({ error: 'That email already has an account' }, { status: 409 })
    }
    console.error('[POST /api/admin/organizations/[slug]/contacts]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
