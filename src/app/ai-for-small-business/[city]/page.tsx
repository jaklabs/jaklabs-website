import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { social, cityCard } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import { OFFERS as PRICES, subtitle } from '@/lib/pricing'
import { CITIES, getCity, citySlugs } from '@/lib/ai-smb-cities'
import { cityCampaign } from '@/lib/cities'
import { INDEPENDENCE } from '@/lib/ai-smb'
import { PHONE_E164 } from '@/lib/business'
import { CityAttribution } from '@/components/ai-smb/CityAttribution'

/**
 * One page per Michigan city, generated from lib/ai-smb-cities.ts.
 *
 * ⚠️ THE LAYOUT IS SHARED AND THE WORDS ARE NOT, AND THAT DISTINCTION IS THE
 * WHOLE DESIGN. Google's search-spam policy names near-identical location pages
 * as doorway pages and demotes them — rightly, because a page whose only
 * difference from its neighbour is the city name carries no information. So
 * every sentence a visitor reads comes out of that city's own entry: its
 * business mix, a worked example that could only be written about it, how far I
 * actually am from it, and where the nearest free AI programme is FROM THERE.
 *
 * `scripts/check-cities.mjs` fails the build when two cities' prose converges,
 * because "I will keep them distinct" is an intention with no observable.
 *
 * ⚠️ LocalBusiness IS EMITTED FOR LANSING ONLY. JD is in the Lansing area. A
 * LocalBusiness block for Detroit would be a fabricated location asserted in the
 * one format written specifically for machines to believe, and the fallout is not
 * theoretical — a Google Business Profile in a city you do not operate from gets
 * suspended. Every other city gets a `Service` with `areaServed`, which is true.
 *
 * ⚠️ NO ADDRESS AND NO LOCAL PHONE NUMBER ANYWHERE. There is one published
 * number for JAK Labs and it lives in lib/business.ts.
 */

export const dynamicParams = false

export function generateStaticParams() {
  return citySlugs().map((city) => ({ city }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ city: string }> },
): Promise<Metadata> {
  const { city } = await params
  const c = getCity(city)
  if (!c) return {}

  // Each description is built from that city's OWN first sentences, so no two
  // are alike. A templated description ("AI help for small businesses in X") is
  // the search-result half of the doorway problem: the snippet is what a reader
  // compares, and five identical snippets read as five copies of one page.
  const description = `${c.intro.split('. ').slice(0, 2).join('. ')}. Free 30-minute `
    + `assessment. ${c.name}, Michigan.`

  return {
    title: c.headline,
    description,
    alternates: { canonical: `/ai-for-small-business/${c.slug}` },
    ...social(cityCard(c.slug), {
      type: 'website',
      url: `/ai-for-small-business/${c.slug}`,
      title: `${c.headline} | JAK Labs`,
      description,
    }),
  }
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params
  const c = getCity(city)
  if (!c) notFound()

  const code = cityCampaign(c.slug)
  const contactHref = `/contact?c=${code}`
  const others = CITIES.filter((o) => o.slug !== c.slug)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://jaklabs.io/ai-for-small-business/${c.slug}#service`,
    name: `AI setup and automation for small businesses in ${c.name}`,
    serviceType: 'AI implementation for small business',
    description: c.mix,
    provider: { '@id': 'https://jaklabs.io/#business' },
    areaServed: { '@type': 'City', name: c.name, containedInPlace: { '@type': 'State', name: 'Michigan' } },
    knowsAbout: c.sectors,
    offers: {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: '30-minute assessment' },
      price: '0',
      priceCurrency: 'USD',
    },
  }

  // ⚠️ Lansing only. See the file header. `localBusiness` is a field on the city
  // rather than a comparison against a slug here, so the one place it is TRUE is
  // the place a reader of the data sees it.
  const localBusinessSchema = c.localBusiness
    ? {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': `https://jaklabs.io/ai-for-small-business/${c.slug}#localbusiness`,
        name: 'JAK Labs',
        legalName: 'Jak Development LLC',
        url: `https://jaklabs.io/ai-for-small-business/${c.slug}`,
        telephone: PHONE_E164,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Haslett',
          addressRegion: 'MI',
          addressCountry: 'US',
        },
        areaServed: { '@type': 'City', name: c.name },
        parentOrganization: { '@id': 'https://jaklabs.io/#business' },
      }
    : null

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jaklabs.io' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'AI for small business',
        item: 'https://jaklabs.io/ai-for-small-business',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: c.name,
        item: `https://jaklabs.io/ai-for-small-business/${c.slug}`,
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
      {localBusinessSchema && (
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(localBusinessSchema) }} />
      )}

      <CityAttribution code={code} />

      <section className="pt-32 pb-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <Link
              href="/ai-for-small-business"
              className="subheading mb-4 inline-block hover:text-neon-pink"
            >
              ← AI for small business
            </Link>
            <h1 className="heading-xl mb-6">{c.headline}</h1>
            <p className="text-sm text-white/40 mb-8">{c.area}</p>
            <p className="text-xl text-white/80">{c.intro}</p>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link href={contactHref} className="btn-primary">
                Book the free 30 minutes
              </Link>
              <Link href="/website-audit" className="btn-secondary">
                Run the free website check
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- what this city's businesses actually do --------------------- */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h2 className="heading-md mb-6">What {c.name} runs on</h2>
            <p className="text-white/70 mb-8">{c.mix}</p>
            <div className="flex flex-wrap gap-3">
              {c.sectors.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/60"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- one worked example, specific to here ------------------------ */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="subheading mb-4">What I would build here</p>
            <h2 className="heading-md mb-6">{c.useCase.title}</h2>
            <p className="text-white/70">{c.useCase.detail}</p>
          </div>
        </div>
      </section>

      {/* ---- how delivery honestly works -------------------------------- */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-10 max-w-5xl">
            <div className="border-l-2 border-neon-purple pl-6">
              <p className="text-xs uppercase tracking-wide text-white/40 mb-2">
                How I deliver in {c.name}
              </p>
              <p className="text-white/80">{c.delivery}</p>
            </div>
            <div className="border-l-2 border-white/15 pl-6">
              <p className="text-xs uppercase tracking-wide text-white/40 mb-2">
                The free programmes, from here
              </p>
              <p className="text-white/70">{c.nearestProgram}</p>
              <p className="text-xs text-white/30 mt-3">{INDEPENDENCE}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- price, from the one source --------------------------------- */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="subheading mb-4">What it costs</p>
            <h2 className="heading-md mb-6">
              Free to find out, then a{' '}
              <span className="text-gradient-neon">published price</span>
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
              You own what I build, and there is no per-seat fee for it.{' '}
              <Link href="/ai-for-small-business" className="text-neon-purple hover:text-neon-pink">
                How the engagement works
              </Link>{' '}
              ·{' '}
              <Link href="/services" className="text-neon-purple hover:text-neon-pink">
                every published price
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ---- the city's own questions ----------------------------------- */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h2 className="heading-lg mb-10">{c.name} questions</h2>
            <div className="space-y-8">
              {c.faq.map((f) => (
                <div key={f.q} className="border-t border-white/10 pt-6">
                  <h3 className="text-lg font-semibold mb-3">{f.q}</h3>
                  <p className="text-white/60">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-2xl mb-10">
            <h2 className="heading-lg mb-6">
              Half an hour, <span className="text-gradient-neon">free</span>, on your real numbers
            </h2>
            <p className="text-white/70 mb-8">
              Tell me what is slow, manual or getting dropped in {c.name}. If the answer is that
              you do not need me, that is the answer you will get — it is the one I give most
              often, and it is why the half-hour is free.
            </p>
            <Link href={contactHref} className="btn-primary">
              Book the free 30 minutes
            </Link>
          </div>
          <p className="subheading mb-4">Somewhere else in Michigan?</p>
          <div className="flex flex-wrap gap-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/ai-for-small-business/${o.slug}`}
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
