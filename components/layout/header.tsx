'use client'

import { motion } from 'framer-motion'
import { LogOut } from 'lucide-react'
import { useSession, signOut } from 'next-auth/react'

export const ROLE_LABELS: Record<string, string> = {
  SUPER_ADMIN: 'FHS Administrator',
  ORG_ADMIN: 'Organization Admin',
}

export function Header() {
  const { data: session } = useSession()
  const displayName = session?.user.name || session?.user.email || ''
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white border-b px-6 py-3"
      style={{ borderColor: '#e2e8f0' }}
    >
      <div className="flex items-center justify-between">
        {/* Page context label (filled in by page, defaults to app name) */}
        <div>
          <h1 className="text-lg font-bold" style={{ color: '#12324A' }}>Field Health Systems</h1>
          <p className="text-xs" style={{ color: '#64748b' }}>Professional Turf Monitoring Platform</p>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* User avatar */}
          <motion.div
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ background: '#1F8A8A' }}>
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-medium leading-tight" style={{ color: '#12324A' }}>{displayName}</p>
              <p className="text-xs leading-tight" style={{ color: '#64748b' }}>{session ? ROLE_LABELS[session.user.role] ?? 'Team Member' : ''}</p>
            </div>
          </motion.div>

          <motion.button
            type="button"
            onClick={() => signOut({ callbackUrl: '/' })}
            aria-label="Sign out"
            title="Sign out"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg transition-colors hover:bg-slate-100"
            style={{ color: '#64748b' }}
          >
            <LogOut className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}
