import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import { Prisma } from '@prisma/client'

export const SETUP_LINK_DAYS = 7

/** A password nobody knows, for accounts whose owner hasn't chosen one yet. */
export const unusablePassword = () => bcrypt.hash(crypto.randomBytes(32).toString('hex'), 12)

/** Create a one-time link for someone to choose their password, cancelling any
 *  earlier links. Returns a path; the page showing it adds the site address. */
export async function createSetupLink(
  tx: Prisma.TransactionClient,
  user: { id: string; email: string }
): Promise<string> {
  await tx.passwordResetToken.updateMany({
    where: { userId: user.id, used: false },
    data: { used: true },
  })
  const token = crypto.randomBytes(32).toString('hex')
  await tx.passwordResetToken.create({
    data: {
      email: user.email,
      userId: user.id,
      token,
      expires: new Date(Date.now() + SETUP_LINK_DAYS * 24 * 60 * 60 * 1000),
    },
  })
  return `/app/auth/reset-password?token=${token}`
}
