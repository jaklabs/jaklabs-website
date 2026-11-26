import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import { OFFERS as PRICES, subtitle } from '@/lib/pricing'
import {
  CLAIM_GAP, COMPARISON, FAQ, INDEPENDENCE, OPENWORKS, PROCESS, PROOF,
} from '@/lib/ai-smb'
import { CITIES } from '@/lib/ai-smb-cities'

/**
 * The pillar page: AI that runs part of the business, rather than another
 * workshop.
 *
 * Every word of copy is in lib/ai-smb.ts, which carries the reasoning, the
 * provenance of each figure and the rules this page is written under — read that
 * file before changing anything here. This file is layout.
 *
 * ⚠️ THE STRUCTURED DATA IS THE POINT AS MUCH AS THE COPY. Three blocks:
 * `Service` so the offer is machine-readable, `FAQPage` because retrieval pulls
 * question-shaped passages and this is the surface an answer engine quotes, and
 * `BreadcrumbList` so the city pages underneath are understood as children of
 * this one rather than as five unrelated pages about the same thing.
 *
 * ⚠️ NO LocalBusiness HERE. The root layout already emits one ProfessionalService
 * for JAK Labs with an areaServed; a second business entity on a service page
 * would be two businesses to a crawler. The city pages add a LocalBusiness only
 * for Lansing, which is the one place JD is.
 */

const TITLE = 'AI for Small Business — Built In, Not Just Taught'
const DESCRIPTION =
  'AI that actually runs part of your business instead of another workshop. A hands-on setup '
  + 'and optional monthly support for restaurants, shops, trades, service firms and small '
  + 'manufacturers in Michigan. Free 30-minute assessment, and I run a service business myself.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/ai-for-small-business' },
  ...social('ai-for-small-business', {
    type: 'website',
    url: '/ai-for-small-business',
    title: `${TITLE} | JAK Labs`,
    description: DESCRIPTION,
  }),
}

export default function AiForSmallBusinessPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://jaklabs.io/ai-for-small-business#service',
    name: 'AI setup and automation for small businesses',
    serviceType: 'AI implementation for small business',
    description: DESCRIPTION,
    provider: { '@id': 'https://jaklabs.io/#business' },
    areaServed: [
      { '@type': 'State', name: 'Michigan' },
      ...CITIES.map((c) => ({ '@type': 'City', name: c.name })),
    ],
    audience: {
      '@type': 'BusinessAudience',
      name: 'Independently owned restaurants, retailers, service firms and small manufacturers',
    },
    // The free assessment is a real, published, zero-price offer — facts.json
    // `audit-free`. The build alongside it is priced from lib/pricing.ts, so the
    // figure a crawler reads and the figure on /services cannot disagree.
    offers: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: '30-minute assessment' },
        price: '0',
        priceCurrency: 'USD',
        description: 'A free half-hour on your real numbers. No pitch.',
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: PRICES.opsAutomation.title },
        priceCurrency: 'USD',
        description: subtitle(PRICES.opsAutomation),
      },
    ],
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jaklabs.io' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://jaklabs.io/services' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'AI for small business',
        item: 'https://jaklabs.io/ai-for-small-business',
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />

      {/* ---- the promise ------------------------------------------------- */}
      <section className="pt-32 pb-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="subheading mb-4">AI for small business</p>
            <h1 className="heading-xl mb-6">
              AI that actually{' '}
              <span className="text-gradient-neon">runs part of your business</span>, not
              another workshop
            </h1>
            <div className="space-y-4 text-lg text-white/70">
              <p>
                Two of the largest companies in the world are currently paying to teach Main
                Street that AI is worth having. That is good for you, and it is not the same as
                having it. A workshop leaves you with training and a login. It does not leave
                anything running on Monday when you are on a roof, behind a counter or down a
                shift.
              </p>
              <p>
                I build the part that comes after the workshop: one job in your business that a
                person is doing by hand today and nobody has to do tomorrow. Then I sit with you
                while you use it, because the test is whether it is still running the week after
                I leave.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link href="/contact" className="btn-primary">
                Book the free 30 minutes
              </Link>
              <Link href="#cities" className="btn-secondary">
                Find your city
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- who it is for ----------------------------------------------- */}
      <section className="py-12 bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-wide text-white/40 mb-3">Who this is for</p>
            <p className="text-lg text-white/80">
              Independently owned businesses with real customers and not enough hours — the
              restaurant, the shop, the plumber, the machine shop, the clinic, the agency with
              eleven people. If you are venture-funded or you already employ engineers, you want{' '}
              <Link href="/engineering" className="text-neon-purple hover:text-neon-pink">
                /engineering
              </Link>{' '}
              instead, which is a different and more honest page for you.
            </p>
          </div>
        </div>
      </section>

      {/* ---- the proof, and only what is registered ---------------------- */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="heading-lg mb-4 max-w-2xl">
            I did this to <span className="text-gradient-neon">my own company</span> first
          </h2>
          <p className="text-white/60 mb-12 max-w-2xl">
            Haslett Handyman is a Michigan service business that I own and still answer the phone
            for. It runs on software I wrote. That is where every number below comes from — not a
            client who let me write a case study.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROOF.map((p) => (
              <div key={p.fact} className="border-t border-white/10 pt-6">
                <div className="text-2xl font-semibold text-neon-purple mb-2">{p.value}</div>
                <p className="text-sm text-white/60">{p.claim}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 max-w-3xl border-l-2 border-neon-pink/50 pl-6">
            <div className="text-xl font-semibold mb-2">{CLAIM_GAP.value}</div>
            <p className="text-white/70">{CLAIM_GAP.claim}</p>
            <p className="text-sm text-white/40 mt-3">
              Which is the actual argument for doing this now: in most trades, nobody you compete
              with is doing it yet.
            </p>
          </div>
        </div>
      </section>

      {/* ---- the process ------------------------------------------------- */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <h2 className="heading-lg mb-12 max-w-2xl">How it actually goes</h2>
          <div className="space-y-8 max-w-3xl">
            {PROCESS.map((s, i) => (
              <div key={s.title} className="flex gap-6">
                <span className="text-sm text-neon-purple font-mono pt-1 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-white/60">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- free workshop vs done-with-you build ------------------------
          ⚠️ Written to be FAIR to the workshop. An owner who got genuine value
          out of a free afternoon and then reads a page sneering at it stops
          reading, and the last row of this table says "go to the workshop" in
          plain words because that is honestly the right first step for some
          readers. See the note in lib/ai-smb.ts. */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <h2 className="heading-lg mb-4">Free workshop, or a build?</h2>
            <p className="text-white/70">
              These answer different questions and you may well want both. Programmes like
              OpenAI&apos;s OpenWorks put a coach in a room and hand out ChatGPT Business seats;
              as of {OPENWORKS.asOf} that runs in {OPENWORKS.cityCount} US cities and{' '}
              <strong className="text-white">not one of them is in Michigan</strong>. Here is the
              difference, straight.
            </p>
          </div>

          <div className="space-y-6 max-w-5xl">
            <div className="hidden md:grid md:grid-cols-[1fr_1.4fr_1.4fr] gap-6 pb-2">
              <span className="text-xs uppercase tracking-wide text-white/40" />
              <span className="text-xs uppercase tracking-wide text-white/40">
                A free workshop and seats
              </span>
              <span className="text-xs uppercase tracking-wide text-neon-purple">
                A done-with-you build
              </span>
            </div>
            {COMPARISON.map((row) => (
              <div
                key={row.question}
                className="grid md:grid-cols-[1fr_1.4fr_1.4fr] gap-3 md:gap-6 border-t border-white/10 pt-6"
              >
                <h3 className="font-semibold">{row.question}</h3>
                <div>
                  <span className="md:hidden block text-xs uppercase tracking-wide text-white/40 mb-1">
                    A free workshop and seats
                  </span>
                  <p className="text-sm text-white/55">{row.workshop}</p>
                </div>
                <div>
                  <span className="md:hidden block text-xs uppercase tracking-wide text-neon-purple mb-1">
                    A done-with-you build
                  </span>
                  <p className="text-sm text-white/80">{row.build}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ⚠️ RENDERED, NOT INFERRED. The page names two companies' products;
              the one thing a reader must not come away believing is that I am
              one of their partners. There is an FAQ entry saying so outright as
              well, because this line is small and that question is expensive. */}
          <p className="mt-10 max-w-3xl text-sm text-white/40">
            {INDEPENDENCE} I mention these programmes because a free workshop is a sensible first
            step and you deserve to know the difference between it and what I sell.{' '}
            <a
              href={OPENWORKS.source}
              className="underline hover:text-neon-purple"
              target="_blank"
              rel="noopener noreferrer"
            >
              Their programme is described here
            </a>
            ; details were read in {OPENWORKS.asOf} and theirs to change.
          </p>
        </div>
      </section>

      {/* ---- what it costs ----------------------------------------------- */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="subheading mb-4">What it costs</p>
            <h2 className="heading-md mb-6">
              The half-hour is free. <span className="text-gradient-neon">The build is a price</span>,
              not a subscription.
            </h2>
            <div className="space-y-4 mb-8">
              <div className="border-t border-white/10 pt-4">
                <div className="font-semibold">{PRICES.opsAutomation.title}</div>
                <div className="text-sm text-white/50">{subtitle(PRICES.opsAutomation)}</div>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="font-semibold">{PRICES.support.title}</div>
                <div className="text-sm text-white/50">{subtitle(PRICES.support)}</div>
              </div>
            </div>
            <p className="text-white/70 mb-8">
              You own what I build and there is no seat count, which is the main structural
              difference between this and anything sold per user per month. Support afterwards is
              optional and never bundled — plenty of builds need none.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">Book the free 30 minutes</Link>
              <Link href="/services" className="btn-secondary">Every published price</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- the cities -------------------------------------------------- */}
      <section id="cities" className="section-padding scroll-mt-24">
        <div className="container-custom">
          <h2 className="heading-lg mb-4 max-w-2xl">Where I work</h2>
          <p className="text-white/60 mb-10 max-w-2xl">
            Michigan, in person. Each page below says what that city&apos;s businesses actually
            do, one thing I would build there, and how far I am from you.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CITIES.map((c) => (
              <Link
                key={c.slug}
                href={`/ai-for-small-business/${c.slug}`}
                className="group block rounded-xl border border-white/10 p-6 hover:border-neon-purple/50 transition-colors"
              >
                <h3 className="font-semibold mb-2 group-hover:text-neon-purple transition-colors">
                  {c.name}
                </h3>
                <p className="text-xs text-white/40 mb-3">{c.area}</p>
                <p className="text-sm text-white/60">{c.useCase.title}</p>
              </Link>
            ))}
          </div>
          <p className="text-sm text-white/40 mt-8 max-w-2xl">
            Not in Michigan? Say so when you get in touch — I have not decided whether to take
            work outside driving distance, and I would rather tell you that than take a deposit
            and find out.
          </p>
        </div>
      </section>

      {/* ---- FAQ, with the schema above --------------------------------- */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h2 className="heading-lg mb-10">Questions I get asked</h2>
            <div className="space-y-8">
              {FAQ.map((f) => (
                <div key={f.q} className="border-t border-white/10 pt-6">
                  <h3 className="text-lg font-semibold mb-3">{f.q}</h3>
                  <p className="text-white/60">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- the two-step close, per CONTENT-STRATEGY.md ----------------- */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-2xl">
            <h2 className="heading-lg mb-6">
              Start with the thing that <span className="text-gradient-neon">costs you nothing</span>
            </h2>
            <p className="text-white/70 mb-8">
              Run the free website check first — thirty seconds, no signup, no email — and you
              will see what a customer on a phone actually experiences. Then book the half-hour,
              where I look at the part a tool cannot see: whether enquiries arrive, whether the
              booking completes, and where people give up.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/website-audit" className="btn-primary">Run the free website check</Link>
              {/* ⚠️ Plain /contact, with NO campaign code. Attributing a pillar-page
                  enquiry to Lansing because Lansing is where I live would be an
                  invented answer to "which page produced this lead", and a wrong
                  attribution is worse than none: it survives in the CRM looking
                  exactly like a real one. Only the city pages carry a code. */}
              <Link href="/contact" className="btn-secondary">
                Book the free 30 minutes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
