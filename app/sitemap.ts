import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

// Update the date when a page's content really changes. Search engines ignore
// dates that move on every visit.
const LAST_UPDATED = '2026-12-22'

const PATHS = [
  '/',
  '/about',
  '/contact',
  '/schedule-assessment',
  '/athlete-safety',
  '/partnerships',
  '/services/turf-testing',
  '/services/gmax-testing',
  '/services/shear-factor-testing',
  '/services/infill-depth-testing',
  '/services/field-condition-assessment',
  '/who-we-serve',
  '/who-we-serve/school-districts',
  '/who-we-serve/private-schools',
  '/who-we-serve/cities-and-parks',
  '/resources',
  '/resources/gmax-testing-cost',
  '/resources/texas-gmax-testing-requirements',
  '/resources/choosing-a-gmax-testing-company',
  '/resources/independent-vs-vendor-turf-testing',
  '/resources/gmax-testing-ultimate-guide',
  '/service-areas/texas',
  '/service-areas/dallas-fort-worth',
  '/service-areas/collin-county',
  '/service-areas/rockwall-county',
  '/service-areas/houston',
  '/service-areas/san-antonio',
  '/service-areas/austin',
  '/service-areas/corpus-christi',
  '/service-areas/lubbock',
  '/service-areas/amarillo',
  '/service-areas/el-paso',
  '/service-areas/east-texas',
  '/service-areas/waco',
  '/service-areas/killeen-temple',
  '/service-areas/rio-grande-valley',
  '/service-areas/beaumont-southeast-texas',
  '/service-areas/midland-odessa',
  '/service-areas/abilene',
  '/blog',
  '/blog/what-is-gmax-testing',
  '/blog/artificial-turf-problems',
  '/blog/artificial-turf-maintenance-guide',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: LAST_UPDATED,
  }))
}
