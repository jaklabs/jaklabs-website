import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { social } from '@/lib/social'
import { BuildStory, type StoryBuild } from '@/components/industries/IndustryStory'
import ProductShot from '@/components/sections/ProductShot'
import { MORRELL_NOTE, PRIVACY_NOTE, VERDIKT_NOTE } from '@/lib/screens'

/**
 * One Haslett job, start to finish, on the real screens (added 20 Dec 2026).
 * Every screen has had its customer data replaced; see lib/screens.ts. The
 * copy describes what each screen does, never a figure read off it, because the
 * figures in the screenshots are changed too.
 */
const JOURNEY: StoryBuild[] = [
  {
    title: 'An enquiry becomes a lead',
    detail: 'Website, email, phone and marketplace leads land in one queue, sorted by whose move it is and how long they have waited. Nobody has to remember who is owed a call.',
    screen: 'crmLeads',
  },
  {
    title: 'The work lands on a phone',
    detail: 'A work order arrives with the address, the access instructions and the scope already attached, so the tech walks in knowing what the job is.',
    screen: 'crewWorkOrder',
  },
  {
    title: 'The tech closes it out on site',
    detail: 'What was done, the materials, the receipt and the hours, entered before leaving the driveway. That close-out is what the invoice is built from, so nothing is retyped.',
    screen: 'crewCloseout',
  },
  {
    title: 'The invoice goes out, and what is owed stays visible',
    detail: 'Invoices are read live from QuickBooks and aged by how late they are. Work a customer paid for and is still owed is tracked just as hard.',
    screen: 'crmInvoices',
  },
  {
    title: 'The owner sees how the machine is running',
    detail: 'A score recomputed every night from the things that have already gone wrong here: work never invoiced, jobs with no date, reviews never asked for.',
    screen: 'crmOperatingScore',
  },
]

// Morrell, after JAK Showcase (22 Dec 2026). What it does, never how it was
// captured. ⚠️ Donations are NOT live: say so wherever giving appears.
const MORRELL_JOURNEY: StoryBuild[] = [
  {
    title: 'A message from the website cannot get lost',
    detail: 'The contact and volunteer forms feed straight into the CRM, sorted oldest unanswered first, so the message at the top is the one being forgotten, not the newest.',
    screen: 'morrellEnquiries',
  },
  {
    title: 'Nobody is placed before a background check clears',
    detail: 'A volunteer who asks to work with children or with women in re-entry is blocked until their check comes back. The rule lives in the software, not in somebody’s memory.',
    screen: 'morrellVolunteers',
  },
  {
    title: 'Board decisions are signed, and every signature is tracked',
    detail: 'Resolutions go out for e-signature and the CRM shows who has signed. A written consent needs every director, so one missing name is visible.',
    screen: 'morrellSignatures',
  },
  {
    title: 'Giving, honest about where it stands',
    detail: 'Donors and gifts, with anonymous gifts never merged. Donations are not live yet: the donate page still runs on Stripe test keys, and the CRM says so on its own screen.',
    screen: 'morrellGiving',
  },
]

/**
 * Work — the sites and systems I have actually built and still run.
 *
 * ⚠️⚠️ THIS IS NOT A CLIENT PAGE, AND IT MUST NEVER BECOME ONE.
 *
 * JAK Labs has zero active clients and zero booked revenue. The "first paying
 * client 2026-08-12" claim was never true and was retired on 2026-09-07; the one
 * deal that got close (Becoming Wellness) is CHURNED — never signed, never
 * invoiced. A page that lists these two as clients would be the same class of
 * invention as the "150+ Projects Delivered" and "98% Client Satisfaction" that
 * used to sit on the home page, and it is the most expensive possible thing to
 * be caught in on a site whose entire argument is that every claim is checkable.
 *
 * So each entry states the relationship plainly:
 *
 *   Haslett Handyman   — BUILT BY JAK LABS, and also owned by me. Both halves
 *                        are true, and the BUILD is the half that belongs on a
 *                        work page: JAK Labs did the development, the
 *                        infrastructure and the ongoing IT, exactly as it would
 *                        for anyone else. Ownership is disclosed rather than led
 *                        with — it is a fact about the commercial relationship,
 *                        not about who wrote the software, and leading with it
 *                        gave away credit for a build JAK Labs did end to end.
 *   Morrell Ministries — a real 501(c)(3) I built and maintain the site for.
 *                        A forward-deployed engagement, NOT a paid engagement.
 *   Verdikt            — my own product: a trading journal for other traders.
 *
 * ⚠️ VERDIKT: NO USAGE OR PERFORMANCE CLAIM. It is new and has no real user
 * population, so nothing here says traders use it, or that it improves anyone's
 * trading. Describe what it does. Every screenshot is SAMPLE DATA and keeps the
 * app's band in frame. Never call it TradeMaster (a competitor's trademark), and
 * never connect it to the trading bots (wound down; no shared code or data).
 *
 * ⚠️ MORRELL: DO NOT WRITE "LIVE DONATIONS" HERE.
 * As of 2026-09-20 the production bundle still carries a Stripe `pk_test_` key,
 * and the checkout is EmbeddedCheckout, which mounts client-side against that
 * publishable key. A test key in production cannot take a real card. The repo's
 * own STATUS.md still lists this as an open red item. Describing the donate flow
 * as working would be a false claim about someone else's money.
 *
 * ⚠️ WHY THE OUTBOUND LINKS ARE SHAPED THE WAY THEY ARE.
 * Google's spam policy defines link spam as links created "primarily for the
 * purpose of manipulating search rankings", and names "partner pages exclusively
 * for the sake of cross-linking". This page is the opposite of that by
 * construction: it exists to describe the work, the links are editorial and
 * carry the organisation's own name as the anchor, and there is no exchange
 * behind any of them. Three rules follow, and they are cheap to keep:
 *
 *   · Anchor text is the ORGANISATION'S NAME, never a keyword phrase.
 *   · rel="noopener" only — NOT noreferrer. Stripping the Referer would make
 *     every referral land in their analytics as direct traffic, which throws
 *     away the one measurable benefit of the link.
 *   · No nofollow. These are not paid or sponsored placements; they are a
 *     description of work, and marking them sponsored would be inaccurate.
 *
 * One mechanical caveat, which is about the link graph and NOT about the copy:
 * hasletthandyman.info and jaklabs.io share an owner, and Google infers that from
 * registrar, host and analytics footprints — not from any sentence on this page.
 * So disclosing it costs no ranking value, and hiding it would gain none. What it
 * does mean is that the Morrell link is the genuinely independent one, and the
 * Haslett pair is a build credit between two properties. Keep the anchors as
 * brand names in both directions and that stays well inside editorial use.
 */

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Work JAK Labs built end to end: Haslett Handyman, a Michigan service business running on '
    + 'software written for it, Morrell Ministries, a 501(c)(3) whose site I build and maintain, '
    + 'and Verdikt, my own trading journal.',
  alternates: { canonical: '/work' },
  ...social('work', {
    type: 'website',
    url: '/work',
    title: 'Work | JAK Labs',
    description:
      'Work JAK Labs built end to end, all live: a Michigan service business, a 501(c)(3) and a trading journal.',
  }),
}

type Project = {
  name: string
  href: string
  host: string
  relationship: string
  what: string
  detail: string[]
  stack: string
}

// Every figure here is in content-engine/facts.toml. The route count for Morrell
// was verified directly on 2026-09-20 — all eleven public routes returned 200.
const PROJECTS: Project[] = [
  {
    name: 'Haslett Handyman',
    href: 'https://www.hasletthandyman.info',
    host: 'hasletthandyman.info',
    // "Built by JAK Labs" first, ownership second. The earlier copy led with
    // ownership, which read as a disclaimer about the work rather than a
    // disclosure about the buyer — and quietly gave away the credit for a build
    // JAK Labs actually did end to end.
    relationship: 'Built by JAK Labs · also owned by me',
    what: 'A handyman and property-maintenance business in Haslett, Michigan, and the software that runs it.',
    detail: [
      'Email arrives, a ticket is created, the job gets scheduled, the invoice goes out.',
      '439 jobs processed through the system, and 3,648 transactions categorised by it.',
      '93 scheduled automations, 19 of which move money without being asked.',
      'The public site replaced a Webflow build: 123 URLs, every existing post preserved.',
    ],
    stack: 'Next.js · AWS Amplify · Lambda · DynamoDB',
  },
  {
    name: 'Morrell Ministries',
    href: 'https://www.morrellministries.com',
    host: 'morrellministries.com',
    relationship: 'A Michigan 501(c)(3) — I build and maintain the site',
    what: 'A faith-based nonprofit running counseling, mentorship, re-entry housing and community outreach.',
    detail: [
      'Eleven public pages, from pastoral services to the transitional housing programme.',
      'Rebuilt on the organisation’s own brand rather than a template.',
      'Contact routed to real delivery — the form it replaced showed "sent" and discarded every message.',
      'Behind it, a CRM the ministry runs on: enquiries, volunteers and background checks, board e-signatures and giving.',
    ],
    stack: 'Next.js · TypeScript · Tailwind · AWS Amplify',
  },
  {
    name: 'Verdikt',
    href: 'https://verdikt.jaklabs.io',
    host: 'verdikt.jaklabs.io',
    relationship: 'My own product · built and run by JAK Labs',
    what: 'A trading journal that grades the decision, not the outcome. Traders sign up, connect their own brokers and log their own trades.',
    detail: [
      'Nothing in it can be improved by trading more: leagues, streaks and challenges reward logging, reviewing and passing knowledge checks, never placing a trade.',
      'The edge engine is allowed to answer “not settled”. When the evidence could still go either way it says so, and roughly how many more trades would decide it.',
      'Practice trades are held out, so a setup is never graded on trades taken in sim.',
      'A prop firm’s drawdown floor, daily loss limit and profit target are tracked against the account, and a limit nobody set is named rather than hidden.',
    ],
    stack: 'React · AWS Amplify · Cognito · Lambda · DynamoDB',
  },
]

export default function WorkPage() {
  return (
    <>
      <section className="pt-32 pb-12">
        <div className="container-custom max-w-3xl">
          <p className="subheading mb-4">Work</p>
          <h1 className="heading-xl mb-6">Two sites, a product, and the systems behind them.</h1>
          <p className="text-lg text-white/70">
            JAK Labs built all three of these end to end — design, code, infrastructure and the
            systems behind them. None is a logo on a wall: all three are running right now, and
            every link goes straight to the live site so you can check.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-custom">
          <div className="flex flex-col gap-8">
            {PROJECTS.map((p, idx) => (
              <div key={p.name} className="flex flex-col gap-8">
              <article
                className="mx-auto w-full max-w-3xl rounded-2xl border border-white/10 bg-secondary/40 p-7 md:p-9"
              >
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h2 className="text-2xl font-bold font-heading text-white">{p.name}</h2>
                  <span className="text-xs uppercase tracking-[0.14em] text-primary">
                    {p.relationship}
                  </span>
                </div>

                <p className="mb-6 text-white/70">{p.what}</p>

                <ul className="mb-7 flex flex-col gap-2.5">
                  {p.detail.map((d) => (
                    <li key={d} className="flex gap-3 text-white/70">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="font-mono text-xs text-white/40">{p.stack}</span>
                  {/*
                    Anchor text is the organisation's name. rel="noopener" and
                    deliberately not "noreferrer" — see the note at the top of
                    this file.
                  */}
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                  >
                    {p.host}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
              {idx === 0 && <HaslettStory />}
              {idx === 1 && <MorrellStory />}
              {idx === 2 && <VerdiktStory />}
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-sm text-white/50">
            This is work, not a client roster — I own Haslett Handyman as well as having built it,
            Morrell is a nonprofit rather than a paid engagement, and Verdikt is my own product. All
            three are disclosed above for that reason. The development, the infrastructure and the IT were the same work either
            way. If you want the engineering rather than the websites, that is on{' '}
            <Link href="/engineering" className="text-primary hover:underline">
              the engineering page
            </Link>
            , and the numbers behind Haslett are on{' '}
            <Link href="/ops-platform" className="text-primary hover:underline">
              the ops platform page
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}

/** The Haslett build shown working: the journey, then the public site. Breaks
 *  wider than the page's text column on purpose, because screenshots read at
 *  width and the prose around them does not. */
function HaslettStory() {
  return (
    <section className="py-10">
      <h2 className="heading-md mb-3 max-w-2xl">One job, start to finish</h2>
      <p className="mb-12 max-w-2xl text-white/65">
        The same job as it moves through the system, on the screens the office and the crew
        actually use.
      </p>
      <BuildStory industry="Haslett Handyman" builds={JOURNEY} />

      <h3 className="mt-20 mb-3 text-2xl font-semibold text-white">And the front door</h3>
      <p className="mb-8 max-w-2xl text-white/65">
        The public site quotes in writing, explains rebates most homeowners never hear about, and
        says plainly which jobs it will not take.
      </p>
      <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        <ProductShot screen="siteHome" className="w-[62vw] shrink-0 snap-center md:w-auto" sizes="(min-width: 768px) 360px, 62vw" />
        <ProductShot screen="siteHowWeWork" className="w-[62vw] shrink-0 snap-center md:w-auto" sizes="(min-width: 768px) 360px, 62vw" />
        <ProductShot screen="siteWhereThisStops" className="w-[62vw] shrink-0 snap-center md:w-auto" sizes="(min-width: 768px) 360px, 62vw" />
      </div>
      <p className="mt-6 text-sm text-white/45">{PRIVACY_NOTE}</p>
    </section>
  )
}

/** The Morrell build shown working: the website's forms feeding the CRM the
 *  ministry runs on. Same shape as HaslettStory. */
function MorrellStory() {
  return (
    <section className="py-10">
      <h2 className="heading-md mb-3 max-w-2xl">The front door, and the system behind it</h2>
      <p className="mb-12 max-w-2xl text-white/65">
        The ministry’s website and the CRM it runs on are one system: what comes in through the
        site lands where someone has to act on it.
      </p>
      <BuildStory industry="Morrell Ministries" builds={MORRELL_JOURNEY} note={MORRELL_NOTE} />

      <h3 className="mt-20 mb-3 text-2xl font-semibold text-white">The website</h3>
      <p className="mb-8 max-w-2xl text-white/65">
        Built on the ministry’s own brand. The volunteer and contact forms are where the CRM’s
        queues begin.
      </p>
      <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        <ProductShot screen="morrellSiteHome" className="w-[62vw] shrink-0 snap-center md:w-auto" sizes="(min-width: 768px) 360px, 62vw" />
        <ProductShot screen="morrellSiteVolunteer" className="w-[62vw] shrink-0 snap-center md:w-auto" sizes="(min-width: 768px) 360px, 62vw" />
        <ProductShot screen="morrellSiteContact" className="w-[62vw] shrink-0 snap-center md:w-auto" sizes="(min-width: 768px) 360px, 62vw" />
      </div>
      <p className="mt-6 text-sm text-white/45">{MORRELL_NOTE}</p>
    </section>
  )
}

/** Verdikt shown working: four screens, each with the app's sample-data band in
 *  frame. Captions are what the screen does, never what it has achieved. */
const VERDIKT_SCREENS = [
  { screen: 'verdiktEdge', heading: 'The verdict is allowed to be: not settled', body: 'Too few trades to prove an edge is said plainly, with roughly how many more it would take.' },
  { screen: 'verdiktRewards', heading: 'Rewards that cannot be farmed by trading', body: 'XP comes from logging, reviewing and knowledge checks. Placing a trade earns nothing.' },
  { screen: 'verdiktLimits', heading: 'The limits you set, watched for you', body: 'Drawdown floor, daily loss limit and profit target, tracked against the account.' },
  { screen: 'verdiktPsychology', heading: 'It opens on how you felt', body: 'Emotion and discipline, scored against the trader’s own record and no one else’s.' },
] as const

function VerdiktStory() {
  return (
    <section className="py-10">
      <h2 className="heading-md mb-3 max-w-2xl">A journal that will not flatter you</h2>
      <p className="mb-12 max-w-2xl text-white/65">
        It is built so that the only way to move forward is to look honestly at the trades
        already taken.
      </p>
      <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
        {VERDIKT_SCREENS.map((v) => (
          <figure key={v.screen} className="w-[62vw] shrink-0 snap-center md:w-auto">
            <ProductShot screen={v.screen} sizes="(min-width: 1024px) 280px, (min-width: 768px) 45vw, 62vw" />
            <figcaption className="mt-4">
              <span className="block font-semibold text-white">{v.heading}</span>
              <span className="mt-1 block text-sm text-white/60">{v.body}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-sm text-white/45">{VERDIKT_NOTE}</p>
    </section>
  )
}
