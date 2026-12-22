import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/who-we-serve/cities-and-parks'
const description =
  'Independent turf field testing for Texas cities and parks departments: GMAX, shear and infill depth for public fields with heavy league and tournament use.'

export const metadata = pageMeta({ title: 'Turf Field Testing for Texas Cities and Parks Departments', description, path })

const faqs = [
  { q: 'Do you test baseball, softball and soccer turf?', a: 'Yes. The same GMAX limits apply to every synthetic turf field: below 200 at every point under ASTM F1936, and 165 under the Synthetic Turf Council guideline. Test points are placed to suit the sport.' },
  { q: 'Can you work around leagues and tournaments?', a: 'Yes. A field takes 60 to 90 minutes, so several fields at one complex can be tested on a weekday morning.' },
  { q: 'Can we publish the results?', a: 'Yes, the reports are yours. The District of Columbia, for example, posts GMAX reports for its public turf fields online.' },
  { q: 'Can you quote for a multi-year agreement?', a: 'Yes. Longer agreements and more fields both lower the price, and a multi-year quote makes budgeting simpler.' },
]

export default function CitiesPage() {
  return (
    <AnswerPage
      path={path}
      kind="service"
      serviceName="Turf Field Testing for Cities and Parks"
      description={description}
      activePath="/who-we-serve"
      crumbs={[{ name: 'Who We Serve', path: '/who-we-serve' }, { name: 'Cities and parks', path }]}
      h1="Turf field testing for cities and parks departments"
      answer={<p>City turf gets practices, leagues, tournaments and rentals, often seven days a week. We test each field twice a year so you know which ones need infill, which can wait, and what to put in the capital plan.</p>}
      faqs={faqs}
      sources={[{ label: 'DC Department of General Services: public GMAX reports', url: 'https://dgs.dc.gov/page/gmax-reports-2024' }, SRC.astm, SRC.stc]}
      related={[
        { label: 'What GMAX testing costs', href: '/resources/gmax-testing-cost' },
        { label: 'How to choose a testing company', href: '/resources/choosing-a-gmax-testing-company' },
        { label: 'Collin County', href: '/service-areas/collin-county' },
        { label: 'Texas service areas', href: '/service-areas/texas' },
      ]}
    >
      <h2>What a parks department needs from testing</h2>
      <ul>
        <li><strong>Proof of routine care.</strong> A dated outside report for every public field.</li>
        <li><strong>A maintenance list.</strong> Which fields need infill, and at which points, before you pay a vendor to treat all of them.</li>
        <li><strong>A replacement order.</strong> Data across the whole inventory for the capital improvement plan.</li>
        <li><strong>Acceptance testing.</strong> A check that a new field meets the bid specification before final payment.</li>
      </ul>

      <h2>Writing testing into a bid</h2>
      <p>If you are building or replacing fields, set the terms before you sign. Name ASTM F1936, set a maximum reading at every point, require a test at acceptance and in the last year of the warranty, and state that the tester is hired by the city.</p>

      <h2>A model worth copying</h2>
      <p>The District of Columbia tests its public turf fields and <a href="https://dgs.dc.gov/page/gmax-reports-2024">posts the GMAX reports</a> for anyone to read. Residents can see the numbers without asking, and the city has a record for every field.</p>
      <p><Link href="/schedule-assessment">Send us your list of turf fields</Link> and we will quote the whole inventory.</p>
    </AnswerPage>
  )
}
