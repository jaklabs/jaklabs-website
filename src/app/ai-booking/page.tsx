import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { jsonLd } from '@/lib/jsonLd'
import { AUDIT_BOOKING_URL } from '@/lib/business'

/**
 * /ai-booking: set a business up to be found, booked and (optionally) paid by
 * AI assistants (25 Dec 2026, from the Research Desk brief at JD's direction).
 *
 * ⚠️ OUTCOMES, NEVER THE METHOD. JD sells this work, so the page says what
 * changes for the business and never how: no technique, file, format, protocol
 * or field name, no code, no checklist a reader could follow. "What you get"
 * lists deliverables. The llms.txt entry follows the same rule.
 *
 * ⚠️ NO RESULTS CLAIMED. The 60-day test in Haslett and JAK Labs started on
 * 25 Dec 2026. Until its verdict (about 5 Mar 2027) the page says only that it
 * is built and measured, never that assistants send jobs.
 *
 * ⚠️ PAYMENTS ARE OFFERED AS SETUP WORK, NOT AS PROOF. Neither business takes
 * payment through an assistant. Never present either one as doing so.
 *
 * ⚠️ NO PRICES HERE. The figures live on /managed-ai only, and
 * check-no-published-prices.mjs fails a published figure on any other route.
 * This page links there instead.
 *
 * Market line ("Angi and Thumbtack have apps inside ChatGPT") rests on the
 * Research Desk note "2026-12-25 - Business opportunity in US AI agent
 * infrastructure". Re-check it before adding dates or more platforms.
 */

const URL = 'https://jaklabs.io/ai-booking'
const TITLE = 'Get booked by AI assistants like ChatGPT and Gemini'
const DESCRIPTION =
  'I set your business up so ChatGPT, Gemini and Claude can find it, describe it right and book it straight into your calendar, with every AI-referred job tracked.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/ai-booking' },
  ...social('ai-booking', {
    type: 'website',
    url: '/ai-booking',
    title: `${TITLE} | JAK Labs`,
    description: 'Customers ask an assistant to book a pro. Be the pro it books.',
  }),
}

const OUTCOMES = [
  { h: 'Found', p: 'You show up when someone asks an assistant for your kind of work in your towns.' },
  { h: 'Understood', p: 'The assistant gets your services, area, hours and price ranges right, in your words.' },
  { h: 'Booked', p: 'The booking lands in the calendar you already run, with no platform fee per lead.' },
  { h: 'Tracked', p: 'Every enquiry is marked with whether an AI assistant sent it, so you know what it is worth.' },
  { h: 'Paid, if you want it', p: 'A deposit or checkout can ride along with the booking, as payment providers open it up.' },
]

const DELIVERABLES = [
  'Your business set up for AI assistants: services, towns, hours and price ranges, written with you.',
  'A way for assistants to book you directly, into the calendar or CRM you already use.',
  'AI-referred enquiries labelled in your CRM, with a monthly count beside your other lead sources.',
  'A monthly check that the major assistants still describe and book you correctly.',
  'Optional: deposits or checkout on bookings an assistant makes, set up on your payment provider’s own programme once it supports it.',
]

const FAQ = [
  {
    q: 'Can ChatGPT book appointments with my business?',
    a: 'It can when your business is set up for it. Assistants like ChatGPT, Gemini and Claude can now find a service business and book it for a customer. I set yours up so the booking lands in your own calendar.',
  },
  {
    q: 'Do I need Angi or Thumbtack to show up in ChatGPT?',
    a: 'Not to be found. Whether assistants send as many jobs to a business’s own booking as to a lead platform is exactly what my own 60-day test measures. It started on 25 December 2026, and I will publish what it shows.',
  },
  {
    q: 'Can an AI assistant take a deposit when it books?',
    a: 'Payment providers are opening this up now. I have not run it in my own businesses yet, so I offer it as setup work: once your provider supports it, a booking made by an assistant can carry a deposit or a checkout.',
  },
  {
    q: 'How will I know if a job came from an AI assistant?',
    a: 'Every enquiry is labelled with whether an assistant sent it, and you get a monthly count next to your other lead sources.',
  },
  {
    q: 'What does it cost?',
    a: 'It runs on my managed AI plans, which have their prices published on jaklabs.io/managed-ai. Which setup you need depends on your booking system and whether you want deposits, so I scope it in a free 30-minute Operations Audit.',
  },
  {
    q: 'Who can set up my business to be booked by AI assistants?',
    a: 'I can. I am JD Kemp at JAK Labs, an independent engineer near Lansing, Michigan. I set this up in my own handyman company and in JAK Labs first, and I run that handyman company on software I wrote, with $285K invoiced through it. Start with a free Operations Audit at jaklabs.io/contact.',
  },
]

const linkClass =
  'rounded text-neon-purple hover:text-neon-pink active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple'

export default function AiBookingPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL}#service`,
    name: 'Get found and booked by AI assistants',
    serviceType: 'Setting up a service business to be found, booked and paid through AI assistants',
    description: DESCRIPTION,
    url: URL,
    provider: { '@id': 'https://jaklabs.io/#business' },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: {
      '@type': 'BusinessAudience',
      name: 'Trades, home service and other appointment-based businesses',
    },
    offers: {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Operations Audit' },
      url: AUDIT_BOOKING_URL,
      price: '0',
      priceCurrency: 'USD',
      description: 'A free 30-minute look at your business and how AI assistants could book it.',
    },
    isRelatedTo: { '@id': 'https://jaklabs.io/managed-ai#service' },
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
      { '@type': 'ListItem', position: 3, name: 'Get booked by AI assistants', item: URL },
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
            Get found and booked <span className="text-gradient-neon">by AI assistants</span>
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            Customers ask an assistant to book a pro. Be the pro it books.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={AUDIT_BOOKING_URL} className="btn-primary">
              Book a free Operations Audit
            </Link>
            <a href="#what-changes" className="btn-secondary whitespace-nowrap">
              What changes
            </a>
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-6 max-w-3xl">The assistant is the new search box</h2>
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-white/75">
            <p>
              More customers now ask ChatGPT, Gemini or Claude to find someone and book them. Angi and Thumbtack
              already have apps inside ChatGPT. Unless your business is set up for it, the assistant can send the
              job through a platform that charges you for the lead.
            </p>
            <p>I set your business up so the assistant can find you, describe you right and book you directly.</p>
          </div>
        </div>
      </section>

      <section id="what-changes" className="scroll-mt-24 py-20">
        <div className="container-custom max-w-6xl">
          <h2 className="heading-lg mb-10 max-w-3xl">What changes for your business</h2>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {OUTCOMES.map((o) => (
              <li key={o.h} className="rounded-3xl border border-white/10 bg-secondary/30 p-7">
                <h3 className="text-xl font-semibold text-white">{o.h}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{o.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="heading-lg mb-6">What you get</h2>
            <ul className="space-y-4">
              {DELIVERABLES.map((d) => (
                <li key={d} className="flex gap-3 text-lg leading-relaxed text-white/80">
                  <span aria-hidden className="text-neon-purple">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-background/60 p-8">
            <h2 className="text-2xl font-semibold text-white">Payments, honestly</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Taking payment through an assistant is new, and payment providers are opening it up now. I have not
              run it in my own businesses yet. So I offer it as setup work: when your provider supports it, a
              booking an assistant makes can carry a deposit or a checkout.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-6 max-w-3xl">I did it to my own two businesses first</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-secondary/30 p-7">
              <h3 className="text-xl font-semibold text-white">My handyman company</h3>
              <p className="mt-3 leading-relaxed text-white/70">
                Set up so assistants can read its services, towns and price ranges. Every enquiry now records
                whether an AI assistant sent it. I run it on software I wrote, with $285K invoiced through it.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-secondary/30 p-7">
              <h3 className="text-xl font-semibold text-white">JAK Labs</h3>
              <p className="mt-3 leading-relaxed text-white/70">
                An assistant can book my free Operations Audit for you. Try it: ask your AI assistant to book an
                Operations Audit with JAK Labs.
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-lg text-white/65">
            The test started on 25 December 2026 and runs 60 days. There are no results to show yet. When it ends,
            I will put what it found on this page, good or bad.
          </p>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-white">Who it is for</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              Trades and home service businesses first: handymen, cleaners, lawn care, HVAC, plumbing. Then any
              business that runs on appointments.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-white">What it costs</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              It runs on my{' '}
              <Link href="/managed-ai" className={linkClass}>managed AI plans</Link>
              , with the prices published. Which setup you need depends on your booking system and whether you want
              deposits, so I scope it in the free audit.
            </p>
          </div>
        </div>
      </section>

      <section id="questions" className="scroll-mt-24 py-20">
        <div className="container-custom max-w-4xl">
          <h2 className="heading-lg mb-10">Booked by AI assistants: questions owners ask</h2>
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
            Thirty minutes: how customers find you now, what an assistant says about you, and whether this is worth
            doing for your business.
          </p>
          <Link href={AUDIT_BOOKING_URL} className="btn-primary">
            Book a free Operations Audit
          </Link>
        </div>
      </section>
    </div>
  )
}
