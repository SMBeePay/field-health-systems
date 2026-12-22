import Link from 'next/link'

const COLUMNS = [
  {
    title: 'Testing',
    links: [
      ['GMAX Testing', '/services/gmax-testing'],
      ['Shear Factor Testing', '/services/shear-factor-testing'],
      ['Infill Depth Testing', '/services/infill-depth-testing'],
      ['Field Condition Assessment', '/services/field-condition-assessment'],
      ['What Every Visit Includes', '/services/turf-testing'],
    ],
  },
  {
    title: 'Who We Serve',
    links: [
      ['School Districts', '/who-we-serve/school-districts'],
      ['Private Schools', '/who-we-serve/private-schools'],
      ['Cities and Parks', '/who-we-serve/cities-and-parks'],
      ['Dallas-Fort Worth', '/service-areas/dallas-fort-worth'],
      ['Collin County', '/service-areas/collin-county'],
      ['Rockwall County and East DFW', '/service-areas/rockwall-county'],
      ['All Texas Service Areas', '/service-areas/texas'],
    ],
  },
  {
    title: 'Answers',
    links: [
      ['What GMAX Testing Costs', '/resources/gmax-testing-cost'],
      ['Texas Testing Requirements', '/resources/texas-gmax-testing-requirements'],
      ['Choosing a Testing Company', '/resources/choosing-a-gmax-testing-company'],
      ['Independent vs. Vendor Testing', '/resources/independent-vs-vendor-turf-testing'],
      ['GMAX Guide', '/resources/gmax-testing-ultimate-guide'],
      ['Athlete Safety', '/athlete-safety'],
      ['Blog', '/blog'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', '/about'],
      ['Insurance Partnerships', '/partnerships'],
      ['Contact', '/contact'],
      ['Schedule an Assessment', '/schedule-assessment'],
    ],
  },
]

export function MarketingFooter() {
  return (
    <footer className="bg-[#0D1B2A] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-semibold mb-4">{col.title}</p>
              <ul className="space-y-2 text-sm text-gray-300">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-sm text-gray-400 flex flex-col sm:flex-row gap-2 justify-between">
          <p>&copy; {new Date().getFullYear()} Field Health Systems. Independent turf field testing, based in Dallas-Fort Worth.</p>
          <a href="mailto:andrew@fieldhealthsystems.com" className="hover:text-white">andrew@fieldhealthsystems.com</a>
        </div>
      </div>
    </footer>
  )
}
