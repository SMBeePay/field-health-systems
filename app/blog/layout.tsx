import type { ReactNode } from 'react'
import { MarketingFooter } from '@/components/marketing/footer'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Turf Field Safety and Testing Blog | Field Health Systems',
  description: 'Articles for athletic directors and facilities staff on GMAX testing, turf problems and turf maintenance, written by Andrew Neal of Field Health Systems.',
  path: '/blog',
})

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <MarketingFooter />
    </>
  )
}
