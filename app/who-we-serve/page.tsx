import Link from 'next/link'
import { MarketingNav } from '@/components/layout/marketing-nav'
import { MarketingFooter } from '@/components/marketing/footer'
import { BreadcrumbSchema } from '@/components/marketing/schema'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Turf Testing for Schools, Cities and Parks in Texas',
  description: 'Independent turf field testing for Texas school districts, private schools, and city parks departments. See what each one needs from a test and what it costs.',
  path: '/who-we-serve',
})

const GROUPS = [
  { href: '/who-we-serve/school-districts', title: 'School districts', text: 'Several fields, one record, and results you can take to the board.' },
  { href: '/who-we-serve/private-schools', title: 'Private schools', text: 'A small facilities team, a large turf investment, and a warranty worth protecting.' },
  { href: '/who-we-serve/cities-and-parks', title: 'Cities and parks', text: 'Public fields with heavy league, tournament and rental use.' },
]

export default function WhoWeServePage() {
  return (
    <div className="min-h-screen bg-white">
      <MarketingNav activePath="/who-we-serve" />
      <BreadcrumbSchema crumbs={[{ name: 'Who We Serve', path: '/who-we-serve' }]} />
      <main>
        <header className="bg-[#12324A] text-white px-6 py-14">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Who we test turf fields for</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-2xl">Texas organizations that own synthetic turf fields and want an outside record of their condition.</p>
          </div>
        </header>
        <ul className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
          {GROUPS.map((g) => (
            <li key={g.href} className="border-t-4 border-[#43B02A] pt-5">
              <h2 className="text-xl font-bold mb-2"><Link href={g.href} className="text-[#12324A] hover:underline">{g.title}</Link></h2>
              <p className="text-gray-600">{g.text}</p>
            </li>
          ))}
        </ul>
      </main>
      <MarketingFooter />
    </div>
  )
}
