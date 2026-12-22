import { getServerSession } from 'next-auth'
import { Prisma, UserRole, UserStatus } from '@prisma/client'
import { authOptions } from '@/lib/auth'
import { createSetupLink, unusablePassword } from '@/lib/setup-link'

/** The signed-in FHS administrator, or null for everyone else. */
export async function getAdmin() {
  const session = await getServerSession(authOptions)
  return session?.user.role === UserRole.SUPER_ADMIN ? session.user : null
}

export function parseContact(body: Record<string, unknown>) {
  const name = String(body.contactName ?? '').trim()
  const email = String(body.contactEmail ?? '').trim().toLowerCase()
  const title = String(body.contactTitle ?? '').trim() || null
  if (!name) return { error: 'Contact name is required' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid contact email' }
  return { contact: { name, email, title } }
}

export const contactSelect = {
  id: true,
  name: true,
  email: true,
  title: true,
  status: true,
} satisfies Prisma.UserSelect

/** Add a client contact who can't sign in until they choose a password. */
export async function addContact(
  tx: Prisma.TransactionClient,
  organizationId: string,
  contact: { name: string; email: string; title: string | null }
) {
  const user = await tx.user.create({
    data: {
      ...contact,
      organizationId,
      password: await unusablePassword(),
      role: UserRole.ORG_ADMIN,
      status: UserStatus.PENDING,
    },
    select: contactSelect,
  })
  return { user, setupPath: await createSetupLink(tx, user) }
}

/** True when a unique value, such as an email, is already taken. */
export const isDuplicate = (error: unknown) =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002'
