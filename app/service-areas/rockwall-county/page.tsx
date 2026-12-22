import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/service-areas/rockwall-county'
const description =
  'Independent GMAX, shear and infill testing for turf fields in Rockwall, Heath, Royse City, Forney, Caddo Mills and Greenville. Local, with published prices.'

export const metadata = pageMeta({ title: 'GMAX Turf Testing in Rockwall, Royse City and East DFW', description, path })

const faqs = [
  { q: 'Which East DFW communities do you serve?', a: 'Rockwall, Heath, Fate, Royse City, Forney, Terrell, Caddo Mills, Greenville and the towns between them.' },
  { q: 'We are a small district with one or two turf fields. Can we still get an agreement?', a: 'Yes. Two fields at the multi-field price is $5,000 a year for two visits to each field. Nearby fields can often be tested on the same day.' },
  { q: 'Do you test city and private fields here too?', a: 'Yes. We test school, city, private school and club turf fields.' },
]

export default function RockwallCountyPage() {
  return (
    <AnswerPage
      path={path}
      kind="service"
      serviceName="Turf Field Testing"
      area="Rockwall County, Texas"
      description={description}
      activePath="/service-areas/texas"
      crumbs={[{ name: 'Service Areas', path: '/service-areas/texas' }, { name: 'Rockwall County and East DFW', path }]}
      h1="GMAX and turf field testing in Rockwall County and East DFW"
      answer={<p>We test turf fields in Rockwall, Heath, Royse City, Forney, Caddo Mills and Greenville. This is the closest part of our service area, so scheduling is flexible and follow-up visits are easy.</p>}
      faqs={faqs}
      sources={[SRC.dmn]}
      related={[
        { label: 'Dallas-Fort Worth', href: '/service-areas/dallas-fort-worth' },
        { label: 'Collin County', href: '/service-areas/collin-county' },
        { label: 'For school districts', href: '/who-we-serve/school-districts' },
        { label: 'Independent vs. vendor testing', href: '/resources/independent-vs-vendor-turf-testing' },
      ]}
    >
      <h2>What a local baseline looks like</h2>
      <p>In 2010, Rockwall ISD tested Wilkerson-Sanders Stadium after an open-records request from the <a href={SRC.dmn.url}>Dallas Morning News</a>. The turf was five years old, and the average came back at 113.7, comfortably inside both the ASTM limit and the Synthetic Turf Council guideline.</p>
      <p>That is a useful number because it gives later tests something to be compared with. Many fields along I-30 and US-80 have been built since then. If yours does not have a first reading on file, the best time to get one is before the field shows a problem.</p>

      <h2>Built for districts that are growing</h2>
      <ul>
        <li><strong>New fields:</strong> a baseline test confirms the turf meets the contract.</li>
        <li><strong>Shared fields:</strong> football, soccer, band and PE on one surface wear it unevenly, so we test ten points on a football field and report each one.</li>
        <li><strong>Vendor-cleaned fields:</strong> if your turf company tests when it cleans, an outside test at a different time of year is a simple check.</li>
      </ul>
      <p><Link href="/schedule-assessment">Request a quote for your fields.</Link></p>
    </AnswerPage>
  )
}
