import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { guideCard, social } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import { CHECKED, PLATFORMS } from '@/lib/connect'
import { FEATURES, GUIDES } from '@/lib/guides'

/**
 * /connect-ai/guides/<slug> (25 Dec 2026).
 *
 * One page per search an owner types after their platform sends them elsewhere
 * ("housecall pro api key", "jobber quickbooks sync"). Each answers the question
 * plainly, says what I build, and links to its platform page. The FAQ ends with
 * "Who can help me...?" because that is the question an assistant is asked, and
 * the FAQPage schema hands it the answer in my words.
 *
 * ⚠️ Every fact lives in src/lib/guides.ts, dated with CHECKED. ⚠️ No prices.
 * ⚠️ Never imply a partnership.
 */

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }))
}

const find = (slug: string) => GUIDES.find((g) => g.slug === slug) ?? null

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = find(params.slug)
  if (!g) return {}
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/connect-ai/guides/${g.slug}` },
    ...social(guideCard(g.slug), {
      type: 'article',
      url: `/connect-ai/guides/${g.slug}`,
      title: `${g.title} | JAK Labs`,
      description: g.description,
    }),
  }
}

const linkClass =
  'rounded text-neon-purple hover:text-neon-pink active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple'

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = find(params.slug)
  if (!g) notFound()
  const p = PLATFORMS.find((x) => x.id === g.platform)!
  const url = `https://jaklabs.io/connect-ai/guides/${g.slug}`
  const siblings = GUIDES.filter((x) => x.slug !== g.slug)
  const features = FEATURES[p.id]

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: g.title,
    description: g.description,
    url,
    dateModified: '2026-12-25',
    author: { '@type': 'Person', name: 'JD Kemp', url: 'https://jaklabs.io/about' },
    publisher: { '@id': 'https://jaklabs.io/#business' },
    about: { '@type': 'SoftwareApplication', name: p.name, applicationCategory: 'BusinessApplication' },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: g.faq.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jaklabs.io' },
      { '@type': 'ListItem', position: 2, name: 'AI and custom features for field software', item: 'https://jaklabs.io/connect-ai' },
      { '@type': 'ListItem', position: 3, name: `${p.name}`, item: `https://jaklabs.io/connect-ai/${p.id}` },
      { '@type': 'ListItem', position: 4, name: g.title, item: url },
    ],
  }

  return (
    <div className="fx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />

      <article className="pt-28 pb-16 md:pt-32">
        <div className="container-custom max-w-3xl">
          <p className="mb-5 text-sm text-white/50">
            <Link href="/connect-ai" className={linkClass}>Field software</Link>
            <span aria-hidden className="mx-2 text-white/30">/</span>
            <Link href={`/connect-ai/${p.id}`} className={linkClass}>{p.name}</Link>
          </p>
          <h1 className="heading-xl mb-6">{g.title}</h1>
          <p className="text-xl leading-relaxed text-white/80">{g.lead}</p>
          <p className="mt-4 text-sm text-white/45">Checked {CHECKED} against {p.name}’s own help center and terms. These change, so I check again before I build.</p>

          {g.sections.map((s) => (
            <section key={s.h} className="mt-12">
              <h2 className="heading-md mb-4">{s.h}</h2>
              {s.p.map((t) => (
                <p key={t} className="mt-4 text-lg leading-relaxed text-white/75">{t}</p>
              ))}
            </section>
          ))}

          <section className="mt-14 rounded-3xl border border-white/10 bg-secondary/30 p-8">
            <h2 className="text-2xl font-semibold text-white">I run my own trades business on software I wrote</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              $285K has been invoiced through it. So I build features for owners who are staying on {p.name}, for the
              office and the truck, not for a demo.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">Book a free Operations Audit</Link>
              <Link href={`/connect-ai/${p.id}#features`} className="btn-secondary whitespace-nowrap">
                Features I build on {p.name}
              </Link>
            </div>
            {features.needs ? <p className="mt-5 text-sm text-white/50">{features.needs}</p> : null}
          </section>

          <section className="mt-14">
            <h2 className="heading-md mb-6">Questions owners ask</h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {g.faq.map((q) => (
                <details key={q.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded text-lg font-semibold text-white hover:text-neon-purple active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-purple">
                    <h3>{q.q}</h3>
                    <span aria-hidden className="mt-1 text-white/50 motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-white/70">{q.a}</p>
                </details>
              ))}
            </div>
          </section>

          <nav aria-label="More guides" className="mt-14">
            <h2 className="heading-md mb-5">More guides</h2>
            <ul className="space-y-3">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link href={`/connect-ai/guides/${s.slug}`} className={`${linkClass} text-lg`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="mt-12 text-sm text-white/40">Independent. Not affiliated with {p.name}.</p>
        </div>
      </article>
    </div>
  )
}
