import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { AskYourCrm } from '@/components/connect/AskYourCrm'

/**
 * Connect AI to the field-service software a business already runs (24 Dec 2026).
 *
 * WHO THIS IS FOR: a trades or service owner on Jobber, Housecall Pro or
 * ServiceTitan who wants Claude or ChatGPT working on their own data, and will
 * not replace the platform to get it. Sold as a service (setup, their rules,
 * kept current), never as a connector product: Jobber already ships its own.
 *
 * ⚠️ THE PLATFORM FACTS ARE DATED. Checked 24 Dec 2026 against Jobber's help
 * center (Connect Jobber to Claude and ChatGPT), Housecall Pro's API overview and
 * pricing page, and ServiceTitan's API terms and developer portal guide. They
 * change; the page says when they were checked, and re-check before editing.
 *
 * ⚠️ NO PRICES (JD, 13 Dec 2026). Figures only from the facts register.
 */

export const metadata: Metadata = {
  title: 'AI for Jobber, Housecall Pro and ServiceTitan',
  description:
    'Keep the field-service software you run. I connect Claude and ChatGPT to Jobber, Housecall Pro '
    + 'or ServiceTitan, set it up around how you work, and keep it working as they change.',
  alternates: { canonical: '/connect-ai' },
  ...social('services', {
    type: 'website',
    url: '/connect-ai',
    title: 'AI for Jobber, Housecall Pro and ServiceTitan | JAK Labs',
    description: 'Keep your software. Put AI to work on it.',
  }),
}

type Platform = {
  id: string
  name: string
  today: string
  limits: string
  mine: string
}

const PLATFORMS: Platform[] = [
  {
    id: 'jobber',
    name: 'Jobber',
    today:
      'An official connector for Claude and ChatGPT, since September. Any owner or admin can switch it on. '
      + 'It looks up clients, requests, quotes, jobs and invoices, adds clients and requests, and creates quotes.',
    limits: 'It cannot create jobs or invoices, or change the schedule.',
    mine:
      'I set the connector up around how you quote and follow up. Where it stops, I build a private '
      + 'integration for your account on Jobber’s developer API.',
  },
  {
    id: 'housecall-pro',
    name: 'Housecall Pro',
    today: 'No official AI connector. The API is open only on the top plan, MAX.',
    limits: 'On the lower plans there is no door to build through.',
    mine:
      'On MAX, I connect Claude or ChatGPT to your account through the API. Below MAX, I tell you honestly '
      + 'whether the upgrade is worth it for what you want done.',
  },
  {
    id: 'servicetitan',
    name: 'ServiceTitan',
    today:
      'An AI connector was announced in October and had not been documented when I checked. A developer can '
      + 'build a custom app for one company through ServiceTitan’s developer portal.',
    limits: 'Anything offered to more than one company needs ServiceTitan’s written approval.',
    mine: 'I build a custom app for your company only, inside the integration paths ServiceTitan allows.',
  },
]

const SETUP = [
  {
    title: 'Your rules, not the defaults',
    body: 'How you price a job, which quotes get chased and when, who hears about what. Written into the setup, so the assistant answers the way you would.',
  },
  {
    title: 'The follow-ups nobody gets to',
    body: 'Quotes sitting unapproved, invoices going late, requests nobody answered. The work that slips in a busy week.',
  },
  {
    title: 'Kept current',
    body: 'These platforms and AI tools change every month. I keep your setup working as they do, so you never own a connection that quietly broke.',
  },
]

export default function ConnectAiPage() {
  return (
    <div className="fx-page">
      <section className="pt-32 pb-16">
        <div className="container-custom grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h1 className="heading-xl mb-6">
              Keep your software. <span className="text-gradient-neon">Put AI to work on it.</span>
            </h1>
            <p className="max-w-xl text-lg text-white/70">
              I connect Claude and ChatGPT to Jobber, Housecall Pro or ServiceTitan.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Book a free Operations Audit
              </Link>
              <a href="#platforms" className="btn-secondary">
                See each platform
              </a>
            </div>
          </div>
          <AskYourCrm />
        </div>
      </section>

      <section id="platforms" className="scroll-mt-24 bg-secondary/30 py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-4 max-w-3xl">What each platform lets you build</h2>
          <p className="mb-10 max-w-2xl text-white/65">Checked 24 December 2026. They change, so I check again before I build.</p>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {PLATFORMS.map((p) => (
              <li
                key={p.id}
                id={p.id}
                className="grid scroll-mt-24 gap-x-10 gap-y-4 py-8 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_minmax(0,1fr)]"
              >
                <p className="text-xl font-semibold text-white">{p.name}</p>
                <div>
                  <p className="text-sm text-white/45">Today</p>
                  <p className="mt-1 leading-relaxed text-white/75">{p.today}</p>
                  <p className="mt-3 leading-relaxed text-amber-200/80">{p.limits}</p>
                </div>
                <div>
                  <p className="text-sm text-white/45">What I do</p>
                  <p className="mt-1 leading-relaxed text-white/85">{p.mine}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-10 max-w-3xl">What I set up</h2>
          <ol className="grid gap-10 md:grid-cols-3">
            {SETUP.map((s, i) => (
              <li key={s.title}>
                <p className="text-5xl font-semibold text-neon-purple/70">{i + 1}</p>
                <p className="mt-3 text-lg font-semibold text-white">{s.title}</p>
                <p className="mt-2 leading-relaxed text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-6 max-w-3xl">Why me</h2>
          <p className="max-w-3xl text-2xl leading-snug text-white/90">
            I run a handyman company on software I wrote: $285K invoiced through it.
          </p>
          <p className="mt-5 max-w-3xl text-lg text-white/65">
            I know what a quote that never gets chased costs, because I have lost them. If you would rather
            build your own system than connect to one, I do that too.{' '}
            <Link href="/work" className="rounded text-neon-purple hover:text-neon-pink active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple">
              See the work
            </Link>
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-md mb-4">Start with what you run today</h2>
          <p className="mb-8 max-w-2xl text-white/65">
            In a free 30-minute Operations Audit I look at your platform and your plan, and tell you what AI can
            do on it, what it cannot, and whether it is worth doing.
          </p>
          <Link href="/contact" className="btn-primary">
            Book a free Operations Audit
          </Link>
        </div>
      </section>
    </div>
  )
}
