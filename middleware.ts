import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

const LOGIN_PAGE = '/app/auth/login'

/** Signed-in pages shared by every organization. Their APIs only return the
 *  user's own organization's data. */
const SHARED_SECTIONS = new Set(['dashboard', 'fields', 'testing', 'reports', 'analytics', 'settings'])

export default withAuth(
  function middleware(request) {
    const token = request.nextauth.token
    const section = request.nextUrl.pathname.split('/')[2] ?? ''

    // Login, forgot password, reset password, unauthorized
    if (section === 'auth') return NextResponse.next()

    if (token?.role === 'SUPER_ADMIN') return NextResponse.next()
    // Only FHS enters test results: /app/fields/[id]/test/...
    const isTestEntry = section === 'fields' && request.nextUrl.pathname.split('/')[4] === 'test'
    if (SHARED_SECTIONS.has(section) && !isTestEntry) return NextResponse.next()

    // Anything else is /app/admin (super admins only) or /app/[orgSlug]
    if (section !== 'admin' && token?.organizationSlug === section) return NextResponse.next()

    return NextResponse.redirect(new URL('/app/auth/unauthorized', request.url))
  },
  {
    pages: { signIn: LOGIN_PAGE, error: LOGIN_PAGE },
    callbacks: {
      authorized: ({ token, req }) =>
        req.nextUrl.pathname.startsWith('/app/auth/') || !!token,
    },
  }
)

export const config = {
  matcher: ['/app/:path*'],
}
