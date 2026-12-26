import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import { AUDIT_BOOKING_URL } from '@/lib/business'

/**
 * /operations-software: the operations layer, sold to the shop owner (26 Dec
 * 2026, JD's call, from claude-main's deep dive "Building Our Own ERP vs
 * NetSuite", option (c): sell the operations layer, leave the books in
 * QuickBooks or Xero).
 *
 * Two buyers, one page: (a) shops outgrowing Jobber or Housecall Pro, put off
 * ServiceTitan, or running on spreadsheets; (b) owners whose books live in
 * QuickBooks or Xero and whose accountant wants them left there. The second is
 * the selling point: nobody is asked to change their books.
 *
 * Not /ops-platform. That page sells the codebase as an asset to a multi-shop
 * operator. This one sells a build to a local owner.
 *
 * ⚠️ NEVER CALL THIS AN ERP, and never say I replaced NetSuite or any ERP. I
 * replaced my own company's operations software and kept QuickBooks as the
 * books. The FAQ says so on purpose, because the question gets asked.
 *
 * ⚠️ NO PRICES. check-no-published-prices.mjs fails a figure on any route but
 * /managed-ai. A build is scoped and priced after the free audit.
 *
 * ⚠️ NO AFFILIATION IMPLIED. Jobber, Housecall Pro, ServiceTitan, QuickBooks
 * and Xero are named only as software the customer already uses, and the FAQ
 * says JAK Labs is not affiliated with any of them.
 *
 * Figures are register-backed (jak-labs/content-engine/facts.toml):
 *   $285K invoiced ... haslett-invoiced
 *   $269K collected .. haslett-collected
 *   439 jobs ......... haslett-jobs
 */

const URL = 'https://jaklabs.io/operations-software'
const TITLE = 'Custom operations software for trades and home service shops'
const DESCRIPTION =
  'I build the software your shop runs on: requests, quotes, scheduling, a crew app and job costing, synced to QuickBooks or Xero so your books stay where they are.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/operations-software' },
  ...social('operations-software', {
    type: 'website',
    url: '/operations-software',
    title: `${TITLE} | JAK Labs`,
    description: 'Software that fits your shop. Your books stay in QuickBooks or Xero.',
  }),
}

const WHO = [
  {
    h: 'Outgrowing Jobber or Housecall Pro',
    p: 'The app got you started. Now there is a spreadsheet beside it, reports you rebuild by hand, and steps everyone works around.',
  },
  {
    h: 'Looked at ServiceTitan and walked away',
    p: 'You want that depth, without a system built for a much bigger company than yours.',
  },
  {
    h: 'Still running on spreadsheets',
    p: 'Jobs live in texts, a whiteboard and somebody’s memory, and nothing ties the quote to the invoice.',
  },
  {
    h: 'Books in QuickBooks or Xero',
    p: 'Your accountant knows them and wants them left alone. Good. I do not touch the ledger.',
  },
]

const BUILD = [
  'Requests and leads coming into one place, from your website, phone and lead services.',
  'Quotes that follow up on their own, and turn into jobs when the customer says yes.',
  'Scheduling and dispatch that match how your crew actually works.',
  'A crew app for the truck: the job, photos, checklists and notes.',
  'Job costing, so you can see what each job really made.',
  'Invoices and payments synced to QuickBooks or Xero, so the books stay where your accountant wants them.',
  'Checks that catch the costly mistakes: work done and never billed, a job billed twice.',
]

const STEPS = [
  { h: 'Free Operations Audit', p: 'Thirty minutes on how work moves through your shop now and where it leaks.' },
  { h: 'A written scope', p: 'What I will build, in what order, and a fixed price, before any work starts.' },
  { h: 'Built in stages', p: 'Each piece runs alongside what you have until it has proven itself. No big switch-over day.' },
  { h: 'Kept running', p: 'Your data stays yours. I keep the system working and improving as the shop changes.' },
]

const FAQ = [
  {
    q: 'Do I have to change my accounting software?',
    a: 'No. Your books stay in QuickBooks or Xero. The software I build sends invoices and payments there, so your accountant keeps working in the system they already know.',
  },
  {
    q: 'Is this an ERP or a NetSuite replacement?',
    a: 'No. I build the operations side: requests, quotes, scheduling, the crew app, job costing and invoicing. The accounting stays in QuickBooks or Xero, on purpose. That is how my own company runs.',
  },
  {
    q: 'Can I keep Jobber or Housecall Pro and just fix what is missing?',
    a: 'Often, yes. If your field service software mostly works, I can build the missing features onto it instead of replacing it. See AI and custom features for Jobber, Housecall Pro and ServiceTitan at jaklabs.io/connect-ai.',
  },
  {
    q: 'What happens to my customers and job history?',
    a: 'I bring them over from the exports your current software gives you, and check them before anything switches. The new system runs alongside the old one until you are happy with it.',
  },
  {
    q: 'What does custom operations software cost?',
    a: 'It depends on what your shop needs, so every build is scoped and priced in writing after a free 30-minute Operations Audit, before any work starts.',
  },
  {
    q: 'Who builds it?',
    a: 'I do. I am JD Kemp at JAK Labs, an independent engineer near Lansing, Michigan. My handyman company runs on software I wrote: $285K invoiced through it and 439 jobs carried end to end, with the books in QuickBooks.',
  },
  {
    q: 'Are you affiliated with Jobber, Housecall Pro, ServiceTitan, QuickBooks or Xero?',
    a: 'No. JAK Labs is not affiliated with any of them. I name them because they are the software my customers already use.',
  },
]

const linkClass =
  'rounded text-neon-purple hover:text-neon-pink active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple'

export default function OperationsSoftwarePage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    name: 'Custom operations software for trades and home service businesses',
    serviceType: 'Custom operations software: CRM, scheduling, field app and job costing, synced to QuickBooks or Xero',
    description: DESCRIPTION,
    url: URL,
    provider: { '@id': 'https://jaklabs.io/#business' },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: {
      '@type': 'BusinessAudience',
      name: 'Trades and home service businesses that keep their books in QuickBooks or Xero',
    },
    offers: {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Operations Audit' },
      url: AUDIT_BOOKING_URL,
      price: '0',
      priceCurrency: 'USD',
      description: 'A free 30-minute look at how work moves through your shop and what to build.',
    },
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jaklabs.io' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://jaklabs.io/services' },
      { '@type': 'ListItem', position: 3, name: 'Operations software', item: URL },
    ],
  }

  return (
    <div className="fx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />

      <section className="pt-28 pb-16 md:pt-32">
        <div className="container-custom max-w-5xl">
          <h1 className="heading-xl mb-6">
            Software that fits your shop. <span className="text-gradient-neon">Your books stay put.</span>
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            I build the system your work runs through. Your accountant keeps the books in QuickBooks or Xero.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={AUDIT_BOOKING_URL} className="btn-primary">
              Book a free Operations Audit
            </Link>
            <a href="#who" className="btn-secondary whitespace-nowrap">
              Is this you?
            </a>
          </div>
        </div>
      </section>

      <section id="who" className="scroll-mt-24 bg-secondary/30 py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-10 max-w-3xl">Who I build it for</h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {WHO.map((w) => (
              <li key={w.h} className="rounded-3xl border border-white/10 bg-background/60 p-7">
                <h3 className="text-xl font-semibold text-white">{w.h}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{w.p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-6 max-w-3xl">Your books stay where they are</h2>
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-white/75">
            <p>
              Most shops do not suffer from their accounting software. They suffer from everything before it: the
              request that got lost, the quote nobody followed up, the job that was done and never billed.
            </p>
            <p>
              That is the part I build. Invoices and payments flow into QuickBooks or Xero, so your accountant keeps
              the ledger they already trust, and nobody has to learn new books.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="heading-lg mb-6">What I build</h2>
            <ul className="space-y-4">
              {BUILD.map((b) => (
                <li key={b} className="flex gap-3 text-lg leading-relaxed text-white/80">
                  <span aria-hidden className="text-neon-purple">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start rounded-3xl border border-white/10 bg-background/60 p-8">
            <h2 className="text-2xl font-semibold text-white">Keep what already works</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Not every shop needs a new system. If your field service software mostly works, I can build the missing
              features onto it instead. See{' '}
              <Link href="/connect-ai" className={linkClass}>custom features for Jobber, Housecall Pro and ServiceTitan</Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-6 max-w-3xl">I run my own company on it</h2>
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-white/75">
            <p>
              My handyman company runs on a CRM and crew app I wrote. It has invoiced $285K, collected $269K and
              carried 439 jobs from request to payment. The books are still in QuickBooks, on purpose.
            </p>
            <p>
              So the software you would get is not a demo. It is what I use every day, fitted to your shop.{' '}
              <Link href="/work" className={linkClass}>See the work</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-10 max-w-3xl">How it works</h2>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.h} className="rounded-3xl border border-white/10 bg-background/60 p-7">
                <h3 className="text-xl font-semibold text-white">{s.h}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{s.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="questions" className="scroll-mt-24 py-20">
        <div className="container-custom max-w-4xl">
          <h2 className="heading-lg mb-10">Operations software: questions owners ask</h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQ.map((q) => (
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
        <div className="container-custom max-w-3xl text-center">
          <h2 className="heading-lg mb-5">Start with the free audit</h2>
          <p className="mx-auto mb-9 max-w-xl text-lg text-white/65">
            Thirty minutes: how work moves through your shop, where it leaks, and whether your own software is worth
            building.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href={AUDIT_BOOKING_URL} className="btn-primary">
              Book a free Operations Audit
            </Link>
            <Link href="/contact" className="btn-secondary">
              Send me a message
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
