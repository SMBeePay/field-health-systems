import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { FieldStatus, FieldType, UserRole } from '@prisma/client'
import { gradeColumns, gradeTest, parseInfillSpec } from '@/lib/grading'

// GET /api/fields/[id] — get single field with full testing history and maintenance recommendations
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const organizationId = session.user.organizationId

    const field = await prisma.field.findUnique({
      where: { id },
      include: {
        testingData: {
          orderBy: { testingDate: 'desc' },
        },
        maintenanceRecommendations: {
          orderBy: { createdAt: 'desc' },
        },
        complianceReports: {
          orderBy: { issuedDate: 'desc' },
        },
        organization: {
          select: { id: true, name: true, slug: true },
        },
      },
    })

    if (!field) {
      return NextResponse.json({ error: 'Field not found' }, { status: 404 })
    }

    // Enforce org isolation — SUPER_ADMIN can see any field
    if (session.user.role !== UserRole.SUPER_ADMIN && field.organizationId !== organizationId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    return NextResponse.json({ field })
  } catch (error) {
    console.error('[GET /api/fields/[id]]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PATCH /api/fields/[id] — update field details
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { role, organizationId } = session.user
    if (role !== UserRole.ORG_ADMIN && role !== UserRole.SUPER_ADMIN) {
      return NextResponse.json({ error: 'Forbidden: insufficient permissions' }, { status: 403 })
    }

    const { id } = await params

    const existing = await prisma.field.findUnique({
      where: { id },
      select: { organizationId: true, status: true },
    })

    if (!existing) {
      return NextResponse.json({ error: 'Field not found' }, { status: 404 })
    }

    // Non-super-admins may only update fields within their own org
    if (role !== UserRole.SUPER_ADMIN && existing.organizationId !== organizationId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await req.json()

    // These change a field's test result, so only FHS can set them
    const resultFields = ['status', 'lastTestingDate', 'infillSpecDepth']
    if (role !== UserRole.SUPER_ADMIN && resultFields.some((key) => key in body)) {
      return NextResponse.json(
        { error: 'Only Field Health Systems can change test results or the infill spec' },
        { status: 403 }
      )
    }

    // Whitelist updatable fields to prevent accidental overwrite of org/id
    const allowedFields = [
      'name',
      'type',
      'status',
      'installDate',
      'manufacturer',
      'surface',
      'infillType',
      'infillSpecDepth',
      'totalArea',
      'replacementCost',
      'lastTestingDate',
      'latitude',
      'longitude',
      'satelliteImageUrl',
      'length',
      'width',
      'orientation',
    ]

    const updateData: Record<string, unknown> = {}
    for (const key of allowedFields) {
      if (key in body) {
        if (key === 'type' && !Object.values(FieldType).includes(body[key] as FieldType)) {
          return NextResponse.json({ error: `Invalid field type: ${body[key]}` }, { status: 400 })
        }
        if (key === 'status' && !Object.values(FieldStatus).includes(body[key] as FieldStatus)) {
          return NextResponse.json({ error: `Invalid field status: ${body[key]}` }, { status: 400 })
        }
        if ((key === 'installDate' || key === 'lastTestingDate') && body[key]) {
          const d = new Date(body[key])
          if (Number.isNaN(d.getTime())) {
            return NextResponse.json({ error: `Invalid date for ${key}` }, { status: 400 })
          }
          updateData[key] = d
        } else if (key === 'infillSpecDepth') {
          const parsed = parseInfillSpec(body[key])
          if ('error' in parsed) {
            return NextResponse.json({ error: parsed.error }, { status: 400 })
          }
          updateData[key] = parsed.value
        } else if (key === 'replacementCost') {
          const v = body[key]
          if (v === null || v === '') {
            updateData[key] = null
          } else {
            const n = Number(v)
            if (!Number.isFinite(n) || n < 0) {
              return NextResponse.json({ error: 'Replacement cost must be a positive number' }, { status: 400 })
            }
            updateData[key] = n
          }
        } else {
          updateData[key] = body[key]
        }
      }
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json({ error: 'No valid fields provided for update' }, { status: 400 })
    }

    // Resolve userId for updatedBy
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    })
    if (dbUser) {
      updateData['updatedBy'] = dbUser.id
    }

    // Infill is graded against the spec, so a new spec regrades the field's tests
    const regrades = []
    if ('infillSpecDepth' in updateData) {
      const spec = updateData.infillSpecDepth as number | null
      const tests = await prisma.testingData.findMany({
        where: { fieldId: id },
        orderBy: { testingDate: 'desc' },
      })
      for (const test of tests) {
        regrades.push(
          prisma.testingData.update({
            where: { id: test.id },
            data: gradeColumns(gradeTest(test, spec)),
          })
        )
      }
      if (tests.length > 0 && !('status' in updateData) && existing.status !== FieldStatus.OUT_OF_SERVICE) {
        updateData.status = gradeTest(tests[0], spec).fieldStatus
      }
    }

    const [updated] = await prisma.$transaction([
      prisma.field.update({ where: { id }, data: updateData }),
      ...regrades,
    ])

    return NextResponse.json({ field: updated })
  } catch (error) {
    console.error('[PATCH /api/fields/[id]]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE /api/fields/[id] — hard delete (SUPER_ADMIN only)
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (session.user.role !== UserRole.SUPER_ADMIN) {
      return NextResponse.json({ error: 'Forbidden: SUPER_ADMIN role required' }, { status: 403 })
    }

    const { id } = await params

    const existing = await prisma.field.findUnique({
      where: { id },
      select: { id: true },
    })

    if (!existing) {
      return NextResponse.json({ error: 'Field not found' }, { status: 404 })
    }

    await prisma.field.delete({ where: { id } })

    return NextResponse.json({ success: true, message: 'Field deleted' })
  } catch (error) {
    console.error('[DELETE /api/fields/[id]]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
