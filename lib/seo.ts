import type { Metadata } from 'next'

export const SITE_URL = 'https://www.fieldhealthsystems.com'
export const SITE_NAME = 'Field Health Systems'

/** Title, description, canonical and social tags for one public page. Every
 *  public page needs its own: without it, Google treats pages as duplicates. */
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
}): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: 'en_US',
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  }
}
