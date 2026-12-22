import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/who-we-serve/school-districts'
const description =
  'Independent turf field testing for Texas ISDs. GMAX, shear and infill depth on every field twice a year, with one record for the athletic director and facilities.'

export const metadata = pageMeta({ title: 'Turf Field Testing for Texas School Districts (ISDs)', description, path })

const faqs = [
  { q: 'Who in the district usually handles GMAX testing?', a: 'It is often facilities or maintenance and not athletics. We work with either, and both can have access to the results.' },
  { q: 'Our turf vendor already tests when it cleans the fields. Why pay for another test?', a: 'You may not need to every time. An outside test gives you a check on the vendor’s numbers and a record that does not change if you switch vendors.' },
  { q: 'When is the best time to test?', a: 'Two useful windows are late spring, so repairs can be done over the summer, and early in the school year or mid-season, when fields are under load.' },
  { q: 'Can you test several campuses in one trip?', a: 'Yes. Testing fields together keeps the cost per field down, and multi-field pricing starts at $2,500 per field per year before discounts.' },
]

export default function SchoolDistrictsPage() {
  return (
    <AnswerPage
      path={path}
      kind="service"
      serviceName="Turf Field Testing for School Districts"
      description={description}
      activePath="/who-we-serve"
      crumbs={[{ name: 'Who We Serve', path: '/who-we-serve' }, { name: 'School districts', path }]}
      h1="Turf field testing for Texas school districts"
      answer={<p>We test every turf field in your district twice a year and keep the results in one place, so athletics, facilities and the board are looking at the same numbers.</p>}
      faqs={faqs}
      sources={[SRC.cbs, SRC.dmn, SRC.pgisd]}
      related={[
        { label: 'Does Texas require GMAX testing?', href: '/resources/texas-gmax-testing-requirements' },
        { label: 'What GMAX testing costs', href: '/resources/gmax-testing-cost' },
        { label: 'Independent vs. vendor testing', href: '/resources/independent-vs-vendor-turf-testing' },
        { label: 'Texas service areas', href: '/service-areas/texas' },
      ]}
    >
      <h2>Most districts do not have a testing record</h2>
      <p>In 2017, <a href={SRC.cbs.url}>CBS Texas</a> checked 63 North Texas high school fields. Seventeen had been tested in the previous two years. Seven years earlier, the <a href={SRC.dmn.url}>Dallas Morning News</a> found that 3 of 34 area districts tested every year.</p>
      <p>No rule we know of requires testing. The question usually comes up another way: a parent asks, a warranty is about to end, or the board wants to know why a field needs replacing.</p>

      <h2>What you can answer with two visits a year</h2>
      <ul>
        <li><strong>Is this field within the limits today?</strong> Every point against 165 and 200.</li>
        <li><strong>Is it getting worse?</strong> The same points compared from visit to visit.</li>
        <li><strong>Did the maintenance work?</strong> Infill depth and GMAX before and after.</li>
        <li><strong>Which field should be replaced first?</strong> Side-by-side data across campuses.</li>
        <li><strong>Is the warranty being met?</strong> Readings against the number in your contract, while the warranty is still active.</li>
      </ul>

      <h2>How it works for a district</h2>
      <ol>
        <li>You send a list of turf fields, with install year and turf vendor if you have them.</li>
        <li>We quote one price for all of them.</li>
        <li>We schedule around practices, games and band.</li>
        <li>Reports arrive within 24 to 48 hours of each visit, and your staff can see results online.</li>
      </ol>
      <p>Do not leave out middle school and practice fields. They often get daily use without the attention the stadium gets. <Link href="/schedule-assessment">Send your field list for a quote.</Link></p>
    </AnswerPage>
  )
}
