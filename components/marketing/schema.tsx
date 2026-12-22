import { SITE_URL } from '@/lib/seo'

const ORG = { '@id': `${SITE_URL}/#organization` }

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export type Crumb = { name: string; path: string }

export function BreadcrumbSchema({ crumbs }: { crumbs: Crumb[] }) {
  const all = [{ name: 'Home', path: '' }, ...crumbs]
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: all.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.path}`,
        })),
      }}
    />
  )
}

export function ServiceSchema({
  name,
  description,
  path,
  area = 'Texas',
}: {
  name: string
  description: string
  path: string
  area?: string
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        serviceType: name,
        description,
        url: `${SITE_URL}${path}`,
        provider: ORG,
        areaServed: { '@type': area === 'Texas' ? 'State' : 'Place', name: area },
        audience: { '@type': 'Audience', audienceType: 'School districts, private schools, cities and universities' },
      }}
    />
  )
}

export function ArticleSchema({
  headline,
  description,
  path,
  published,
  updated,
}: {
  headline: string
  description: string
  path: string
  published: string
  updated: string
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline,
        description,
        mainEntityOfPage: `${SITE_URL}${path}`,
        image: `${SITE_URL}/opengraph-image`,
        datePublished: published,
        dateModified: updated,
        author: { '@id': `${SITE_URL}/about#andrew-neal`, '@type': 'Person', name: 'Andrew Neal', url: `${SITE_URL}/about` },
        publisher: ORG,
      }}
    />
  )
}

export type Faq = { q: string; a: string }

export function FaqSchema({ faqs }: { faqs: Faq[] }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }}
    />
  )
}
