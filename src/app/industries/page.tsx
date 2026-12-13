import type { Metadata } from 'next'
import Link from 'next/link'
import { INDUSTRIES, ALSO_SERVED, OFFERS } from '@/lib/industries'
import { PRODUCTS } from '@/lib/products'
import { social } from '@/lib/social'
import { HubCard, Reveal, type Accent } from '@/components/industries/IndustrySections'

/** Mirrors ACCENT_BY_SLUG on the industry page, so a card on the hub and the
 *  page it opens are the same colour. Two places, one short map — a shared
 *  constant would have to live in lib/industries.ts and drag a client-component
 *  type into the data layer. */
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
 * The industries hub.
 *
 * The footer has linked to /industries/* since before I got here and every one
 * of those links 404'd — eight dead links on every page of the site. This is
 * the page they should have pointed at.
 *
 * Ordered by tier, and the tiers are visible rather than hidden: the two with a
 * real case study lead, the five with an offer and a live target list follow,
 * and the rest are listed honestly as "I work here too" without a page
 * pretending to experience that has not happened.
 */

export const metadata: Metadata = {
  title: 'Industries I Build For',
  description:
    'Home services and trades, health and wellness, insurance and accounting, property '
    + 'management, staffing, logistics, and software teams shipping AI. What I build for each, '
    + 'and what it costs.',
  alternates: { canonical: '/industries' },
  ...social('industries', {
    type: 'website',
    url: '/industries',
    title: 'Industries I Build For | JAK Labs',
    description: 'What I build for each kind of business, and what it costs.',
  }),
}

export default function IndustriesPage() {
  const proven = INDUSTRIES.filter((i) => i.tier === 1)
  const active = INDUSTRIES.filter((i) => i.tier === 2)

  return (
    <>
      <section className="pt-32 pb-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="subheading mb-4">Industries</p>
            <h1 className="heading-xl mb-8">
              Different businesses,{' '}
              <span className="text-gradient-neon">the same three problems</span>
            </h1>
            <div className="space-y-4 text-lg text-white/70">
              <p>
                Getting work in, running the work, and getting paid. Nearly every business I build
                for is stuck on one of those three, and the reason it feels unique is that the
                paperwork around it is different every time.
              </p>
              <p>
                What actually changes by industry is which one hurts most, and what the documents
                are called. Find yours below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tier 1 — a case study exists. */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <p className="subheading mb-8">Where I have shipped and can show you</p>
          <div className="grid md:grid-cols-2 gap-8">
            {proven.map((ind, i) => (
              <HubCard
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                name={ind.name}
                includes={ind.includes}
                pain={ind.pain}
                proof={ind.proof}
                products={ind.products.map((pr) => PRODUCTS[pr.key].name)}
                accent={ACCENT_BY_SLUG[ind.slug] ?? 'purple'}
                index={i}
                featured
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tier 2 — an offer and a list, no case study yet. */}
      <section className="section-padding">
        <div className="container-custom">
          <p className="subheading mb-2">Where the work is document-heavy</p>
          <p className="text-white/50 mb-8 max-w-2xl">
            These businesses all share one shape: a queue of documents or enquiries that a person
            currently reads one at a time.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {active.map((ind, i) => (
              <HubCard
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                name={ind.name}
                includes={ind.includes}
                pain={ind.pain}
                products={ind.products.map((pr) => PRODUCTS[pr.key].name)}
                offerLine={ind.offer ? `${OFFERS[ind.offer].name} · fixed scope, quoted after the free audit` : undefined}
                accent={ACCENT_BY_SLUG[ind.slug] ?? 'purple'}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Everything else, said honestly rather than given a thin page. */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h2 className="heading-md mb-4">And the ones without a page yet</h2>
            <p className="text-white/70 mb-6">
              I build for these too. They do not have their own page because I would rather not
              write one that implies experience I have not had — the three problems are the same,
              so the conversation is worth having anyway.
            </p>
            <div className="flex flex-wrap gap-3">
              {ALSO_SERVED.map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/60"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-2xl">
            <h2 className="heading-lg mb-6">
              Not sure which one <span className="text-gradient-neon">you are</span>?
            </h2>
            <p className="text-white/70 mb-8">
              Run the free website audit. It takes about a minute, works for any kind of business,
              and tells you what a customer on a phone actually experiences — which is usually
              where the conversation should start.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/website-audit" className="btn-primary">
                Run the free audit
              </Link>
              <Link href="/services" className="btn-secondary">
                See everything I build
              </Link>
            </div>
            {/* The other axis. This page sorts by what a business DOES; the
                AI pages sort by where it is and what it wants built. A visitor
                who did not find themselves in a vertical above is better served
                by the city page for their town than by a category that nearly
                fits. */}
            <p className="text-sm text-white/40 mt-8">
              Looking for AI specifically, rather than a category?{' '}
              <Link
                href="/ai-for-small-business"
                className="text-neon-purple hover:text-neon-pink"
              >
                AI for small business
              </Link>{' '}
              covers what I actually build, and there is a page for each Michigan city I
              work in.
            </p>
          </div>

          <Reveal className="mt-16 rounded-2xl border border-white/10 bg-secondary/40 p-8 md:p-10">
            <h2 className="heading-md mb-4">Or just bring me the idea</h2>
            <p className="mb-8 max-w-2xl text-white/70">
              You do not have to fit a category to book the half hour. Most of what I build
              started as an owner describing the one thing they keep meaning to fix. Bring
              that — and if the answer turns out to be a reminder and a template rather than
              software, I will tell you so and we are done.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Book the free 30 minutes
              </Link>
              <Link href="/work" className="btn-secondary">
                See what I have shipped
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
