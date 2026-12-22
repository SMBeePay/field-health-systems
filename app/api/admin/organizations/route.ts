import { NextRequest, NextResponse } from 'next/server'
import { OrganizationType } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { AuditLogger } from '@/lib/audit'
import { addContact, contactSelect, getAdmin, isDuplicate, parseContact } from '@/lib/client-accounts'

// Words already used as page addresses under /app
const RESERVED_SLUGS = new Set([
  'admin', 'auth', 'login', 'forgot-password', 'dashboard', 'fields', 'testing',
  'reports', 'analytics', 'analytics-test', 'settings', 'maintenance', 'team',
])

async function uniqueSlug(name: string) {
  const base =
    name
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'client'
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`
    if (RESERVED_SLUGS.has(slug)) continue
    if (!(await prisma.organization.findUnique({ where: { slug }, select: { id: true } }))) return slug
  }
}

// GET /api/admin/organizations — every client with its contacts
export async function GET() {
  if (!(await getAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  try {
    const organizations = await prisma.organization.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        slug: true,
        type: true,
        city: true,
        users: { select: contactSelect, orderBy: { createdAt: 'asc' } },
        _count: { select: { fields: true } },
      },
    })
    return NextResponse.json({ organizations })
  } catch (error) {
    console.error('[GET /api/admin/organizations]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/admin/organizations — set up a client and its first contact
export async function POST(req: NextRequest) {
  const admin = await getAdmin()
  if (!admin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  try {
    const body = await req.json()
    const name = String(body.name ?? '').trim()
    if (!name) return NextResponse.json({ error: 'Organization name is required' }, { status: 400 })
    const type = body.type as OrganizationType
    if (!Object.values(OrganizationType).includes(type)) {
      return NextResponse.json({ error: 'Choose an organization type' }, { status: 400 })
    }
    const parsed = parseContact(body)
    if ('error' in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 })

    const existing = await prisma.organization.findFirst({
      where: { name: { equals: name, mode: 'insensitive' } },
      select: { id: true },
    })
    if (existing) {
      return NextResponse.json({ error: 'A client with that name already exists' }, { status: 409 })
    }

    const slug = await uniqueSlug(name)
    const { organization, user, setupPath } = await prisma.$transaction(async (tx) => {
      const organization = await tx.organization.create({
        data: { name, slug, type, city: String(body.city ?? '').trim() || null },
        select: { id: true, name: true, slug: true },
      })
      return { organization, ...(await addContact(tx, organization.id, parsed.contact)) }
    })

    await AuditLogger.logDataModification(admin.id, 'CREATE', 'Organization', organization.id)
    await AuditLogger.logDataModification(admin.id, 'CREATE', 'User', user.id)
    return NextResponse.json({ organization, user, setupPath }, { status: 201 })
  } catch (error) {
    if (isDuplicate(error)) {
      return NextResponse.json({ error: 'That email already has an account' }, { status: 409 })
    }
    console.error('[POST /api/admin/organizations]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
