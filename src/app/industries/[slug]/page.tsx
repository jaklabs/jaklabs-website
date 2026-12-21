import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { INDUSTRIES, getIndustry, industrySlugs, OFFERS } from '@/lib/industries'
import { social, industryCard } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import {
  AccentBadge, FaqItem, IndustryHero, ProductCard, Reveal, type Accent,
} from '@/components/industries/IndustrySections'
import { BuildStory } from '@/components/industries/IndustryStory'
import ProductShot from '@/components/sections/ProductShot'
import { PRIVACY_NOTE, type ScreenKey } from '@/lib/screens'

/**
 * Screens, by industry and by build, from the system I built for my own handyman
 * company. ⚠️ ONLY WHERE THE SCREEN GENUINELY SHOWS THAT BUILD (see the header
 * of IndustryStory.tsx). A clinic, an insurer, a recruiter or a software team
 * gets none: a trades screenshot on their page would imply a client in their
 * industry, and there is not one. Keyed by build title, so a renamed build in
 * lib/industries.ts loses its screen rather than showing the wrong one.
 */
const HERO_SCREEN: Record<string, ScreenKey> = {
  'home-and-trade-services': 'crmDashboard',
  'real-estate-and-property': 'crewPartnerWorkOrders',
  'logistics-and-field-operations': 'crewTeamDay',
}
const BUILD_SCREEN: Record<string, ScreenKey> = {
  'Work comes in without you': 'crmLeads',
  'The work your software has no name for': 'crewPartnerWorkOrders',
  'Invoicing and getting paid': 'crmInvoices',
  'Maintenance intake that becomes a work order': 'crewWorkOrder',
  'Dispatch and status visibility': 'crewTeamDay',
}

/** One accent per industry, so seven pages built from one template are
 *  tellable apart at a glance — the same argument as one social card per page.
 *  Four colours, seven industries, so two pairs share: the pairs chosen are the
 *  ones least likely to be read side by side. */
const ACCENT_BY_SLUG: Record<string, Accent> = {
  'home-and-trade-services': 'purple',
  'health-wellness-and-beauty': 'pink',
  'financial-and-insurance': 'cyan',
  'real-estate-and-property': 'blue',
  'staffing-and-recruiting': 'purple',
  'logistics-and-field-operations': 'cyan',
  'technology-and-ai-products': 'pink',
}

/**
 * One page per industry, generated from the shared taxonomy.
 *
 * Generated rather than hand-written because the *shape* is the same every time
 * — who this is for, what hurts, what I build, what it costs, the questions
 * they actually ask. The content is not: every string lives in
 * lib/industries.ts and is specific to that industry, because a page whose only
 * difference from its neighbour is the noun is a page that deserves to rank
 * nowhere.
 *
 * Only tiers 1 and 2 are in the data, so only they get built. Adding a tier-3
 * industry here means first having something true to say on it.
 *
 * The FAQ is deliberate GEO work: question-shaped headings with direct answers
 * are the shape retrieval pulls, and FAQPage structured data makes it explicit.
 */

export const dynamicParams = false

export function generateStaticParams() {
  return industrySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params
  const ind = getIndustry(slug)
  if (!ind) return {}

  // Michigan is named in the description rather than the title: it is the
  // geography that matters for these searches, but a title that leads with it
  // reads as small when the work is not all local.
  const description = `${ind.pain} What I build for ${ind.name.toLowerCase()} businesses in `
    + `Michigan and the Midwest, and what it costs.`

  return {
    title: ind.headline,
    description,
    alternates: { canonical: `/industries/${ind.slug}` },
    ...social(industryCard(ind.slug), {
      type: 'website',
      url: `/industries/${ind.slug}`,
      title: `${ind.headline} | JAK Labs`,
      description,
    }),
  }
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const ind = getIndustry(slug)
  if (!ind) notFound()

  const offer = ind.offer ? OFFERS[ind.offer] : null
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug)
  const accent = ACCENT_BY_SLUG[ind.slug] ?? 'purple'
  const heroScreen = HERO_SCREEN[ind.slug]

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ind.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
      />

      <IndustryHero accent={accent}>
        <section className="pt-32 pb-16">
          <div className={`container-custom ${heroScreen ? 'grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]' : ''}`}>
            <div className="max-w-3xl">
              <Link href="/industries" className="subheading mb-4 inline-block hover:text-neon-pink">
                &larr; Industries
              </Link>
              <div className="mb-6">
                <AccentBadge accent={accent}>{ind.name}</AccentBadge>
              </div>
              <Reveal delay={0.05}>
                <h1 className="heading-xl mb-6">{ind.headline}</h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-sm text-white/40 mb-8">{ind.includes}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="text-xl text-white/80">{ind.pain}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-primary">
                    Book the free 30 minutes
                  </Link>
                  <Link href="#what-i-build" className="btn-secondary">
                    What I build for this
                  </Link>
                </div>
              </Reveal>
            </div>
            {heroScreen && (
              <Reveal delay={0.25} className="hidden lg:block">
                <ProductShot screen={heroScreen} priority sizes="(min-width: 1024px) 520px, 90vw" className={heroScreen.startsWith('crew') ? 'mx-auto max-w-[300px]' : ''} />
                <p className="mt-4 text-sm text-white/45">
                  From the system I built for my own handyman company. {PRIVACY_NOTE}
                </p>
              </Reveal>
            )}
          </div>
        </section>
      </IndustryHero>

      {ind.proof && (
        <section className="py-12 bg-secondary/30">
          <div className="container-custom">
            <Reveal className="max-w-3xl border-l-2 border-neon-purple pl-6">
              <p className="text-sm text-white/45 mb-2">
                What I can actually show you
              </p>
              <p className="text-lg text-white/80">{ind.proof}</p>
            </Reveal>
          </div>
        </section>
      )}

      <section id="what-i-build" className="section-padding scroll-mt-24">
        <div className="container-custom">
          <Reveal>
            <h2 className="heading-lg mb-12 max-w-2xl">
              What I build for{' '}
              <span className="text-gradient-neon">{ind.name.toLowerCase()}</span>
            </h2>
          </Reveal>
          <BuildStory
            industry={ind.name}
            builds={ind.builds.map((b) => ({ ...b, screen: BUILD_SCREEN[b.title] ?? null }))}
          />
        </div>
      </section>

      {/* ⚠️ BUILT ALREADY, NOT "SOLUTIONS". Every card here is a thing that
          exists, carrying its own status from lib/products.ts — "running a live
          company today" and "no live tenant yet" are not the same sentence and
          this section is where they would otherwise quietly become one. */}
      {ind.products.length > 0 && (
        <section className="section-padding bg-secondary/20">
          <div className="container-custom">
            <Reveal>
              <p className="subheading mb-4">Already built</p>
              <h2 className="heading-lg mb-4 max-w-2xl">
                Things I would point{' '}
                <span className="text-gradient-neon">you</span> at first
              </h2>
              <p className="mb-12 max-w-2xl text-white/60">
                These exist today. Each one says where it actually stands, because
                &ldquo;built&rdquo; and &ldquo;shipping to customers&rdquo; are different
                claims and you should not have to ask me which one I mean.
              </p>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ind.products.map((pr, i) => (
                <ProductCard key={pr.key} productKey={pr.key} why={pr.why} index={i} accent={accent} />
              ))}
            </div>
          </div>
        </section>
      )}

      {offer && (
        <section className="py-16 bg-secondary/30">
          <div className="container-custom">
            <Reveal className="max-w-3xl">
              <p className="subheading mb-4">Where this usually starts</p>
              <h2 className="heading-md mb-4">
                {offer.name} — <span className="text-gradient-neon">a fixed scope</span>
              </h2>
              <p className="text-white/70 mb-8">
                A fixed scope and a one-time price, quoted after the free Operations Audit
                rather than before it, so we both know whether the build is worth doing before
                either of us commits to it.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary">
                  Book the free audit
                </Link>
                <Link href={offer.href} className="btn-secondary">
                  What&apos;s included
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl">
            <Reveal>
              <h2 className="heading-lg mb-10">Questions I get asked</h2>
            </Reveal>
            <div>
              {ind.faq.map((f, i) => (
                <FaqItem key={f.q} q={f.q} a={f.a} accent={accent} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The ask JD actually wants: not "buy this", but "tell me the thing you
          have been meaning to start". Most of this work arrives that way. */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="heading-lg mb-5">
              Got something of your own in mind?
            </h2>
            <p className="mb-8 text-lg text-white/70">
              Most of what I build started as a half-sentence from an owner about the thing
              they keep meaning to fix. Bring that. Thirty minutes, no charge, no pitch deck
              — and if the answer is a reminder and a template rather than software, I will
              tell you that and we are done.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Book the free 30 minutes
              </Link>
              <Link href="/website-audit" className="btn-secondary">
                Or check your website first
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <p className="subheading mb-6">Not you? Try one of these</p>
          <div className="flex flex-wrap gap-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/industries/${o.slug}`}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/60 hover:border-neon-purple/50 hover:text-white transition-colors"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
