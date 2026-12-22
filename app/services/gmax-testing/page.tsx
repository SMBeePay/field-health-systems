import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/services/gmax-testing'
const description =
  'Independent GMAX testing for turf fields across Texas. ASTM F1936 method, ten points on a football field, every reading reported, plus shear and infill depth.'

export const metadata = pageMeta({ title: 'GMAX Testing for Turf Fields in Texas | Field Health Systems', description, path })

const faqs = [
  { q: 'What is a passing GMAX score?', a: 'Under ASTM F1936, every test point must read below 200 g. The Synthetic Turf Council guideline is stricter: no test point above 165. We report both, point by point.' },
  { q: 'How long does a GMAX test take?', a: 'Plan on 60 to 90 minutes per field for a full visit. The field needs to be empty and dry while we work, and it can be used as soon as we leave.' },
  { q: 'When will we get the report?', a: 'Within 24 to 48 hours of the visit. The report lists every reading, where it was taken, and how it compares with the ASTM limit and the Synthetic Turf Council guideline.' },
  { q: 'How often should a turf field be GMAX tested?', a: 'At least once a year, which is what Penn State’s sports surface researchers recommend, and more often on heavily used fields. Our agreements include two visits a year so you can see change within a season.' },
  { q: 'What happens if a field fails?', a: 'We show you exactly which points failed and what the infill depth was at those points. Low or packed infill is a common cause and can often be corrected by your maintenance vendor. After the work is done, retesting the same points shows whether it worked.' },
  { q: 'Can you test natural grass?', a: 'Our service is built for synthetic turf. ASTM F1936, the standard we follow, is written for synthetic turf playing systems.' },
]

export default function GmaxTestingPage() {
  return (
    <AnswerPage
      path={path}
      kind="service"
      serviceName="GMAX Testing"
      description={description}
      crumbs={[{ name: 'GMAX Testing', path }]}
      h1="GMAX testing for synthetic turf fields in Texas"
      answer={<p>GMAX testing measures how hard a turf field is when an athlete hits it. We test to ASTM F1936, report every reading instead of one average, and measure shear and infill depth on the same visit. We do not install, clean or repair turf.</p>}
      faqs={faqs}
      sources={[SRC.astm, SRC.astmNews, SRC.stc, SRC.psuGuide, SRC.psu]}
      related={[
        { label: 'What GMAX testing costs', href: '/resources/gmax-testing-cost' },
        { label: 'Does Texas require GMAX testing?', href: '/resources/texas-gmax-testing-requirements' },
        { label: 'Shear factor testing', href: '/services/shear-factor-testing' },
        { label: 'Infill depth testing', href: '/services/infill-depth-testing' },
        { label: 'Texas service areas', href: '/service-areas/texas' },
      ]}
    >
      <h2>What GMAX scores mean</h2>
      <p>A GMAX score is the peak deceleration, in g, when a standard weight hits the turf. Higher numbers mean a harder field.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Reading at a point</th><th>What it means</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td>165 or below</td><td>Within the Synthetic Turf Council guideline</td><td>Keep up maintenance and keep testing</td></tr>
            <tr><td>Above 165, below 200</td><td>Over the guideline, still under the ASTM limit</td><td>Check infill at that point, schedule maintenance, retest</td></tr>
            <tr><td>200 or above</td><td>Does not meet ASTM F1936</td><td>Take the area out of use until it is corrected and retested</td></tr>
          </tbody>
        </table>
      </div>
      <p>Your warranty may set a tighter number than either of these. In one Texas case, a school district’s contract capped the field at 140. <Link href="/resources/texas-gmax-testing-requirements">See what Texas districts are actually held to.</Link></p>

      <h2>How the test works</h2>
      <ol>
        <li>We mark the test points. A football field gets ten, spread across high-use and low-use areas.</li>
        <li>At each point, a 20 lb flat-faced missile is dropped from 24 inches three times, following the ASTM F355 method.</li>
        <li>The first drop settles the infill. The score for the point is the average of the second and third drops.</li>
        <li>We measure infill depth and rotational traction (shear) during the same visit.</li>
        <li>You get a written report within 24 to 48 hours, and the results go into your online record.</li>
      </ol>

      <h2>Why we report every point</h2>
      <p>A field average can hide a hard spot. A field with nine points at 130 and one at 205 averages about 138, which looks fine, but an athlete who lands on the tenth point is landing on turf that does not meet the standard. We list every point, and one failing point is never averaged away.</p>

      <h2>What every visit includes</h2>
      <ul>
        <li>GMAX readings at every test point</li>
        <li>Infill depth, compared with what your turf manufacturer specifies</li>
        <li>Shear factor (rotational traction)</li>
        <li>A visual check of seams, edges, drainage and fiber wear, with photos</li>
        <li>A written report your board, insurer or turf vendor can read</li>
      </ul>
      <p>Pricing is published: $2,500 per field per year for multi-field agreements with two visits, or $3,500 for a one-time test of one field. <Link href="/resources/gmax-testing-cost">See how that compares with other published prices.</Link></p>
    </AnswerPage>
  )
}
