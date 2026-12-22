'use client'

import { useSession, signOut } from 'next-auth/react'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { LogOut } from 'lucide-react'
import { FieldStatusCard } from '@/components/ui/field-status-card'
import { NOT_TESTED, shownStatus } from '@/lib/grading'
import { StatusOverview } from '@/components/ui/status-overview'

interface OrganizationData {
  id: string
  name: string
  slug: string
  fields: Array<{
    id: string
    name: string
    type: string
    status: string
    lastTestingDate: string | null
  }>
}

export default function OrganizationDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const params = useParams()
  const orgSlug = params.orgSlug as string
  const [orgData, setOrgData] = useState<OrganizationData | null>(null)
  const [loading, setLoading] = useState(true)

  const signedIn = status === 'authenticated'
  useEffect(() => {
    if (!signedIn || !orgSlug) return
    fetch(`/api/organizations/${orgSlug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(setOrgData)
      .catch((error) => console.error('Failed to fetch organization data:', error))
      .finally(() => setLoading(false))
  }, [signedIn, orgSlug])

  if (status === 'loading' || (signedIn && loading)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (!session) return null // Middleware redirects to login

  if (!orgData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600">Organization Not Found</h1>
          <p className="text-gray-600 mt-2">The requested organization does not exist or you don&apos;t have access.</p>
        </div>
      </div>
    )
  }

  const isSuperAdmin = session.user.role === 'SUPER_ADMIN'
  const canAddFields = isSuperAdmin || session.user.role === 'ORG_ADMIN'
  const addFieldHref = `/app/fields/new?org=${orgData.slug}`
  const count = (s: string) => orgData.fields.filter((f) => shownStatus(f) === s).length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-center gap-3 py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{orgData.name}</h1>
              <p className="text-sm text-gray-600">Field Management Dashboard</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">{session.user.name || session.user.email}</span>
              <Link
                href={isSuperAdmin ? '/app/admin' : '/app/dashboard'}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                {isSuperAdmin ? 'Admin Panel' : 'Dashboard'}
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="flex items-center text-sm text-red-600 hover:text-red-700"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <StatusOverview
            stats={{
              excellent: count('excellent'),
              good: count('good'),
              monitor: count('monitor'),
              critical: count('critical'),
              notTested: count(NOT_TESTED),
              total: orgData.fields.length,
            }}
          />
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Fields</h2>
          {canAddFields && (
            <Link
              href={addFieldHref}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Add New Field
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orgData.fields.map((field) => (
            <FieldStatusCard
              key={field.id}
              field={field as unknown as Parameters<typeof FieldStatusCard>[0]['field']}
              onClick={() => router.push(`/app/fields/${field.id}`)}
            />
          ))}
          {orgData.fields.length === 0 && (
            <p className="col-span-full text-center py-12 text-gray-500">No fields added yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}
