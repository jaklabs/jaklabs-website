import type { Metadata } from 'next'
import Link from 'next/link'
import { INDUSTRIES, ALSO_SERVED } from '@/lib/industries'
import { PRODUCTS } from '@/lib/products'
import { social } from '@/lib/social'
import { Reveal } from '@/components/industries/IndustrySections'
import { ThreeProblems, IndustryPicker, type Stage } from '@/components/industries/IndustryStory'

/** The page's premise, shown rather than asserted: each of the three problems
 *  on the real screen that handles it in my own company's system. */
const STAGES: Stage[] = [
  {
    title: 'Getting work in',
    line: 'Every enquiry lands in one queue, sorted by whose move it is and how long it has waited.',
    screen: 'crmLeads',
  },
  {
    title: 'Running the work',
    line: 'A work order becomes a job on the crew’s phones, with the address, access and scope attached.',
    screen: 'crewWorkOrder',
  },
  {
    title: 'Getting paid',
    line: 'Finished work becomes the invoice, and everything still owed stays on one screen.',
    screen: 'crmInvoices',
  },
]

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
 *
 * Redesigned 20 Dec 2026 (JD: the industry pages were "blah and not dynamic"):
 * the three problems are shown on real screens, and the card grid became a
 * picker that previews each industry in place. The tier still shows, on every
 * row, as "shipped" or "no case study yet".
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
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Book the free 30 minutes
              </Link>
              <Link href="/website-audit" className="btn-secondary">
                Run the free audit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The premise, on real screens. */}
      <section className="pb-20">
        <div className="container-custom">
          <ThreeProblems stages={STAGES} />
        </div>
      </section>

      {/* Every industry, previewed in place. Shipped ones first. */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <Reveal>
            <h2 className="heading-lg mb-4 max-w-2xl">Find your business</h2>
            <p className="mb-10 max-w-2xl text-white/60">
              Two of these I have shipped and can show you. The rest share one shape: a queue of
              documents or enquiries that a person reads one at a time.
            </p>
          </Reveal>
          <IndustryPicker
            items={[...proven, ...active].map((ind) => ({
              slug: ind.slug,
              name: ind.name,
              includes: ind.includes,
              pain: ind.pain,
              proof: ind.proof,
              products: ind.products.map((pr) => PRODUCTS[pr.key].name),
              shipped: ind.tier === 1,
            }))}
          />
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
