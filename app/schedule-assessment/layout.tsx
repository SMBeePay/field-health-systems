import type { ReactNode } from 'react'
import { MarketingFooter } from '@/components/marketing/footer'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Get a Turf Field Testing Quote | Field Health Systems',
  description: 'Tell us how many turf fields you have and where they are. We reply within one business day with a price for GMAX, shear and infill depth testing.',
  path: '/schedule-assessment',
})

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <MarketingFooter />
    </>
  )
}
