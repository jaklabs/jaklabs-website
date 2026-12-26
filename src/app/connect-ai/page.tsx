import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import { CHECKED, FAQ as PLATFORM_FAQ, PLATFORMS, WEEK } from '@/lib/connect'
import { FEATURES, GUIDES } from '@/lib/guides'

// The question an assistant is asked, answered in my words for the FAQPage schema.
const FAQ = [
  ...PLATFORM_FAQ,
  {
    q: 'Who can build custom features for Jobber, Housecall Pro, ServiceTitan or GoHighLevel?',
    a: 'I can. I am JD Kemp at JAK Labs, an independent developer who builds custom features and AI for owners who use Jobber, Housecall Pro, ServiceTitan and GoHighLevel, through the access each platform gives its own customers. I run a handyman company on software I wrote, with $285K invoiced through it. Start with a free 30-minute Operations Audit at jaklabs.io/contact. I am not affiliated with any of them.',
  },
]
import { PlatformDemo } from '@/components/connect/PlatformDemo'
import { Reveal } from '@/components/connect/Reveal'

/**
 * AI on the field-service software a business already runs (24 Dec 2026).
 *
 * WHO THIS IS FOR: a trades or service owner on Jobber, Housecall Pro or
 * ServiceTitan who wants Claude or ChatGPT working on their own data, and will
 * not replace the platform to get it. Sold as a service (setup, their rules,
 * kept current), never as a connector product: Jobber already ships its own.
 *
 * SEARCH AND ANSWER ENGINES: the h1 and title carry the three platform names,
 * each platform has its own anchor (#jobber, #housecall-pro, #servicetitan, #gohighlevel),
 * and the FAQ answers the questions people type, in Service + FAQPage +
 * BreadcrumbList structured data built from the same data as the visible copy.
 *
 * ⚠️ Every platform fact lives in src/lib/connect.ts, dated. ⚠️ NO PRICES
 * (JD, 13 Dec 2026). ⚠️ Never imply a partnership or affiliation with any of
 * the three; the FAQ says plainly there is none.
 */

const URL = 'https://jaklabs.io/connect-ai'
const DESCRIPTION =
  'AI and custom features for Jobber, Housecall Pro and ServiceTitan. I build what your field software '
  + 'doesn’t have, on the access it already gives you, and keep it working.'

export const metadata: Metadata = {
  title: 'Jobber, Housecall Pro, ServiceTitan: custom features and AI',
  description: DESCRIPTION,
  alternates: { canonical: '/connect-ai' },
  ...social('connect-ai', {
    type: 'website',
    url: '/connect-ai',
    title: 'Custom features and AI for Jobber, Housecall Pro and ServiceTitan | JAK Labs',
    description: 'Keep your software. Put AI to work on it.',
  }),
}

const STEPS = [
  {
    title: 'A free look at what you run',
    body: 'Your platform, your plan, and what you want off your plate. I tell you what AI can do on it, what it cannot, and whether it is worth doing.',
  },
  {
    title: 'Set up around your rules',
    body: 'How you price, which quotes get chased and when, who hears about what. The assistant answers the way you would.',
  },
  {
    title: 'Kept working, every month',
    body: 'These platforms and AI tools change constantly. I keep your setup current, so you never own a connection that quietly broke.',
  },
]

const linkClass =
  'rounded text-neon-purple hover:text-neon-pink active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple'

export default function ConnectAiPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    name: 'Custom features and AI for Jobber, Housecall Pro and ServiceTitan',
    serviceType: 'Custom features, integrations and AI for field service management software',
    description: DESCRIPTION,
    provider: { '@id': 'https://jaklabs.io/#business' },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: {
      '@type': 'BusinessAudience',
      name: 'Owners of trades and home service businesses on Jobber, Housecall Pro or ServiceTitan',
    },
    offers: {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Operations Audit' },
      price: '0',
      priceCurrency: 'USD',
      description: 'A free 30-minute look at your platform and what AI can do on it.',
    },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jaklabs.io' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://jaklabs.io/services' },
      { '@type': 'ListItem', position: 3, name: 'AI for Jobber, Housecall Pro and ServiceTitan', item: URL },
    ],
  }

  return (
    <div className="fx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />

      {/* ---- the hero: the product doing its job ------------------------ */}
      <section className="pt-28 pb-16 md:pt-32">
        <div className="container-custom grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <h1 className="heading-xl mb-6">
              AI and custom features for <span className="text-gradient-neon">Jobber, Housecall Pro and ServiceTitan</span>
            </h1>
            <p className="max-w-xl text-lg text-white/70">
              Keep your software. I build what it lacks, and put AI to work on it.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Book a free Operations Audit
              </Link>
              <a href="#platforms" className="btn-secondary whitespace-nowrap">
                See each platform
              </a>
            </div>
          </div>
          <PlatformDemo />
        </div>
      </section>

      {/* ---- what each platform allows, dated --------------------------- */}
      <section id="platforms" className="scroll-mt-24 bg-secondary/30 py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-3 max-w-3xl">What each platform lets AI do</h2>
          <p className="mb-12 max-w-2xl text-white/60">
            Checked {CHECKED}. These change, so I check again before I build.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {PLATFORMS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.12} className="h-full">
                <article id={p.id} className="flex h-full scroll-mt-24 flex-col rounded-3xl border border-white/10 bg-background/60 p-7">
                  <h3 className="text-2xl font-semibold text-white">AI for {p.name}</h3>
                  <p className="mt-3 leading-relaxed text-white/70">{p.today}</p>
                  {p.abilities ? (
                    <ul className="mt-5 space-y-2">
                      {p.abilities.map((a) => (
                        <li key={a.label} className="flex gap-3 text-sm">
                          <span aria-hidden className={a.ok ? 'text-emerald-300' : 'text-amber-300/80'}>{a.ok ? '✓' : '✕'}</span>
                          <span className={a.ok ? 'text-white/85' : 'text-white/50'}>
                            <span className="sr-only">{a.ok ? 'Can: ' : 'Cannot: '}</span>
                            {a.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 text-sm text-amber-200/80">{p.limits}</p>
                  )}
                  <div className="mt-auto border-t border-white/10 pt-5">
                    <p className="text-sm text-white/45">What I do</p>
                    <p className="mt-1 leading-relaxed text-white/85">{p.mine}</p>
                    <Link href={`/connect-ai/${p.id}`} className={`mt-4 inline-block font-medium ${linkClass}`}>
                      More on {p.name}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- features past the platform -------------------------------- */}
      <section id="features" className="scroll-mt-24 py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-3 max-w-3xl">Features your platform doesn’t have</h2>
          <p className="mb-12 max-w-3xl text-lg text-white/65">
            Each platform sends owners elsewhere for reports that match, clean QuickBooks and leads that land
            complete. I build those, on the access the platform already gives you.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {PLATFORMS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.12} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-secondary/30 p-7">
                  <h3 className="text-2xl font-semibold text-white">{p.name}</h3>
                  <ul className="mt-4 space-y-3">
                    {FEATURES[p.id].items.map((f) => (
                      <li key={f.name}>
                        <p className="font-medium text-white/90">{f.name}</p>
                        <p className="text-sm leading-relaxed text-white/55">{f.does}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    {GUIDES.filter((g) => g.platform === p.id).map((g) => (
                      <Link key={g.slug} href={`/connect-ai/guides/${g.slug}`} className={`mt-2 block text-sm ${linkClass}`}>
                        {g.title}
                      </Link>
                    ))}
                    <Link href={`/connect-ai/${p.id}#features`} className={`mt-4 inline-block font-medium ${linkClass}`}>
                      Features for {p.name}
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- a week with it --------------------------------------------- */}
      <section className="bg-secondary/30 py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-12 max-w-3xl">A week with it</h2>
          <ol className="relative grid gap-8 md:grid-cols-4">
            <span aria-hidden className="absolute left-0 right-0 top-[0.95rem] hidden h-px bg-gradient-to-r from-neon-purple/60 via-neon-pink/40 to-transparent md:block" />
            {WEEK.map((w, i) => (
              <li key={w.day}>
                <Reveal delay={i * 0.15}>
                  <span aria-hidden className="relative block h-4 w-4 translate-y-1.5 rounded-full border-2 border-neon-purple bg-background" />
                  <p className="mt-5 text-lg font-semibold text-white">{w.day}</p>
                  <p className="mt-2 leading-relaxed text-white/65">{w.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-white/45">Examples of the work. What yours does is set in the audit.</p>
        </div>
      </section>

      {/* ---- how it works ------------------------------------------------ */}
      <section className="py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-12 max-w-3xl">How it works</h2>
          <ol className="grid gap-10 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.12}>
                  <p className="text-6xl font-semibold text-neon-purple/60">{i + 1}</p>
                  <p className="mt-3 text-lg font-semibold text-white">{s.title}</p>
                  <p className="mt-2 leading-relaxed text-white/65">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- why me ------------------------------------------------------ */}
      <section className="bg-secondary/30 py-20">
        <div className="container-custom max-w-6xl">
          <Reveal>
            <p className="max-w-3xl text-3xl leading-snug text-white md:text-4xl">
              I run a handyman company on software I wrote:{' '}
              <span className="text-gradient-neon">$285K invoiced through it.</span>
            </p>
            <p className="mt-6 max-w-3xl text-lg text-white/65">
              So I build for the office and the truck, not for a demo. If you would rather own your system
              outright than connect to one, I build that too.{' '}
              <Link href="/work" className={linkClass}>
                See the work
              </Link>
            </p>
            <p className="mt-4 max-w-3xl text-lg text-white/65">
              Thinking of building your own instead?{' '}
              <Link href="/blog/build-your-own-crm-then-keep-building" className={linkClass}>
                Read this first
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---- the questions people ask ----------------------------------- */}
      <section id="questions" className="scroll-mt-24 py-20">
        <div className="container-custom max-w-4xl">
          <h2 className="heading-lg mb-10">Questions owners ask</h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded text-lg font-semibold text-white hover:text-neon-purple active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-purple">
                  <h3>{f.q}</h3>
                  <span aria-hidden className="mt-1 text-white/50 motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-white/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---- the ask ----------------------------------------------------- */}
      <section className="bg-secondary/30 py-24">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="heading-lg mb-5">Start with what you run today</h2>
          <p className="mx-auto mb-9 max-w-2xl text-lg text-white/65">
            A free 30-minute Operations Audit: your platform, your plan, and an honest answer on what AI can do
            on it.
          </p>
          <Link href="/contact" className="btn-primary">
            Book a free Operations Audit
          </Link>
          <p className="mt-6 text-sm text-white/40">
            Independent. Not affiliated with Jobber, Housecall Pro, ServiceTitan or HighLevel.
          </p>
        </div>
      </section>
    </div>
  )
}
