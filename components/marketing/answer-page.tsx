import Link from 'next/link'
import type { ReactNode } from 'react'
import { MarketingNav } from '@/components/layout/marketing-nav'
import { MarketingFooter } from './footer'
import { ArticleSchema, BreadcrumbSchema, FaqSchema, ServiceSchema, type Crumb, type Faq } from './schema'

type Source = { label: string; url: string }

/** Shared layout for pages that answer a buyer's question: the short answer
 *  first, then the detail, common questions, sources and next step. */
export function AnswerPage({
  path,
  crumbs,
  h1,
  answer,
  description,
  kind,
  serviceName,
  area,
  published = '2026-12-22',
  updated = '2026-12-22',
  activePath,
  children,
  faqs = [],
  sources = [],
  related = [],
  ctaTitle = 'Get a quote for your fields',
  ctaText = 'Tell us how many fields you have and where they are. We reply within one business day.',
}: {
  path: string
  crumbs: Crumb[]
  h1: string
  answer: ReactNode
  description: string
  kind: 'article' | 'service' | 'page'
  serviceName?: string
  area?: string
  published?: string
  updated?: string
  activePath?: string
  children: ReactNode
  faqs?: Faq[]
  sources?: Source[]
  related?: { label: string; href: string }[]
  ctaTitle?: string
  ctaText?: string
}) {
  const updatedLabel = new Date(`${updated}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })
  return (
    <div className="min-h-screen bg-white">
      <MarketingNav activePath={activePath ?? path} />
      <BreadcrumbSchema crumbs={crumbs} />
      {kind === 'article' && (
        <ArticleSchema headline={h1} description={description} path={path} published={published} updated={updated} />
      )}
      {kind === 'service' && (
        <ServiceSchema name={serviceName ?? h1} description={description} path={path} area={area} />
      )}
      {faqs.length > 0 && <FaqSchema faqs={faqs} />}

      <main>
        <header className="bg-[#12324A] text-white px-6 pt-8 pb-14">
          <div className="max-w-3xl mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-300 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              {crumbs.map((c, i) => (
                <span key={c.path}>
                  {' / '}
                  {i === crumbs.length - 1 ? c.name : <Link href={c.path} className="hover:text-white">{c.name}</Link>}
                </span>
              ))}
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">{h1}</h1>
            <div className="text-lg md:text-xl text-gray-100 leading-relaxed">{answer}</div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8">
              <Link href="/schedule-assessment" className="bg-[#43B02A] hover:bg-[#389423] text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                Get a quote
              </Link>
              {kind === 'article' && (
                <p className="text-sm text-gray-300">
                  By <Link href="/about" className="underline hover:text-white">Andrew Neal</Link>. Updated {updatedLabel}.
                </p>
              )}
            </div>
          </div>
        </header>

        <div className="px-6 py-12"><div className="answer-body max-w-3xl mx-auto">{children}</div></div>

        {faqs.length > 0 && (
          <section className="bg-gray-50 px-6 py-14">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-[#12324A] mb-8">Common questions</h2>
              <div className="space-y-7">
                {faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.q}</h3>
                    <p className="text-gray-700 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {(sources.length > 0 || related.length > 0) && (
          <section className="px-6 py-12">
            <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-10">
              {related.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-[#12324A] mb-3">Related</h2>
                  <ul className="space-y-2">
                    {related.map((r) => (
                      <li key={r.href}><Link href={r.href} className="text-[#1565C0] hover:underline">{r.label}</Link></li>
                    ))}
                  </ul>
                </div>
              )}
              {sources.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-[#12324A] mb-3">Sources</h2>
                  <ul className="space-y-2 text-sm">
                    {sources.map((s) => (
                      <li key={s.url}><a href={s.url} rel="noopener" className="text-[#1565C0] hover:underline">{s.label}</a></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        <section className="bg-[#12324A] text-white px-6 py-14 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">{ctaTitle}</h2>
            <p className="text-gray-200 mb-8">{ctaText}</p>
            <Link href="/schedule-assessment" className="inline-block bg-[#43B02A] hover:bg-[#389423] text-white font-semibold px-8 py-4 rounded-lg transition-colors">
              Get a quote
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  )
}
