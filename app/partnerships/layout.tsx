import type { ReactNode } from 'react'
import { MarketingFooter } from '@/components/marketing/footer'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Turf Safety Partnerships for School Insurers and Risk Pools',
  description: 'How insurers and risk pools that cover Texas schools can work with an independent turf field tester to document field condition across their members.',
  path: '/partnerships',
})

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <MarketingFooter />
    </>
  )
}
