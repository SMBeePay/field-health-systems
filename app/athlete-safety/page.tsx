import Link from 'next/link'
import { AnswerPage } from '@/components/marketing/answer-page'
import { pageMeta } from '@/lib/seo'
import { SRC } from '@/lib/sources'

const path = '/athlete-safety'
const description =
  'What research says about turf hardness, traction, infill and injuries, where the evidence is limited, and what a school can measure and fix on its own fields.'

export const metadata = pageMeta({ title: 'Artificial Turf Safety: Hardness, Traction and Injury Research', description, path, type: 'article' })

const faqs = [
  { q: 'Is artificial turf less safe than grass?', a: 'It depends on the sport, the level of play and the condition of the field. A study of NFL games found more lower-body injuries per play on synthetic turf. A review of ACL studies found a higher rate in football but no apparent increase in soccer. A poorly kept field of either kind is a problem.' },
  { q: 'Does passing a GMAX test mean a field is safe?', a: 'It means the field met the hardness limit at the points tested on that day. It does not measure traction, seams or drainage, and it cannot rule out concussions. That is why we measure shear and infill and inspect the field on the same visit.' },
  { q: 'Can a school reduce risk without replacing the field?', a: 'Often, yes. Restoring infill to the manufacturer’s depth and loosening packed areas are common first steps. Retest afterward to confirm they worked.' },
  { q: 'What should we do if a parent asks whether our field is safe?', a: 'Show the date of the last test, the highest reading, the limit it is compared with, and what was done about any high point. If you do not have those four things, that is the gap to close.' },
]

export default function AthleteSafetyPage() {
  return (
    <AnswerPage
      path={path}
      kind="article"
      description={description}
      crumbs={[{ name: 'Athlete safety', path }]}
      h1="Artificial turf and athlete safety: what the evidence shows"
      answer={<p>Field condition is one of the few injury factors a school controls directly. Hardness, traction and infill can all be measured, all change with use, and can often be improved without replacing the field.</p>}
      faqs={faqs}
      sources={[SRC.meyers, SRC.nfl, SRC.acl, SRC.astm, SRC.astmNews, SRC.stc, SRC.psuGuide]}
      related={[
        { label: 'GMAX testing', href: '/services/gmax-testing' },
        { label: 'Shear factor testing', href: '/services/shear-factor-testing' },
        { label: 'Infill depth testing', href: '/services/infill-depth-testing' },
        { label: 'What testing costs', href: '/resources/gmax-testing-cost' },
      ]}
      ctaTitle="Find out where your fields stand"
    >
      <h2>Hardness: what happens when an athlete lands</h2>
      <p>GMAX measures how abruptly a falling weight stops on the turf. ASTM F1936 sets the maximum at below 200 for every test point. The Synthetic Turf Council guideline is 165. Fields usually get harder as infill packs down and moves.</p>
      <p>The limits are not a promise. A field under 200 can still injure someone, and many concussions come from contact with other players. The limit marks the point where the surface itself should not be used.</p>

      <h2>Traction: what happens when an athlete turns</h2>
      <p>Shear factor, also called rotational traction, is the force needed to turn a planted cleat. If it is too low, athletes slip. If it is too high, the foot stays put while the body turns, and the knee or ankle takes the load. <Link href="/services/shear-factor-testing">How we measure it.</Link></p>

      <h2>Infill: the part you can fix</h2>
      <p>A <a href={SRC.meyers.url}>five-season study of 52 high schools</a> in four states compared football injuries on fields with different infill weights. Injuries in games rose as infill weight fell, and the authors recommended at least 6 pounds per square foot.</p>
      <p>Infill leaves the field a little at a time, on shoes, in rain and during cleaning, so the loss is hard to see. A depth gauge finds it.</p>

      <h2>Turf compared with grass</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Study</th><th>What it found</th><th>Limits</th></tr></thead>
          <tbody>
            <tr><td><a href={SRC.nfl.url}>NFL regular-season games</a></td><td>About 16% more lower-body injuries per play on synthetic turf</td><td>Professional players, not high school</td></tr>
            <tr><td><a href={SRC.acl.url}>Review of ACL studies</a></td><td>Higher ACL injury rate on synthetic turf in football, no apparent increase in soccer</td><td>Published in 2014, across different turf generations</td></tr>
          </tbody>
        </table>
      </div>
      <p>If your school already has turf, the useful question is not turf or grass. It is whether your turf is still performing the way it did when it was installed.</p>

      <h2>What a school can do this season</h2>
      <ol>
        <li>Find the last GMAX report for each field. If there is none, start there.</li>
        <li>Check infill in the busy areas: goal mouths, hash marks, the 50-yard line and band entry points.</li>
        <li>Keep any area at 200 or above out of use until it is corrected and retested.</li>
        <li>Walk seams and edges every week during the season and log what you find.</li>
        <li>Put testing on the calendar every year, at the same points.</li>
      </ol>
      <p>This page is about field surfaces and is not medical advice. Follow your athletic trainer and your concussion protocol.</p>
    </AnswerPage>
  )
}
