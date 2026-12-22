import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/resources/independent-vs-vendor-turf-testing'
const description =
  'Your turf vendor may offer GMAX testing when it cleans your fields. When that is fine, when you need an independent test, and seven questions to ask either way.'

export const metadata = pageMeta({ title: 'Independent vs. Vendor Turf Testing: Which Do You Need?', description, path, type: 'article' })

const faqs = [
  { q: 'Can our turf maintenance company do our GMAX testing?', a: 'Yes, if it follows ASTM F1936 with a calibrated device and gives you every reading. The concern is that the same company is measuring the result of its own work and may sell the repair. An outside test is a check on that.' },
  { q: 'Is an independent test more accurate?', a: 'Not automatically. The method and device decide accuracy. Independence decides whether anyone has a reason to question the result.' },
  { q: 'How often should we get an independent test if our vendor already tests?', a: 'A good minimum is before the warranty ends, after a high or disputed reading, before a replacement decision, and after a major repair. For a year-over-year record, use the same outside tester and the same points each time.' },
  { q: 'Does Field Health Systems do repairs?', a: 'No. Field Health Systems tests and reports. It does not install, clean or repair turf.' },
]

export default function IndependentVsVendorPage() {
  return (
    <AnswerPage
      path={path}
      kind="article"
      description={description}
      crumbs={[{ name: 'Resources', path: '/resources' }, { name: 'Independent vs. vendor testing', path }]}
      h1="Should your turf vendor test its own work?"
      answer={<p>Vendor testing is useful for routine checks if you get every reading in writing. Use an independent tester when money or safety rides on the answer: warranty claims, failed points, repair sign-off and replacement decisions.</p>}
      faqs={faqs}
      sources={[SRC.dmn, SRC.stc, SRC.pgisd]}
      related={[
        { label: 'How to choose a testing company', href: '/resources/choosing-a-gmax-testing-company' },
        { label: 'What GMAX testing costs', href: '/resources/gmax-testing-cost' },
        { label: 'Does Texas require GMAX testing?', href: '/resources/texas-gmax-testing-requirements' },
      ]}
    >
      <h2>Side by side</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th></th><th>Your turf vendor</th><th>Independent tester</th></tr></thead>
          <tbody>
            <tr><td>Convenience</td><td>Often tested during a scheduled cleaning</td><td>A separate visit</td></tr>
            <tr><td>Cost</td><td>May be bundled with maintenance</td><td>A separate line item</td></tr>
            <tr><td>Stake in the result</td><td>Maintained or installed the field, and may sell the fix</td><td>None in the repair work</td></tr>
            <tr><td>Timing</td><td>Often right after grooming, when turf may be at its best</td><td>You choose, including mid-season</td></tr>
            <tr><td>Best for</td><td>Routine checks</td><td>Warranty, disputes, board decisions, long-term history</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Why it matters: a Dallas example</h2>
      <p>In 2010, a Dallas private school had its turf tested by an outside company, and three of six areas read above 200. The company that installed the turf disputed the results and said its own test was “not even close to that number.” The <a href={SRC.dmn.url}>Dallas Morning News</a> reported both sides.</p>
      <p>The school was left with two sets of numbers and an argument. A regular outside record, taken at the same points each year, makes that kind of dispute much easier to settle.</p>

      <h2>Seven questions to ask any tester</h2>
      <ol>
        <li>Do you follow ASTM F1936, and which device do you use?</li>
        <li>Can we see the current calibration certificate?</li>
        <li>How many points do you test, and where?</li>
        <li>Will we get every reading, or only an average?</li>
        <li>Do you measure infill depth at the same points?</li>
        <li>Will you test the same points next time so we can compare?</li>
        <li>Do you sell the maintenance or repairs you might recommend?</li>
      </ol>
      <p>Ask us the same questions. <Link href="/services/gmax-testing">Here is how we test.</Link></p>

      <h2>If you want to keep vendor testing</h2>
      <p>Keep it, and add an outside test once a year at a different time from the cleaning. If the two agree, you have confidence in your vendor. If they do not, you know early.</p>
    </AnswerPage>
  )
}
