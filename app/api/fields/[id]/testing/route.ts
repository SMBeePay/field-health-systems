import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { UserRole } from '@prisma/client'
import { gradeColumns, gradeTest } from '@/lib/grading'

function average(readings: number[]): number {
  if (!readings.length) return 0
  return readings.reduce((sum, v) => sum + v, 0) / readings.length
}

// ─── Route handlers ───────────────────────────────────────────────────────────

// GET /api/fields/[id]/testing — list all testing records, newest first
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id: fieldId } = await params
    const organizationId = session.user.organizationId

    // Verify field exists and belongs to the user's org
    const field = await prisma.field.findUnique({
      where: { id: fieldId },
      select: { organizationId: true },
    })

    if (!field) {
      return NextResponse.json({ error: 'Field not found' }, { status: 404 })
    }

    if (session.user.role !== UserRole.SUPER_ADMIN && field.organizationId !== organizationId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const testingRecords = await prisma.testingData.findMany({
      where: { fieldId },
      orderBy: { testingDate: 'desc' },
    })

    return NextResponse.json({ testingData: testingRecords })
  } catch (error) {
    console.error('[GET /api/fields/[id]/testing]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/fields/[id]/testing — submit a new test
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { role, organizationId } = session.user
    const { id: fieldId } = await params

    // Verify field exists and belongs to the user's org
    const field = await prisma.field.findUnique({
      where: { id: fieldId },
      select: { organizationId: true, infillSpecDepth: true },
    })

    if (!field) {
      return NextResponse.json({ error: 'Field not found' }, { status: 404 })
    }

    if (role !== UserRole.SUPER_ADMIN && field.organizationId !== organizationId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await req.json()
    const {
      testingDate,
      testingTechnician,
      weatherConditions,
      temperature,
      gmaxReadings,
      shearReadings,
      infillDepthReadings,
      notes,
      testingLocations,
    } = body

    // ── Validation ───────────────────────────────────────────────
    if (!testingDate) {
      return NextResponse.json({ error: 'testingDate is required (ISO string)' }, { status: 400 })
    }
    const testDate = new Date(testingDate)
    if (Number.isNaN(testDate.getTime())) {
      return NextResponse.json({ error: 'testingDate is not a valid date' }, { status: 400 })
    }
    if (!testingTechnician || typeof testingTechnician !== 'string') {
      return NextResponse.json({ error: 'testingTechnician is required' }, { status: 400 })
    }
    if (!Array.isArray(gmaxReadings) || gmaxReadings.length === 0) {
      return NextResponse.json({ error: 'gmaxReadings must be a non-empty array of numbers' }, { status: 400 })
    }
    if (!Array.isArray(shearReadings) || shearReadings.length === 0) {
      return NextResponse.json({ error: 'shearReadings must be a non-empty array of numbers' }, { status: 400 })
    }
    if (!Array.isArray(infillDepthReadings) || infillDepthReadings.length === 0) {
      return NextResponse.json({ error: 'infillDepthReadings must be a non-empty array of numbers' }, { status: 400 })
    }

    const allReadings = [...gmaxReadings, ...shearReadings, ...infillDepthReadings]
    if (!allReadings.every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0)) {
      return NextResponse.json({ error: 'Every reading must be a number of 0 or more' }, { status: 400 })
    }

    // ── Server-side calculations ─────────────────────────────────
    const gmaxAvg = average(gmaxReadings as number[])
    const shearAvg = average(shearReadings as number[])
    const infillAvg = average(infillDepthReadings as number[])

    const grades = gradeTest(
      { gmaxReadings, gmaxAverage: gmaxAvg, shearAverage: shearAvg, infillDepthAverage: infillAvg },
      field.infillSpecDepth
    )

    // An older test entered late (such as a prior vendor's report) must not
    // replace the field's current status.
    const newerTest = await prisma.testingData.findFirst({
      where: { fieldId, testingDate: { gt: testDate } },
      select: { id: true },
    })

    // Resolve userId for conductedBy
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    })

    // ── Persist test record and update field in a transaction ────
    const [testingData] = await prisma.$transaction([
      prisma.testingData.create({
        data: {
          fieldId,
          testingDate: testDate,
          testingTechnician,
          weatherConditions: weatherConditions ?? undefined,
          temperature: temperature !== undefined ? Number(temperature) : undefined,
          gmaxReadings,
          gmaxAverage: gmaxAvg,
          shearReadings,
          shearAverage: shearAvg,
          infillDepthReadings,
          infillDepthAverage: infillAvg,
          ...gradeColumns(grades),
          notes: notes ?? undefined,
          testingLocations: testingLocations ?? undefined,
          conductedBy: dbUser?.id ?? undefined,
        },
      }),
      prisma.field.update({
        where: { id: fieldId },
        data: {
          ...(newerTest ? {} : { lastTestingDate: testDate, status: grades.fieldStatus }),
          updatedBy: dbUser?.id ?? undefined,
        },
      }),
    ])

    return NextResponse.json({ testingData }, { status: 201 })
  } catch (error) {
    console.error('[POST /api/fields/[id]/testing]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
