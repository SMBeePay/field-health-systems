import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/resources/gmax-testing-cost'
const description =
  'What GMAX testing costs per field, with published prices from several providers, what drives the price, and how to budget for one field or a whole district.'

export const metadata = pageMeta({ title: 'How Much Does GMAX Testing Cost? 2026 Prices Per Field', description, path, type: 'article' })

const faqs = [
  { q: 'How much does GMAX testing cost per field?', a: 'Published prices for a GMAX-only test run from about $625 to $2,000 per field. Field Health Systems charges $2,500 per field per year for multi-field agreements, which covers two visits ($1,250 each) with GMAX, shear and infill depth, or $3,500 for a one-time test of a single field.' },
  { q: 'Why is a one-time test more expensive than an agreement?', a: 'One visit carries all of the travel, setup and reporting for a single snapshot. An agreement spreads that across several fields and two visits a year, and it builds the history that shows whether a field is changing.' },
  { q: 'Are discounts available?', a: 'Yes. Discounts depend on the number of fields and the length of the agreement.' },
  { q: 'Is GMAX testing included in our turf maintenance contract?', a: 'Sometimes. Check whether the contract names ASTM F1936, how many points are tested, whether you receive every reading in writing, and who does the testing. If your vendor both services and tests the field, consider an outside test as a check.' },
  { q: 'Should we buy our own GMAX tester?', a: 'Some districts do. Along with the purchase price, budget for periodic calibration, staff training and record keeping. A result your own staff produced may also carry less weight in a dispute than one from an outside tester.' },
]

export default function GmaxCostPage() {
  return (
    <AnswerPage
      path={path}
      kind="article"
      description={description}
      activePath={path}
      crumbs={[{ name: 'Resources', path: '/resources' }, { name: 'GMAX testing cost', path }]}
      h1="How much does GMAX testing cost?"
      answer={<p>A GMAX-only test usually costs about $625 to $2,000 per field, based on published prices. A visit that also measures shear and infill depth costs more. Ours is $2,500 per field per year for two visits on a multi-field agreement, or $3,500 for one field tested once.</p>}
      faqs={faqs}
      sources={[SRC.coop, SRC.safeplay, SRC.texastuff, SRC.dmn]}
      related={[
        { label: 'What a GMAX test involves', href: '/services/gmax-testing' },
        { label: 'How to choose a testing company', href: '/resources/choosing-a-gmax-testing-company' },
        { label: 'For school districts', href: '/who-we-serve/school-districts' },
        { label: 'For private schools', href: '/who-we-serve/private-schools' },
      ]}
    >
      <h2>Published GMAX testing prices</h2>
      <p>Few testing companies publish prices. These are the ones we could find and link to, checked in December 2026.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Source</th><th>Price</th><th>What it covers</th></tr></thead>
          <tbody>
            <tr><td><a href={SRC.coop.url}>Minnesota school cooperative</a></td><td>$625 per field</td><td>GMAX, group rate for members, scheduled in one round</td></tr>
            <tr><td><a href={SRC.safeplay.url}>SafePlay Pro, Utah</a></td><td>About $1,000 per field</td><td>GMAX at ten points, with infill depths</td></tr>
            <tr><td><a href={SRC.texastuff.url}>Texas Tuff, turf contractor guide</a></td><td>$800 to $2,000 per test</td><td>Annual third-party GMAX test, contractor’s estimate</td></tr>
            <tr><td>Field Health Systems, multi-field agreement</td><td>$2,500 per field per year ($1,250 per visit)</td><td>Two visits a year: GMAX, shear, infill depth, visual inspection, reports and online history</td></tr>
            <tr><td>Field Health Systems, one-time test</td><td>$3,500 for one field</td><td>One visit with the same measurements and report</td></tr>
          </tbody>
        </table>
      </div>

      <h2>When a cheaper GMAX-only test is enough</h2>
      <p>If all you need is one hardness number to close out a warranty question, a basic GMAX-only test costs less than our one-time price, and it may be all you need.</p>
      <p>Our agreements fit a different job: knowing whether each field is getting harder, losing infill or changing traction from one season to the next, with an outside record you can show a board, an insurer or a turf vendor.</p>

      <h2>What changes the price</h2>
      <ul>
        <li><strong>What is measured.</strong> GMAX tells you a field is hard. Infill depth helps explain why.</li>
        <li><strong>Number of fields.</strong> Travel and setup are shared when several fields are tested together.</li>
        <li><strong>Visits per year.</strong> One reading is a snapshot. Two or more show direction.</li>
        <li><strong>Distance.</strong> Testing companies based out of state may add travel.</li>
        <li><strong>Accreditation.</strong> Work that requires an ISO/IEC 17025 accredited lab or a sport-governing-body certificate is a different and usually larger job.</li>
      </ul>

      <h2>What to budget</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Turf fields</th><th>Yearly cost at $2,500 per field</th></tr></thead>
          <tbody>
            <tr><td>2</td><td>$5,000</td></tr>
            <tr><td>4</td><td>$10,000</td></tr>
            <tr><td>8</td><td>$20,000</td></tr>
          </tbody>
        </table>
      </div>
      <p>Those are list prices before any discount for the number of fields or a longer agreement. For scale, the <a href={SRC.texastuff.url}>same contractor guide</a> puts a new Texas high school turf field at $750,000 to $1.2 million.</p>
      <p>Prices for GMAX testing have not moved much in years: in 2010 the <a href={SRC.dmn.url}>Dallas Morning News</a> reported an average of $750 to $1,000. <Link href="/schedule-assessment">Send us your field count</Link> and we will give you a firm number.</p>
    </AnswerPage>
  )
}
