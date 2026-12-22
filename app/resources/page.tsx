import Link from 'next/link'
import { MarketingNav } from '@/components/layout/marketing-nav'
import { MarketingFooter } from '@/components/marketing/footer'
import { BreadcrumbSchema } from '@/components/marketing/schema'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Turf Field Testing Answers for Texas Schools and Cities',
  description: 'Plain answers about turf field testing in Texas: cost, requirements, choosing a tester, vendor vs. independent testing, and how to read GMAX results.',
  path: '/resources',
})

const GROUPS = [
  {
    title: 'Before you hire a tester',
    items: [
      { href: '/resources/gmax-testing-cost', title: 'How much does GMAX testing cost?', text: 'Published prices from several providers, and what changes the number.' },
      { href: '/resources/choosing-a-gmax-testing-company', title: 'How to choose a GMAX testing company in Texas', text: 'National labs, turf vendors and local testers compared.' },
      { href: '/resources/independent-vs-vendor-turf-testing', title: 'Should your turf vendor test its own work?', text: 'When vendor testing is fine and when it is not.' },
      { href: '/resources/texas-gmax-testing-requirements', title: 'Does Texas require GMAX testing?', text: 'What UIL has said, and what your warranty may say.' },
    ],
  },
  {
    title: 'Understanding your field',
    items: [
      { href: '/resources/gmax-testing-ultimate-guide', title: 'GMAX testing guide for athletic directors', text: 'How the test works, what the limits mean, and how to read a report.' },
      { href: '/athlete-safety', title: 'Turf hardness, traction and injuries', text: 'What the research supports, and what it does not.' },
      { href: '/blog/artificial-turf-problems', title: 'How to spot turf problems early', text: 'Hardness, infill loss, seams and drainage.' },
      { href: '/blog/artificial-turf-maintenance-guide', title: 'Turf maintenance for athletic directors', text: 'What good maintenance looks like and what to ask your vendor.' },
      { href: '/blog/what-is-gmax-testing', title: 'What is GMAX testing?', text: 'The five-minute version.' },
    ],
  },
]

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      <MarketingNav activePath="/resources" />
      <BreadcrumbSchema crumbs={[{ name: 'Resources', path: '/resources' }]} />
      <main>
        <header className="bg-[#12324A] text-white px-6 py-14">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Turf field testing, answered</h1>
            <p className="text-lg md:text-xl text-gray-100 max-w-2xl">Straight answers for athletic directors, facilities staff and parks departments, with sources.</p>
          </div>
        </header>
        <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
          {GROUPS.map((g) => (
            <section key={g.title}>
              <h2 className="text-2xl font-bold text-[#12324A] mb-5">{g.title}</h2>
              <ul className="grid md:grid-cols-2 gap-x-10 gap-y-6">
                {g.items.map((i) => (
                  <li key={i.href} className="border-t border-gray-200 pt-4">
                    <Link href={i.href} className="text-lg font-semibold text-[#1565C0] hover:underline">{i.title}</Link>
                    <p className="text-gray-600 mt-1">{i.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <MarketingFooter />
    </div>
  )
}
