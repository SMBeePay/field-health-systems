import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from './prisma'
import { UserRole, UserStatus } from '@prisma/client'
import { AuditLogger } from './audit'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // New accounts store lowercase emails; people may type capitals
        const email = credentials.email.trim()
        const include = { organization: true }
        const user =
          (await prisma.user.findUnique({ where: { email }, include })) ??
          (await prisma.user.findUnique({ where: { email: email.toLowerCase() }, include }))

        if (!user) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!isPasswordValid) {
          return null
        }

        if (user.status !== UserStatus.ACTIVE) {
          throw new Error('Account is not active')
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          organizationId: user.organizationId,
          organizationSlug: user.organization?.slug,
          image: user.image
        }
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.organizationId = user.organizationId
        token.organizationSlug = user.organizationSlug
        
        // Log successful login
        await AuditLogger.logLogin(user.id)
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as UserRole
        session.user.organizationId = token.organizationId as string
        session.user.organizationSlug = token.organizationSlug as string
      }
      return session
    }
  },
  pages: {
    signIn: '/app/auth/login',
    error: '/app/auth/login'
  },
  secret: process.env.NEXTAUTH_SECRET
}