/**
 * The single source of truth for how a field test is graded.
 * Used by the API when a test is saved and by the dashboard when it is shown.
 *
 * GMAX   Same limits for every sport, judged on the HIGHEST reading:
 *        ASTM F1936 requires every point to be under 200; the Synthetic Turf
 *        Council guideline is under 165.
 * Shear  25–50 N·m reference range (FIFA / Synthetic Turf Council), on the average.
 * Infill Average depth against this field's own manufacturer spec. With no spec on
 *        file it is not graded, and does not affect the overall result.
 */

export const GMAX_LIMIT = 200
export const GMAX_GUIDELINE = 165
/** FHS's own "excellent" band. Not a published standard. */
export const GMAX_EXCELLENT = 120
export const SHEAR_MIN = 25
export const SHEAR_MAX = 50

export type Grade = 'PASSED' | 'MONITOR' | 'FAILED' | 'CRITICAL'

const SEVERITY: Record<Grade, number> = { PASSED: 0, MONITOR: 1, FAILED: 2, CRITICAL: 3 }

export interface GradableTest {
  gmaxAverage: number
  gmaxReadings?: unknown
  shearAverage: number
  infillDepthAverage: number
}

/** Highest GMAX reading; falls back to the average if readings weren't stored. */
export function highestGmax(test: Pick<GradableTest, 'gmaxAverage' | 'gmaxReadings'>): number {
  const readings = Array.isArray(test.gmaxReadings)
    ? test.gmaxReadings.filter((n): n is number => typeof n === 'number' && Number.isFinite(n))
    : []
  return readings.length ? Math.max(...readings) : test.gmaxAverage
}

export function gradeGmax(highest: number): Grade {
  if (highest < GMAX_GUIDELINE) return 'PASSED'
  if (highest < GMAX_LIMIT) return 'MONITOR'
  return 'CRITICAL'
}

export function gradeShear(average: number): Grade {
  // Shear can be out of range low (slipping) or high (foot locks in place).
  if (average >= SHEAR_MIN && average <= SHEAR_MAX) return 'PASSED'
  if (average >= 20 && average <= 55) return 'MONITOR'
  return 'FAILED'
}

/** null = not graded, because there is no manufacturer spec on file. */
export function gradeInfill(average: number, spec: number | null | undefined): Grade | null {
  if (!spec) return null
  return average >= spec ? 'PASSED' : 'MONITOR'
}

export function gradeTest(test: GradableTest, infillSpecDepth: number | null | undefined) {
  const highest = highestGmax(test)
  const gmax = gradeGmax(highest)
  const shear = gradeShear(test.shearAverage)
  const infill = gradeInfill(test.infillDepthAverage, infillSpecDepth)
  const overall = [gmax, shear, infill ?? 'PASSED'].reduce<Grade>(
    (worst, g) => (SEVERITY[g as Grade] > SEVERITY[worst] ? (g as Grade) : worst),
    'PASSED'
  )
  const fieldStatus: 'EXCELLENT' | 'GOOD' | 'MONITOR' | 'CRITICAL' =
    overall === 'CRITICAL' || overall === 'FAILED'
      ? 'CRITICAL'
      : overall === 'MONITOR'
        ? 'MONITOR'
        : highest < GMAX_EXCELLENT && infill === 'PASSED'
          ? 'EXCELLENT'
          : 'GOOD'
  return { gmax, shear, infill, overall, fieldStatus }
}

/** Status columns to store. The infill column can't be empty, so readers must
 *  check the field's spec (infillGradeLabel) before showing it. */
export function gradeColumns(grades: ReturnType<typeof gradeTest>) {
  return {
    gmaxStatus: grades.gmax,
    shearStatus: grades.shear,
    infillDepthStatus: grades.infill ?? 'PASSED',
    overallStatus: grades.overall,
  } as const
}

export function infillGradeLabel(average: number, spec: number | null | undefined): string {
  return gradeInfill(average, spec) ?? 'NOT GRADED'
}

export function gradeTextColor(grade: Grade | null): string {
  if (grade === 'PASSED') return 'text-green-600'
  if (grade === 'MONITOR') return 'text-amber-600'
  if (grade === null) return 'text-slate-600'
  return 'text-red-600'
}

export const mmToInches = (mm: number) => mm / 25.4

/** Parse a spec entered in millimeters. Small values are almost certainly inches. */
export function parseInfillSpec(value: unknown): { value: number | null } | { error: string } {
  if (value === null || value === undefined || value === '') return { value: null }
  const n = Number(value)
  if (!Number.isFinite(n) || n < 5 || n > 100) {
    return { error: 'Infill spec must be in millimeters, between 5 and 100 (1.5 inches is 38 mm)' }
  }
  return { value: n }
}

export const NOT_TESTED = 'not tested yet'

/** Status to show for a field, in lowercase. New fields are stored as GOOD, which
 *  means nothing until there is a test behind it. */
export function shownStatus(field: { status?: unknown; lastTestingDate?: unknown }): string {
  const status = String(field.status ?? '').toLowerCase()
  return field.lastTestingDate || status === 'out_of_service' ? status : NOT_TESTED
}
