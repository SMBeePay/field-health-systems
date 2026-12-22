import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/who-we-serve/private-schools'
const description =
  'Independent turf testing for Texas private schools. GMAX, shear and infill records kept by someone other than your turf vendor, to protect the warranty.'

export const metadata = pageMeta({ title: 'Turf Field Testing for Private Schools in Texas', description, path })

const faqs = [
  { q: 'We only have one or two turf fields. Is this worth it?', a: 'With two or more fields, the yearly agreement is $2,500 per field. For a single field, a one-time test is $3,500, and it makes the most sense before a warranty ends, before replacement, or when someone has raised a concern.' },
  { q: 'We just installed a new field. Do we need testing yet?', a: 'This is the best time to start. A baseline confirms that you received what the contract promised and gives every later test something to compare with.' },
  { q: 'Can the results go to our board or donors?', a: 'Yes. Reports are written in plain language, show every reading and are dated, so they can be shared as they are.' },
  { q: 'Will you talk to our turf company?', a: 'If you ask us to. We can walk your vendor through where the readings were taken so they know what to work on. The report always goes to you first.' },
]

export default function PrivateSchoolsPage() {
  return (
    <AnswerPage
      path={path}
      kind="service"
      serviceName="Turf Field Testing for Private Schools"
      description={description}
      activePath="/who-we-serve"
      crumbs={[{ name: 'Who We Serve', path: '/who-we-serve' }, { name: 'Private schools', path }]}
      h1="Turf field testing for private schools"
      answer={<p>Your school raised the money for its turf. We keep the outside record that shows how it is holding up, so you can protect the warranty, plan replacement early and answer parents with facts.</p>}
      faqs={faqs}
      sources={[SRC.dmn, SRC.texastuff]}
      related={[
        { label: 'What GMAX testing costs', href: '/resources/gmax-testing-cost' },
        { label: 'Independent vs. vendor testing', href: '/resources/independent-vs-vendor-turf-testing' },
        { label: 'GMAX testing in Dallas-Fort Worth', href: '/service-areas/dallas-fort-worth' },
      ]}
    >
      <h2>The gap most private schools have</h2>
      <p>A school may have a turf company that cleans the fields and a file of invoices, but nothing that shows whether the fields are harder or thinner than they were three years ago. Without that history, it is difficult to judge a repair quote, a warranty claim or a replacement date.</p>
      <p>It has mattered before. In 2010, outside testing at a Dallas private school found three of six areas above the 200 limit on a five-year-old field that its installer had been cleaning each year. The athletic director told the <a href={SRC.dmn.url}>Dallas Morning News</a> the school would test every year from then on.</p>

      <h2>What testing gives you</h2>
      <ul>
        <li>A baseline for each field, by location</li>
        <li>Hardness, traction and infill depth twice a year</li>
        <li>Early warning while the vendor or the warranty can still fix a problem</li>
        <li>Evidence for the replacement fund: which field, and when</li>
        <li>An answer when a parent asks if the field is safe</li>
      </ul>

      <h2>What it costs next to the field</h2>
      <p>One Texas contractor’s <a href={SRC.texastuff.url}>2026 guide</a> puts a new high school turf field at $750,000 to $1.2 million. Testing two fields for a year is $5,000 at list price, and longer agreements are discounted. <Link href="/schedule-assessment">Ask for a quote for your campus.</Link></p>
    </AnswerPage>
  )
}
