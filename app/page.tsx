import HomePage from '@/components/marketing/home-page'
import { FaqSchema } from '@/components/marketing/schema'
import { HOME_FAQS } from '@/lib/home-faqs'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Independent GMAX & Turf Field Testing in Texas | Field Health Systems',
  description:
    'Independent GMAX, shear and infill depth testing for school and city turf fields in Texas. Two visits a year, every reading reported, prices published.',
  path: '/',
})

export default function Page() {
  return (
    <>
      <FaqSchema faqs={HOME_FAQS} />
      <HomePage />
    </>
  )
}
