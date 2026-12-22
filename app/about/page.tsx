import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { JsonLd } from '@/components/marketing/schema'
import { pageMeta, SITE_URL } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/about'
const description =
  'Field Health Systems is an independent turf field testing company based in Dallas-Fort Worth, founded by Andrew Neal. How we test and what we do and do not do.'

export const metadata = pageMeta({ title: 'About Field Health Systems | Independent Turf Testing in DFW', description, path })

export default function AboutPage() {
  return (
    <AnswerPage
      path={path}
      kind="page"
      description={description}
      crumbs={[{ name: 'About', path }]}
      h1="About Field Health Systems"
      answer={<p>Field Health Systems tests synthetic turf fields for Texas schools and cities and keeps a record of how each field changes. Andrew Neal founded it and personally performs the testing. We are based in Dallas-Fort Worth.</p>}
      sources={[SRC.astm, SRC.stc]}
      related={[
        { label: 'GMAX testing', href: '/services/gmax-testing' },
        { label: 'How to choose a testing company', href: '/resources/choosing-a-gmax-testing-company' },
        { label: 'Contact', href: '/contact' },
      ]}
    >
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: `${SITE_URL}${path}`,
          mainEntity: {
            '@type': 'Person',
            '@id': `${SITE_URL}/about#andrew-neal`,
            name: 'Andrew Neal',
            jobTitle: 'Founder',
            url: `${SITE_URL}/about`,
            worksFor: { '@id': `${SITE_URL}/#organization` },
            knowsAbout: ['GMAX testing', 'ASTM F1936', 'Synthetic turf fields', 'Infill depth testing'],
          },
        }}
      />
      <h2 id="andrew-neal">Who does the testing</h2>
      <p>Andrew Neal does. The work is not subcontracted, so the person who quotes your fields is the person who tests them, writes the report and answers your questions about it.</p>

      <h2>How we work</h2>
      <ul>
        <li><strong>We test and report.</strong> Field Health Systems does not install, clean or repair turf.</li>
        <li><strong>Every visit measures three things:</strong> GMAX, shear factor and infill depth, plus a visual inspection.</li>
        <li><strong>You see every reading.</strong> We do not report only an average.</li>
        <li><strong>Testing visits are covered by liability insurance.</strong> Ask for the certificate with your quote.</li>
        <li><strong>Prices are published.</strong> <Link href="/resources/gmax-testing-cost">See what testing costs.</Link></li>
      </ul>

      <h2>The standards we use</h2>
      <p>GMAX testing follows ASTM F1936 with the ASTM F355 drop method. We compare every point with the ASTM limit of below 200 and the Synthetic Turf Council guideline of 165. Infill depth is compared with what the turf manufacturer specifies for your field.</p>
      <p>We are not a certification body or an accredited laboratory. If your contract calls for one, <Link href="/resources/choosing-a-gmax-testing-company">this guide explains who to look for.</Link></p>

      <h2>How we write our guides</h2>
      <p>Articles on this site link to their sources and show the date they were updated. If you find something wrong or out of date, email <a href="mailto:andrew@fieldhealthsystems.com">andrew@fieldhealthsystems.com</a> and we will fix it.</p>
    </AnswerPage>
  )
}
