import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/resources/gmax-testing-ultimate-guide'
const description =
  'A plain guide to GMAX testing for athletic directors: how the test works, what 165 and 200 mean, how often to test, how to read a report, and what to do next.'

export const metadata = pageMeta({ title: 'GMAX Testing Guide for Athletic Directors | ASTM F1936', description, path, type: 'article' })

const faqs = [
  { q: 'What does GMAX stand for?', a: 'It is the maximum g recorded when a test weight hits the surface, where 1 g is the pull of gravity. A reading of 140 means the weight slowed at 140 times gravity.' },
  { q: 'Is GMAX the same as a Clegg hammer test?', a: 'No. A Clegg hammer uses a lighter weight and different limits, so the numbers cannot be compared. ASTM F1936 uses the 20 lb missile from ASTM F355.' },
  { q: 'Does temperature or rain affect GMAX?', a: 'Yes. Frozen or soaked infill can change readings, so tests are done on a dry field and the conditions are written down. Testing at a similar time each year makes results easier to compare.' },
  { q: 'Can you tell if a field is too hard by walking on it?', a: 'Not reliably. Penn State researcher Andrew McNitt told the Dallas Morning News that fields that feel soft under foot can test on the hard side.' },
  { q: 'Do new fields need testing?', a: 'Yes. A test soon after installation confirms the field meets the contract and gives you a starting point for every later comparison.' },
]

export default function GmaxGuidePage() {
  return (
    <AnswerPage
      path={path}
      kind="article"
      description={description}
      published="2025-01-20"
      activePath="/resources"
      crumbs={[{ name: 'Resources', path: '/resources' }, { name: 'GMAX guide', path }]}
      h1="GMAX testing: a guide for athletic directors"
      answer={<p>GMAX is a measure of how hard a turf field is. Every point should read below 200 to meet ASTM F1936, and the Synthetic Turf Council guideline is 165. Test at least once a year, look at every point instead of the average, and check infill depth wherever a reading is high.</p>}
      faqs={faqs}
      sources={[SRC.astm, SRC.astmNews, SRC.stc, SRC.psu, SRC.psuGuide, SRC.meyers, SRC.dmn]}
      related={[
        { label: 'GMAX testing service', href: '/services/gmax-testing' },
        { label: 'What GMAX testing costs', href: '/resources/gmax-testing-cost' },
        { label: 'Does Texas require GMAX testing?', href: '/resources/texas-gmax-testing-requirements' },
        { label: 'Independent vs. vendor testing', href: '/resources/independent-vs-vendor-turf-testing' },
      ]}
    >
      <h2>How the test works</h2>
      <p>A 20 lb flat-faced missile with a sensor inside is dropped from 24 inches, three times at the same spot. The first drop settles the infill. The average of the second and third drops is the score for that point.</p>
      <p>On a football field we test ten points, including the places that take the most wear. <Link href="/services/gmax-testing">See our full process.</Link></p>

      <h2>What the limits mean</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Number</th><th>Where it comes from</th></tr></thead>
          <tbody>
            <tr><td>Below 200</td><td>ASTM F1936, the maximum for turf systems tested in the field</td></tr>
            <tr><td>165</td><td>Synthetic Turf Council guideline for every test point</td></tr>
            <tr><td>Your contract’s number</td><td>Your warranty or bid documents, which may be lower than both</td></tr>
          </tbody>
        </table>
      </div>
      <p>The same limits apply whatever sport is played on the field.</p>

      <h2>Why fields get harder</h2>
      <ul>
        <li>Infill packs down with use, so there is less give.</li>
        <li>Infill moves out of busy areas or leaves the field on shoes and equipment.</li>
        <li>Fibers wear and lie flat.</li>
        <li>Shock pads, where a field has one, age.</li>
      </ul>
      <p>Infill matters for more than hardness. A study of 52 high schools in four states over five seasons found that game-related football injuries went up as infill weight went down. The authors recommended at least 6 pounds of infill per square foot. <a href={SRC.meyers.url}>Read the summary.</a></p>

      <h2>How often to test</h2>
      <ul>
        <li><strong>New field:</strong> soon after installation, to confirm the contract and set a baseline.</li>
        <li><strong>Every field:</strong> at least once a year.</li>
        <li><strong>Heavily used fields:</strong> twice a year.</li>
        <li><strong>Any field:</strong> after a repair, after a high reading, and before the warranty ends.</li>
      </ul>

      <h2>How to read a report</h2>
      <ol>
        <li>Find the highest single point, not the average.</li>
        <li>Check that point’s infill depth against the manufacturer’s specification.</li>
        <li>Compare the same point with last year.</li>
        <li>Look for patterns: goal mouths, hash marks and logos often differ from the rest of the field.</li>
        <li>Confirm the report names the method, the device and its calibration date.</li>
      </ol>

      <h2>What to do about a high reading</h2>
      <p>At 200 or above, take that area out of use until it is corrected and retested. Between 165 and 200, ask your maintenance vendor to loosen and restore infill at the affected points, then retest them. If the reading does not improve, the problem may be the pad or the base, and it is time to look at the warranty and the replacement plan.</p>
    </AnswerPage>
  )
}
