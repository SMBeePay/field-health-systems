import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/resources/choosing-a-gmax-testing-company'
const description =
  'Which GMAX testing company fits a Texas school or city: accredited national labs, turf vendors that test, or a local independent tester. An honest comparison.'

export const metadata = pageMeta({ title: 'GMAX Testing Companies in Texas: How to Choose One', description, path, type: 'article' })

const faqs = [
  { q: 'Who does GMAX testing in Texas?', a: 'Three kinds of companies: national testing labs that travel, turf installers and maintenance companies that also test, and local independent testers. Field Health Systems is an independent tester based in Dallas-Fort Worth that serves schools and cities across Texas.' },
  { q: 'Does a GMAX tester need to be certified?', a: 'ASTM publishes test methods. It does not certify testing companies. Some labs hold ISO/IEC 17025 accreditation, which is a separate, audited credential. Ask any tester which method they follow and for the calibration certificate for the device used on your field.' },
  { q: 'When do we need an accredited lab?', a: 'When a contract, a bid specification or a governing body such as FIFA requires it. Check the wording before you hire anyone, including us.' },
  { q: 'What should a GMAX report include?', a: 'The date, the method, the device and its calibration, a map or list of test points, all readings at each point, infill depth, field conditions, and a plain statement of how each point compares with the limit.' },
]

export default function ChoosingPage() {
  return (
    <AnswerPage
      path={path}
      kind="article"
      description={description}
      crumbs={[{ name: 'Resources', path: '/resources' }, { name: 'Choosing a testing company', path }]}
      h1="How to choose a GMAX testing company in Texas"
      answer={<p>Start with why you need the test. If a contract demands an accredited lab, hire one. If you want a routine check, your turf vendor may do. If you want an outside record of your fields over time, hire an independent tester who will come back to the same points every year.</p>}
      faqs={faqs}
      sources={[SRC.firefly, SRC.thomas, SRC.tsd, SRC.stc, SRC.astm]}
      related={[
        { label: 'Independent vs. vendor testing', href: '/resources/independent-vs-vendor-turf-testing' },
        { label: 'What GMAX testing costs', href: '/resources/gmax-testing-cost' },
        { label: 'About Field Health Systems', href: '/about' },
      ]}
    >
      <p>We are one of the options on this page, so read it with that in mind. Details about other companies come from their own websites, checked in December 2026. Confirm Texas coverage and price with each one.</p>
      <h2>The three kinds of testers</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Type</th><th>Good fit</th><th>Watch for</th></tr></thead>
          <tbody>
            <tr><td>National testing labs</td><td>New-field certification, product testing, jobs that require accreditation</td><td>Travel cost and scheduling, a new technician each visit</td></tr>
            <tr><td>Turf installers and maintenance companies</td><td>Routine checks bundled with cleaning</td><td>They are testing a field they installed or maintain</td></tr>
            <tr><td>Local independent testers</td><td>Repeat testing, comparisons over time, a second opinion on a vendor’s numbers</td><td>Ask about method, calibration and insurance</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Independent testing companies to compare</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Company</th><th>Based in</th><th>What it says it does</th></tr></thead>
          <tbody>
            <tr><td><a href={SRC.firefly.url}>Firefly Sports Testing</a></td><td>Hooksett, New Hampshire</td><td>Lab and field testing with ISO/IEC 17025:2017 accreditation. Pricing by online request.</td></tr>
            <tr><td><a href={SRC.tsd.url}>Turf &amp; Soil Diagnostics</a></td><td>National lab</td><td>Synthetic turf and soil laboratory testing, plus field evaluation.</td></tr>
            <tr><td><a href={SRC.thomas.url}>Thomas Testing Inc.</a></td><td>Brewster, New York</td><td>Independent GMAX testing of turf, tracks and playgrounds, and playground inspections.</td></tr>
            <tr><td><Link href="/services/gmax-testing">Field Health Systems</Link></td><td>Dallas-Fort Worth, Texas</td><td>GMAX, shear and infill depth on every visit, twice a year, with an online history for each field. Published pricing.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>When we are not the right choice</h2>
      <ul>
        <li>You need an ISO/IEC 17025 accredited laboratory or a FIFA or World Rugby field certificate.</li>
        <li>You want lab testing of turf or infill before you buy it.</li>
        <li>You want one low-cost GMAX number and nothing else. <Link href="/resources/gmax-testing-cost">See the price comparison.</Link></li>
        <li>You want the tester to also do the repair. We only test and report.</li>
      </ul>

      <h2>When we are</h2>
      <ul>
        <li>You have two or more turf fields in Texas and no year-over-year record of how they are changing.</li>
        <li>Your turf vendor tests its own work and you want an outside check.</li>
        <li>You need to show a board, a parent or an insurer dated results from someone who did not install or maintain the field.</li>
        <li>You are planning replacement budgets and want data on which field should go first.</li>
      </ul>
    </AnswerPage>
  )
}
