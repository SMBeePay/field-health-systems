'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { Check, Copy, Plus } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Sidebar } from '@/components/layout/sidebar'

interface Contact {
  id: string
  name: string | null
  email: string
  title: string | null
  status: 'ACTIVE' | 'PENDING' | 'INACTIVE' | 'SUSPENDED'
}

interface Client {
  id: string
  name: string
  slug: string
  type: string
  city: string | null
  users: Contact[]
  _count: { fields: number }
}

interface SetupResult {
  organization: { name: string; slug: string }
  user: Contact
  setupPath: string
}

const TYPES: Record<string, string> = {
  K12_SCHOOL: 'School or school district',
  COLLEGE_UNIVERSITY: 'College or university',
  MUNICIPAL: 'City or parks department',
  PRIVATE_FACILITY: 'Private facility',
}

const CONTACT_STATUS: Record<Contact['status'], { label: string; className: string }> = {
  ACTIVE: { label: 'Can sign in', className: 'bg-green-50 text-green-700' },
  PENDING: { label: 'Waiting for password', className: 'bg-amber-50 text-amber-700' },
  INACTIVE: { label: 'Turned off', className: 'bg-gray-100 text-gray-700' },
  SUSPENDED: { label: 'Turned off', className: 'bg-gray-100 text-gray-700' },
}

const inputClass =
  'mt-1 block w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-normal bg-white focus:outline-none focus:border-teal-600'
const labelClass = 'block text-sm font-medium text-slate-700'
const primaryClass = 'text-white rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-60'
const green = { background: '#2E7D32' }

async function post(url: string, body?: unknown): Promise<SetupResult> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? `Something went wrong (${res.status})`)
  return data
}

function ContactFields() {
  return (
    <>
      <label className={labelClass}>
        Contact name
        <input name="contactName" required className={inputClass} />
      </label>
      <label className={labelClass}>
        Contact email
        <input name="contactEmail" type="email" required className={inputClass} />
      </label>
      <label className={labelClass}>
        Contact title (optional)
        <input name="contactTitle" placeholder="e.g. Director of Operations" className={inputClass} />
      </label>
    </>
  )
}

/** Posts its named inputs and hands back the setup link. */
function SetupForm({
  url,
  submitLabel,
  onDone,
  onCancel,
  children,
}: {
  url: string
  submitLabel: string
  onDone: (result: SetupResult) => void
  onCancel: () => void
  children: React.ReactNode
}) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(e.currentTarget))
    setSaving(true)
    setError(null)
    try {
      onDone(await post(url, values))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{children}</div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <div className="flex items-center gap-3">
        <button type="submit" disabled={saving} className={primaryClass} style={green}>
          {saving ? 'Saving…' : submitLabel}
        </button>
        <button type="button" onClick={onCancel} className="text-sm text-slate-600 hover:underline">
          Cancel
        </button>
      </div>
    </form>
  )
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }}
      className="inline-flex items-center gap-2 border border-slate-300 bg-white rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
    >
      {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
      {copied ? 'Copied' : label}
    </button>
  )
}

function SetupLinkPanel({ result, onClose }: { result: SetupResult; onClose: () => void }) {
  const { organization, user, setupPath } = result
  const origin = window.location.origin
  const link = origin + setupPath
  const firstName = (user.name ?? '').split(' ')[0]
  const isNew = user.status === 'PENDING'
  const message = `Hi ${firstName},

${
  isNew
    ? `Your Field Health Systems account for ${organization.name} is ready. Use this link to choose your password:`
    : 'Use this link to choose a new password for your Field Health Systems account:'
}

${link}

The link works once and expires in 7 days. After that, sign in with ${user.email} at ${origin}/app/auth/login`

  return (
    <section aria-label="Setup link" className="bg-green-50 border border-green-200 rounded-xl p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          {isNew ? `${user.name} is ready to set up` : `New password link for ${user.name}`}
        </h2>
        <p className="text-sm text-slate-700 mt-1">
          Nothing has been emailed. Paste this message into an email to {user.email}. Copy it now, because the link
          isn&apos;t shown again. You can always make a new one below.
        </p>
      </div>
      <textarea
        readOnly
        aria-label="Message to send"
        value={message}
        rows={9}
        className="w-full border border-slate-300 rounded-lg p-3 text-sm bg-white"
      />
      <div className="flex flex-wrap items-center gap-3">
        <CopyButton text={message} label="Copy message" />
        <CopyButton text={link} label="Copy link only" />
        <Link href={`/app/${organization.slug}`} className="text-sm font-medium text-teal-700 hover:underline">
          Add their fields
        </Link>
        <button type="button" onClick={onClose} className="text-sm text-slate-600 hover:underline">
          Done
        </button>
      </div>
    </section>
  )
}

export default function AdminOrganizationsPage() {
  const [clients, setClients] = useState<Client[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  const [addingContactTo, setAddingContactTo] = useState<string | null>(null)
  const [result, setResult] = useState<SetupResult | null>(null)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/organizations')
      if (!res.ok) throw new Error()
      setClients((await res.json()).organizations)
      setError(null)
    } catch {
      setError('Unable to load clients. Refresh the page to try again.')
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  function finish(next: SetupResult) {
    setResult(next)
    setAdding(false)
    setAddingContactTo(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    load()
  }

  async function newLink(contact: Contact) {
    if (
      contact.status === 'ACTIVE' &&
      !window.confirm(`Make a new password link for ${contact.name ?? contact.email}? Their current password works until they use it.`)
    ) {
      return
    }
    try {
      finish(await post(`/api/admin/users/${contact.id}/setup-link`))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  return (
    <div className="min-h-screen" style={{ background: '#F7FAFC' }}>
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 min-w-0 p-6">
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold" style={{ color: '#12324A' }}>Clients</h1>
                <p className="text-sm text-slate-600 mt-1">Set up schools and cities, and give their contacts access.</p>
              </div>
              {!adding && (
                <button
                  type="button"
                  onClick={() => { setAdding(true); setResult(null) }}
                  className={primaryClass + ' inline-flex items-center gap-2'}
                  style={green}
                >
                  <Plus className="w-4 h-4" />
                  Add client
                </button>
              )}
            </div>

            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            {result && <SetupLinkPanel key={result.setupPath} result={result} onClose={() => setResult(null)} />}

            {adding && (
              <section className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">New client</h2>
                <SetupForm
                  url="/api/admin/organizations"
                  submitLabel="Create client"
                  onDone={finish}
                  onCancel={() => setAdding(false)}
                >
                  <label className={labelClass}>
                    Organization name
                    <input name="name" required className={inputClass} />
                  </label>
                  <label className={labelClass}>
                    Type
                    <select name="type" required defaultValue="K12_SCHOOL" className={inputClass}>
                      {Object.entries(TYPES).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </label>
                  <label className={labelClass}>
                    City (optional)
                    <input name="city" className={inputClass} />
                  </label>
                  <ContactFields />
                </SetupForm>
              </section>
            )}

            {!clients && !error && <p className="text-sm text-slate-500">Loading clients…</p>}
            {clients?.length === 0 && <p className="text-sm text-slate-500">No clients yet.</p>}

            {clients?.map((client) => (
              <section key={client.id} aria-label={client.name} className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">{client.name}</h2>
                    <p className="text-sm text-slate-500">
                      {[TYPES[client.type] ?? 'Demo', client.city, `${client._count.fields} ${client._count.fields === 1 ? 'field' : 'fields'}`]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                  <Link href={`/app/${client.slug}`} className="text-sm font-medium text-teal-700 hover:underline">
                    Open fields
                  </Link>
                </div>

                <ul className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                  {client.users.map((contact) => (
                    <li key={contact.id} className="py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800">
                          {contact.name}
                          {contact.title && <span className="font-normal text-slate-500">, {contact.title}</span>}
                        </p>
                        <p className="text-sm text-slate-500 break-all">{contact.email}</p>
                      </div>
                      <span className={`text-xs font-medium rounded-full px-2 py-1 ${CONTACT_STATUS[contact.status].className}`}>
                        {CONTACT_STATUS[contact.status].label}
                      </span>
                      {(contact.status === 'ACTIVE' || contact.status === 'PENDING') && (
                        <button
                          type="button"
                          onClick={() => newLink(contact)}
                          className="text-sm font-medium text-teal-700 hover:underline"
                        >
                          {contact.status === 'PENDING' ? 'New setup link' : 'New password link'}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>

                {addingContactTo === client.id ? (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <SetupForm
                      url={`/api/admin/organizations/${client.slug}/contacts`}
                      submitLabel="Add contact"
                      onDone={finish}
                      onCancel={() => setAddingContactTo(null)}
                    >
                      <ContactFields />
                    </SetupForm>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => { setAddingContactTo(client.id); setResult(null) }}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:underline"
                  >
                    <Plus className="w-4 h-4" />
                    Add contact
                  </button>
                )}
              </section>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
