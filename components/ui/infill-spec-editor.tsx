'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { mmToInches } from '@/lib/grading'

interface InfillSpecEditorProps {
  fieldId: string
  spec: number | null
  /** Called after a successful save, once the server has regraded the tests. */
  onSaved: () => void | Promise<void>
}

export function InfillSpecEditor({ fieldId, spec, onSaved }: InfillSpecEditorProps) {
  const { data: session } = useSession()
  const canEdit = session?.user.role === 'ORG_ADMIN' || session?.user.role === 'SUPER_ADMIN'
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      const res = await fetch(`/api/fields/${fieldId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ infillSpecDepth: draft.trim() === '' ? null : draft.trim() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`)
      await onSaved()
      setEditing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <span className="text-sm text-gray-500">Infill Depth Spec:</span>
      {!editing ? (
        <p className="font-medium">
          {spec ? `${spec} mm (${mmToInches(spec).toFixed(2)} in)` : 'Not on file'}
          {canEdit && (
            <button
              type="button"
              onClick={() => {
                setDraft(spec ? String(spec) : '')
                setError(null)
                setEditing(true)
              }}
              className="ml-2 text-sm font-medium text-teal-700 hover:underline"
            >
              {spec ? 'Edit' : 'Add spec'}
            </button>
          )}
        </p>
      ) : (
        <form onSubmit={save} className="mt-1 space-y-2">
          <div className="flex items-center gap-2">
            <input
              aria-label="Infill depth spec in millimeters"
              type="text"
              inputMode="decimal"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="e.g. 38"
              className="border border-slate-200 rounded-lg px-3 py-1.5 w-24 text-sm"
            />
            <span className="text-sm text-slate-500">mm</span>
            <button
              type="submit"
              disabled={saving}
              className="text-white rounded-lg px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
              style={{ background: '#4CAF50' }}
            >
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="text-sm text-slate-600 hover:underline"
            >
              Cancel
            </button>
          </div>
          <p className="text-xs text-slate-500">
            From the manufacturer or installer. Saving regrades every test on this field.
          </p>
          {error && <p className="text-xs text-red-600">{error}</p>}
        </form>
      )}
    </div>
  )
}
