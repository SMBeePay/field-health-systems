import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/service-areas/collin-county'
const description =
  'Independent GMAX, shear and infill testing for turf fields in Plano, Frisco, McKinney, Allen, Prosper, Celina and Wylie. Local scheduling and published prices.'

export const metadata = pageMeta({ title: 'GMAX Turf Testing in Collin County: Plano, Frisco, McKinney', description, path })

const faqs = [
  { q: 'Which Collin County cities do you serve?', a: 'All of them, including Plano, Frisco, McKinney, Allen, Prosper, Celina, Wylie, Lucas, Fairview and Murphy.' },
  { q: 'Do you test city fields as well as school fields?', a: 'Yes. We test school, city, private school and private club turf for football, soccer, lacrosse, baseball and softball.' },
  { q: 'What does testing cost in Collin County?', a: 'The published price is $2,500 per field per year for multi-field agreements or $3,500 for a one-time test of one field.' },
]

export default function CollinCountyPage() {
  return (
    <AnswerPage
      path={path}
      kind="service"
      serviceName="Turf Field Testing"
      area="Collin County, Texas"
      description={description}
      activePath="/service-areas/texas"
      crumbs={[{ name: 'Service Areas', path: '/service-areas/texas' }, { name: 'Collin County', path }]}
      h1="GMAX and turf field testing in Collin County"
      answer={<p>We test turf fields for schools and cities in Plano, Frisco, McKinney, Allen, Prosper, Celina and Wylie. Every visit covers GMAX, shear and infill depth, with a written report in 24 to 48 hours.</p>}
      faqs={faqs}
      sources={[SRC.dmn, SRC.cbs]}
      related={[
        { label: 'Dallas-Fort Worth', href: '/service-areas/dallas-fort-worth' },
        { label: 'Rockwall County and East DFW', href: '/service-areas/rockwall-county' },
        { label: 'For cities and parks', href: '/who-we-serve/cities-and-parks' },
        { label: 'For school districts', href: '/who-we-serve/school-districts' },
      ]}
    >
      <h2>What public records have shown here</h2>
      <p>Collin County is one of the few places in Texas where turf test results have been published. These come from a 2010 newspaper investigation, so they describe the fields at that time and not today.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Field</th><th>Turf installed</th><th>Published average GMAX</th></tr></thead>
          <tbody>
            <tr><td>Eagle Stadium, Allen (the earlier stadium)</td><td>2003</td><td>97.3 (tested 2005)</td></tr>
            <tr><td>Kimbrough Stadium, Plano ISD</td><td>2003</td><td>147.1 (tested 2010)</td></tr>
            <tr><td>Clark Stadium, Plano ISD</td><td>2006</td><td>143.8 (tested 2010)</td></tr>
            <tr><td>Memorial Stadium, Frisco</td><td>Replaced in 2009</td><td>197.8 (tested 2008)</td></tr>
          </tbody>
        </table>
      </div>
      <p>The Frisco result is the one to learn from. The <a href={SRC.dmn.url}>Dallas Morning News</a> reported that the field averaged 197.8, just under the limit, while three of the six areas tested were over 200. The average alone would have looked like a pass. The turf was replaced the next year.</p>
      <p>By 2017, <a href={SRC.cbs.url}>CBS Texas</a> listed Frisco and Prosper among the districts with fields tested in the previous two years.</p>

      <h2>Why it matters in a fast-growing county</h2>
      <p>New campuses and city sports complexes mean a lot of turf goes in at about the same time, and it ages at about the same time too. A baseline on each new field, and the same points tested every year, lets you spread replacements out by condition and not by install date.</p>

      <h2>Get your fields on the schedule</h2>
      <p>Tell us how many fields you have and what is played on them. <Link href="/schedule-assessment">Request a quote for your Collin County fields.</Link></p>
    </AnswerPage>
  )
}
