import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/resources/texas-gmax-testing-requirements'
const description =
  'We found no Texas law or UIL rule that requires GMAX testing of school turf fields. What UIL has said, what your warranty may require, and what to keep on file.'

export const metadata = pageMeta({ title: 'Does Texas Require GMAX Testing? UIL, ASTM and Warranty Rules', description, path, type: 'article' })

const faqs = [
  { q: 'Does the UIL require GMAX testing?', a: 'We found no UIL rule that requires it. In 2010 UIL’s policy director told the Dallas Morning News that UIL had not researched G-max testing and had no stance on it. In 2017 UIL told CBS Texas that turf maintenance is left up to the discretion of schools. Confirm current rules with UIL.' },
  { q: 'Is ASTM F1936 a law?', a: 'No. It is a voluntary industry standard. It can become binding when a contract, warranty or bid specification names it, which is common in turf projects.' },
  { q: 'What GMAX limit applies to a Texas school field?', a: 'Three numbers matter: the ASTM F1936 limit of below 200 at every point, the Synthetic Turf Council guideline of 165, and whatever your own contract or warranty says, which can be lower.' },
  { q: 'Does our turf warranty require GMAX testing?', a: 'Read it. Many warranties promise that GMAX will stay under a set number for the life of the warranty. A test before the warranty ends is how you find out whether that promise is being kept while you can still use it.' },
]

export default function TexasRequirementsPage() {
  return (
    <AnswerPage
      path={path}
      kind="article"
      description={description}
      crumbs={[{ name: 'Resources', path: '/resources' }, { name: 'Texas GMAX requirements', path }]}
      h1="Does Texas require GMAX testing for school turf fields?"
      answer={<p>Not that we could find. We looked for a Texas statute or UIL rule requiring GMAX testing and found neither. What can bind a district is its own turf contract and warranty, which often set a GMAX limit.</p>}
      faqs={faqs}
      sources={[SRC.dmn, SRC.cbs, SRC.pgisd, SRC.astm, SRC.astmNews, SRC.stc]}
      related={[
        { label: 'What GMAX testing costs', href: '/resources/gmax-testing-cost' },
        { label: 'Independent vs. vendor testing', href: '/resources/independent-vs-vendor-turf-testing' },
        { label: 'For school districts', href: '/who-we-serve/school-districts' },
        { label: 'GMAX testing in Dallas-Fort Worth', href: '/service-areas/dallas-fort-worth' },
      ]}
    >
      <h2>What UIL has said</h2>
      <p>Some turf company websites say UIL rules require fields to meet ASTM F1936. They do not cite a rule number, and UIL’s own public statements point the other way.</p>
      <ul>
        <li>In 2010, UIL policy director Mark Cousins told the <a href={SRC.dmn.url}>Dallas Morning News</a> that UIL had not researched G-max testing and had no stance on the issue.</li>
        <li>In 2017, a UIL spokesperson told <a href={SRC.cbs.url}>CBS Texas</a> that turf maintenance “is left up to the discretion of schools.” CBS reported there was no requirement for schools to run these tests.</li>
      </ul>
      <p>Rules can change. If you need certainty for a policy or a bid, ask UIL directly and keep the answer in writing.</p>

      <h2>What can actually bind your district</h2>
      <h3>Your contract and warranty</h3>
      <p>Pleasant Grove ISD in Texarkana had a contract that required its field to stay between 100 and 140 GMAX for the life of the warranty. In its lawsuit over the field, the district filed a report with an average of 166.5 and individual readings from 143.6 to 188.4. Every one of those readings is under the ASTM limit of 200, and every one was over the contract limit.</p>
      <p>The contractor attacked the report itself, arguing it did not show that proper testing was done or that the device was calibrated. In 2022 the <a href={SRC.pgisd.url}>Texas Supreme Court</a> upheld the dismissal of the district’s claims against the general contractor. A jury had separately awarded the district $175,000 against the turf manufacturer.</p>
      <p>Two practical lessons: know the number in your contract, and keep test records that show the method, the device and its calibration. This is general information, not legal advice.</p>
      <h3>Bid specifications</h3>
      <p>If you are replacing a field, you can write the requirement yourself. Name ASTM F1936, set a maximum at every point, and say who tests, when, and who pays.</p>

      <h2>The numbers to know</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Source</th><th>Limit</th><th>Is it binding?</th></tr></thead>
          <tbody>
            <tr><td>ASTM F1936</td><td>Below 200 at every point</td><td>Only if a contract, warranty or policy names it</td></tr>
            <tr><td>Synthetic Turf Council</td><td>165 at every point</td><td>Guideline</td></tr>
            <tr><td>Your contract or warranty</td><td>Varies. 140 in the Pleasant Grove case</td><td>Yes, under its own terms</td></tr>
          </tbody>
        </table>
      </div>

      <h2>What to keep on file</h2>
      <ul>
        <li>The turf contract, the warranty and the GMAX and infill numbers in each</li>
        <li>Every test report, with the date, method, device, calibration certificate and all readings</li>
        <li>Maintenance logs, including infill added and where</li>
        <li>What was done after any high reading, and the retest</li>
      </ul>
      <p><Link href="/services/gmax-testing">See how we test and what our reports include.</Link></p>
    </AnswerPage>
  )
}
