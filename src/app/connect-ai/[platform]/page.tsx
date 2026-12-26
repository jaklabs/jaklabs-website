import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { social } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import { CHECKED, PLATFORMS, PLATFORM_PAGES, WEEK, type Platform } from '@/lib/connect'
import { PlatformDemo } from '@/components/connect/PlatformDemo'
import { Reveal } from '@/components/connect/Reveal'
import { FEATURES, GUIDES, whoCanHelp } from '@/lib/guides'

/**
 * /connect-ai/jobber, /housecall-pro, /servicetitan (24 Dec 2026) and /gohighlevel (25 Dec 2026).
 *
 * One page per platform because that is how owners search: "Jobber ChatGPT",
 * "Housecall Pro API", "ServiceTitan AI". Each page leads with what THAT
 * platform allows today, answers its own questions in an FAQ, and links back to
 * /connect-ai and across to the others.
 *
 * ⚠️ Every fact comes from src/lib/connect.ts, dated, so this page, the hub and
 * the structured data cannot disagree. ⚠️ No prices. ⚠️ Never imply a partnership.
 */

export const dynamicParams = false

export function generateStaticParams() {
  return PLATFORMS.map((p) => ({ platform: p.id }))
}

function find(id: string): { p: Platform; page: (typeof PLATFORM_PAGES)[Platform['id']]; i: number } | null {
  const i = PLATFORMS.findIndex((p) => p.id === id)
  if (i < 0) return null
  return { p: PLATFORMS[i], page: PLATFORM_PAGES[PLATFORMS[i].id], i }
}

export function generateMetadata({ params }: { params: { platform: string } }): Metadata {
  const f = find(params.platform)
  if (!f) return {}
  return {
    title: f.page.title,
    description: f.page.description,
    alternates: { canonical: `/connect-ai/${f.p.id}` },
    ...social(`connect-ai-${f.p.id}`, {
      type: 'website',
      url: `/connect-ai/${f.p.id}`,
      title: `${f.page.title} | JAK Labs`,
      description: f.page.lead,
    }),
  }
}

const linkClass =
  'rounded text-neon-purple hover:text-neon-pink active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple'

export default function PlatformPage({ params }: { params: { platform: string } }) {
  const f = find(params.platform)
  if (!f) notFound()
  const { p, page, i } = f
  const url = `https://jaklabs.io/connect-ai/${p.id}`
  const others = PLATFORMS.filter((o) => o.id !== p.id)
  const features = FEATURES[p.id]
  const guides = GUIDES.filter((g) => g.platform === p.id)
  const faq = [...page.faq, whoCanHelp(p.name, `build custom features for ${p.name}`)]

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `${page.heading ?? 'AI and custom features for'} ${p.name}`,
    serviceType: `Custom features and AI for ${p.name} users`,
    description: page.description,
    provider: { '@id': 'https://jaklabs.io/#business' },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: { '@type': 'BusinessAudience', name: `Trades and home service businesses on ${p.name}` },
    offers: {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Operations Audit' },
      price: '0',
      priceCurrency: 'USD',
      description: `A free 30-minute look at your ${p.name} account and what AI can do on it.`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Features I build for owners who use ${p.name}`,
      itemListElement: features.items.map((f) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: f.name, description: `${f.problem} ${f.does}` },
      })),
    },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jaklabs.io' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://jaklabs.io/services' },
      { '@type': 'ListItem', position: 3, name: 'AI and custom features for field software', item: 'https://jaklabs.io/connect-ai' },
      { '@type': 'ListItem', position: 4, name: `${page.heading ?? 'AI and custom features for'} ${p.name}`, item: url },
    ],
  }

  return (
    <div className="fx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />

      <section className="pt-28 pb-16 md:pt-32">
        <div className="container-custom grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <p className="mb-5 text-sm text-white/50">
              <Link href="/connect-ai" className={linkClass}>AI for your field software</Link>
              <span aria-hidden className="mx-2 text-white/30">/</span>
              {p.name}
            </p>
            <h1 className="heading-xl mb-6">
              {page.heading ?? 'AI and custom features for'} <span className="text-gradient-neon">{p.name}</span>
            </h1>
            <p className="max-w-xl text-lg text-white/70">{page.lead}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Book a free Operations Audit
              </Link>
              <a href="#features" className="btn-secondary whitespace-nowrap">
                Features I build
              </a>
            </div>
          </div>
          <PlatformDemo only={i} />
        </div>
      </section>

      <section id="today" className="scroll-mt-24 bg-secondary/30 py-20">
        <div className="container-custom grid max-w-6xl gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="heading-lg mb-3">What {p.name} lets AI do today</h2>
            <p className="mb-6 text-white/55">Checked {CHECKED}. It changes, so I check again before I build.</p>
            <p className="text-lg leading-relaxed text-white/80">{p.today}</p>
            {p.abilities ? (
              <ul className="mt-6 space-y-3">
                {p.abilities.map((a) => (
                  <li key={a.label} className="flex gap-3">
                    <span aria-hidden className={a.ok ? 'text-emerald-300' : 'text-amber-300/80'}>{a.ok ? '✓' : '✕'}</span>
                    <span className={a.ok ? 'text-white/85' : 'text-white/50'}>
                      <span className="sr-only">{a.ok ? 'Can: ' : 'Cannot: '}</span>
                      {a.label}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-lg text-amber-200/80">{p.limits}</p>
            )}
          </Reveal>
          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-white/10 bg-background/60 p-8">
              <h2 className="text-2xl font-semibold text-white">What I do</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/80">{p.mine}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-3 max-w-3xl">Features I build for owners on {p.name}</h2>
          <p className="mb-10 max-w-3xl text-lg text-white/65">
            Staying on {p.name}? I build what it doesn’t have, through the access it already gives you. Each one is
            scoped and fixed before I start.{features.needs ? ` ${features.needs}` : ''}
          </p>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.items.map((f, k) => (
              <li key={f.name}>
                <Reveal delay={k * 0.08}>
                  <div className="h-full rounded-3xl border border-white/10 bg-secondary/30 p-7">
                    <h3 className="text-xl font-semibold text-white">{f.name}</h3>
                    <p className="mt-3 text-white/55">{f.problem}</p>
                    <p className="mt-3 leading-relaxed text-white/85">{f.does}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          {guides.length ? (
            <div className="mt-12">
              <h3 className="text-xl font-semibold text-white">Guides for {p.name} owners</h3>
              <ul className="mt-4 space-y-3">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/connect-ai/guides/${g.slug}`} className={`${linkClass} text-lg`}>{g.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-10 max-w-3xl">Things you could ask it</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {page.asks.map((a, k) => (
              <li key={a}>
                <Reveal delay={k * 0.1}>
                  <p className="rounded-2xl rounded-br-sm bg-primary-dark/30 px-5 py-4 text-lg text-white">{a}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/45">Examples. What yours answers is set in the audit, around your data and rules.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-12 max-w-3xl">A week with it</h2>
          <ol className="relative grid gap-8 md:grid-cols-4">
            <span aria-hidden className="absolute left-0 right-0 top-[0.95rem] hidden h-px bg-gradient-to-r from-neon-purple/60 via-neon-pink/40 to-transparent md:block" />
            {WEEK.map((w, k) => (
              <li key={w.day}>
                <Reveal delay={k * 0.15}>
                  <span aria-hidden className="relative block h-4 w-4 translate-y-1.5 rounded-full border-2 border-neon-purple bg-background" />
                  <p className="mt-5 text-lg font-semibold text-white">{w.day}</p>
                  <p className="mt-2 leading-relaxed text-white/65">{w.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom max-w-6xl">
          <Reveal>
            <p className="max-w-3xl text-3xl leading-snug text-white md:text-4xl">
              I run a handyman company on software I wrote:{' '}
              <span className="text-gradient-neon">$285K invoiced through it.</span>
            </p>
            <p className="mt-6 max-w-3xl text-lg text-white/65">
              So I build for the office and the truck, not for a demo.{' '}
              <Link href="/work" className={linkClass}>See the work</Link>
            </p>
            <p className="mt-4 max-w-3xl text-lg text-white/65">
              Thinking of building your own instead?{' '}
              <Link href="/blog/build-your-own-crm-then-keep-building" className={linkClass}>Read this first</Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section id="questions" className="scroll-mt-24 py-20">
        <div className="container-custom max-w-4xl">
          <h2 className="heading-lg mb-10">{p.name}, AI and custom features: questions owners ask</h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faq.map((q) => (
              <details key={q.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded text-lg font-semibold text-white hover:text-neon-purple active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-purple">
                  <h3>{q.q}</h3>
                  <span aria-hidden className="mt-1 text-white/50 motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-white/70">{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-24">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="heading-lg mb-5">Start with your {p.name} account</h2>
          <p className="mx-auto mb-9 max-w-2xl text-lg text-white/65">
            A free 30-minute Operations Audit: your plan, what you want off your plate, and an honest answer on
            what AI can do on {p.name}.
          </p>
          <Link href="/contact" className="btn-primary">
            Book a free Operations Audit
          </Link>
          <p className="mt-8 text-white/55">
            On another platform?{' '}
            {others.map((o, k) => (
              <span key={o.id}>
                <Link href={`/connect-ai/${o.id}`} className={linkClass}>{o.name}</Link>
                {k === others.length - 1 ? '.' : k === others.length - 2 ? ' or ' : ', '}
              </span>
            ))}
          </p>
          <p className="mt-4 text-sm text-white/40">Independent. Not affiliated with {p.name}.</p>
        </div>
      </section>
    </div>
  )
}
