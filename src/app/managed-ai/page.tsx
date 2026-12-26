import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import { AUDIT_BOOKING_URL } from '@/lib/business'
import {
  MANAGED_AI_PLANS,
  MANAGED_AI_PUBLISHED_ON,
  MANAGED_AI_SETUP,
  usd,
  type PublishedPlan,
} from '@/lib/published-prices'

/**
 * Managed AI: a one-time setup, then a monthly plan (25 Dec 2026).
 *
 * ⚠️ THE ONE PAGE ON THIS SITE THAT PUBLISHES PRICES. Every other price stays
 * off the site (JD, 13 Dec 2026); these six were published by JD on 25 Dec for
 * the AI-Bookable test, so an assistant asked "what does managed AI cost" has
 * an answer with a booking link beside it. The figures come from
 * lib/published-prices.ts only, and check-no-published-prices.mjs lets them
 * through on this route and nowhere else.
 *
 * ⚠️ A SERVER COMPONENT, AND IT MUST STAY ONE. `'use client'` here would put the
 * figures in a browser chunk, which the guard fails by design.
 *
 * ⚠️ Not published here on purpose: the founding discount, the minimum term and
 * the early-exit fee. Those are contract terms waiting on a lawyer, and a term
 * printed on a public page becomes one before the MSA exists.
 */

const URL = 'https://jaklabs.io/managed-ai'
// Built from the amounts, never typed: check-pricing fails a figure written into a page.
const DESCRIPTION =
  `Managed AI for service businesses: a one-time setup from ${usd(MANAGED_AI_SETUP[0].amount)}, then Keep, Run or `
  + `Department from ${usd(MANAGED_AI_PLANS[0].amount)} a month. Your agents draft, a person approves, and you own every account.`

export const metadata: Metadata = {
  title: 'Managed AI: setup and monthly plans, with prices',
  description: DESCRIPTION,
  alternates: { canonical: '/managed-ai' },
  ...social('managed-ai', {
    type: 'website',
    url: '/managed-ai',
    title: 'Managed AI, priced | JAK Labs',
    description: 'A one-time setup, then a monthly plan that keeps it running.',
  }),
}

const per = (p: PublishedPlan) => (p.cadence === 'monthly' ? `${usd(p.amount)} a month` : `${usd(p.amount)} one-time`)

function offer(p: PublishedPlan) {
  return {
    '@type': 'Offer',
    name: p.name,
    description: p.includes,
    url: URL,
    priceCurrency: 'USD',
    price: String(p.amount),
    ...(p.cadence === 'monthly'
      ? {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: String(p.amount),
            priceCurrency: 'USD',
            unitCode: 'MON',
            unitText: 'month',
            referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
          },
        }
      : {}),
    seller: { '@id': 'https://jaklabs.io/#business' },
  }
}

export default function ManagedAiPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    name: 'Managed AI for service businesses',
    serviceType: 'Managed AI agents and Claude tools: setup, monitoring and monthly improvement',
    description: DESCRIPTION,
    url: URL,
    provider: { '@id': 'https://jaklabs.io/#business' },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: {
      '@type': 'BusinessAudience',
      name: 'Service businesses with 5 to 50 staff: trades, property management and home services',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Managed AI plans',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Operations Audit',
          description: 'A free 30-minute look at your business and what AI can take off your plate.',
          url: AUDIT_BOOKING_URL,
          price: '0',
          priceCurrency: 'USD',
          seller: { '@id': 'https://jaklabs.io/#business' },
        },
        ...MANAGED_AI_SETUP.map(offer),
        ...MANAGED_AI_PLANS.map(offer),
      ],
    },
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jaklabs.io' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://jaklabs.io/services' },
      { '@type': 'ListItem', position: 3, name: 'Managed AI', item: URL },
    ],
  }

  return (
    <div className="fx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />

      <section className="pt-28 pb-16 md:pt-32">
        <div className="container-custom max-w-5xl">
          <h1 className="heading-xl mb-6">
            Managed AI, <span className="text-gradient-neon">with the prices on the page</span>
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            I set up AI agents and Claude tools in your own accounts, then keep them running every month.
            Every plan starts with a one-time setup. You can move up a plan at any time.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={AUDIT_BOOKING_URL} className="btn-primary">
              Book a free Operations Audit
            </Link>
            <a href="#plans" className="btn-secondary whitespace-nowrap">
              See the monthly plans
            </a>
          </div>
        </div>
      </section>

      <section id="setup" className="scroll-mt-24 bg-secondary/30 py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-3">1. The setup, once</h2>
          <p className="mb-10 max-w-2xl text-white/60">
            I map the work to automate, set it up in your own accounts and train your staff.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {MANAGED_AI_SETUP.map((p) => (
              <article key={p.id} className="flex flex-col rounded-3xl border border-white/10 bg-background/60 p-7">
                <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3 text-3xl font-bold text-white">{usd(p.amount)}</p>
                <p className="text-sm text-white/45">one-time</p>
                <p className="mt-4 leading-relaxed text-white/70">{p.includes}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="scroll-mt-24 py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-3">2. A monthly plan, ongoing</h2>
          <p className="mb-10 max-w-2xl text-white/60">
            Models and apps change constantly. The monthly plan is what keeps your setup working.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {MANAGED_AI_PLANS.map((p) => (
              <article key={p.id} className="flex flex-col rounded-3xl border border-white/10 bg-secondary/30 p-7">
                <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3 text-3xl font-bold text-white">{usd(p.amount)}</p>
                <p className="text-sm text-white/45">per month · ongoing</p>
                <p className="mt-4 leading-relaxed text-white/70">{p.includes}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-white">You own the accounts</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              Your Claude seats, any API usage and the apps the agents connect to are billed to you directly,
              not through me. If you ever leave, nothing is stranded.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-white">Agents draft, a person approves</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              On every plan, a named person at your business approves anything that reaches a customer or
              moves money. The agents propose; they do not act on their own.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-3xl text-center">
          <h2 className="heading-lg mb-4">Start with the free audit</h2>
          <p className="mx-auto mb-8 max-w-xl text-white/65">
            Thirty minutes, no signup. I tell you which plan fits, or whether AI is worth doing for you at all.
          </p>
          <p className="mx-auto mb-8 max-w-xl text-white/55">
            Want customers’ AI assistants to book you?{' '}
            <Link href="/ai-booking" className="text-neon-purple hover:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple">
              That runs on these plans too
            </Link>
            .
          </p>
          <Link href={AUDIT_BOOKING_URL} className="btn-primary">
            Book a free Operations Audit
          </Link>
          <p className="mt-6 text-sm text-white/40">
            Prices as of {MANAGED_AI_PUBLISHED_ON}: {[...MANAGED_AI_SETUP, ...MANAGED_AI_PLANS].map(per).join(' · ')}.
          </p>
        </div>
      </section>
    </div>
  )
}
