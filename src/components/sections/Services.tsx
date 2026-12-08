import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { OFFERS, subtitle } from '@/lib/pricing'

/**
 * ⚠️ THIS WAS A 2x2 CARD GRID AND IT READ FLAT DESPITE BEING THE MOST DECORATED
 * SECTION ON THE PAGE. Worth keeping the diagnosis, because "add more styling"
 * was the wrong fix and was the obvious one.
 *
 * It had number watermarks, rotating icon tiles, per-card glow shadows, feature
 * pills, hover reveals and gradient underlines. It still looked plain for four
 * reasons, none of them decoration:
 *
 *   1. Four cards of identical weight, so nothing was the lead offer. The free
 *      Operations Audit — the actual front door — looked like a peer of a
 *      $7,500 sprint.
 *   2. A different neon colour per card, so colour carried variety instead of
 *      meaning. Colour that encodes nothing is noise with a palette.
 *   3. THE PRICE WAS BURIED MID-PARAGRAPH. Published pricing is one of the four
 *      things this business differentiates on, and it was set in the same grey
 *      body text as everything else.
 *   4. The icons were template leftovers that actively misled: a megaphone for
 *      an AI Reliability Audit, a smartphone for an LLM Integration Sprint, a
 *      paint palette for an Ops-Automation Build. No icon beats a wrong icon.
 *
 * So this is a price ladder, not a grid: one lead offer with real weight, then
 * rows ordered by commitment, with the price set as a display number because the
 * price is the argument.
 *
 * ⚠️ PRICES COME FROM `OFFERS`, NEVER FROM COPY TYPED HERE. The old version
 * interpolated `OFFERS.x.price` into a sentence and wrote the lead times by
 * hand, so the two could drift. `subtitle()` is the single place those words are
 * assembled — if a price looks wrong, fix `lib/pricing.ts`, not this file.
 *
 * ⚠️ NO SCROLL-REVEAL ANIMATION, ON PURPOSE. The whole page now follows one
 * rule: nothing moves unless a person moves it. Staggered fade-ups on scroll are
 * part of the same template dialect the hero was rebuilt to escape. Hover states
 * are fine — a hover is something a person did.
 */

const LADDER = [
    {
        offer: OFFERS.aiReliability,
        blurb: 'Your AI feature reviewed before it ships a wrong answer — eval harness, retrieval gates, a prioritised fix list.',
        href: '/services',
    },
    {
        offer: OFFERS.opsAutomation,
        blurb: 'One manual workflow automated end to end: intake, ticketing, invoicing, receipt OCR, accounting sync. The build I did for my own business first.',
        href: '/ops-platform',
    },
    {
        offer: OFFERS.llmSprint,
        blurb: 'One production-ready AI feature built on your stack, with the evaluation gates that keep it honest.',
        href: '/services',
    },
    {
        // ⚠️ THIS ROW IS FRONT OFFICE, AND IT USED TO CARRY EMBEDDED
        // ENGINEERING'S WORDS. It read `OFFERS.frontOffice` for its title while
        // its blurb was "I join your team for a stretch ... Forward-deployed"
        // and its link went to /fractional — so the homepage advertised Front
        // Office over a description of a different service. The old hand-typed
        // card was titled "Embedded Engineering" and nobody noticed when the
        // title started coming from the registry, because `OFFERS` has no
        // `embedded` entry and frontOffice was standing in for it.
        //
        // Front Office is the right offer for THIS page: the homepage converts a
        // local service business, and Front Office is the one that runs one.
        // Embedded Engineering speaks to a company that already has an
        // engineering team — it keeps its own section on /services, its footer
        // link, and /fractional.
        //
        // The approval gate is in the blurb on purpose. JD, 2026-11-07: no
        // auto-approve. /services calls it "a DECIDED POSITION, not copy", and
        // it is the sentence the commoditised tier of this market cannot say,
        // so it belongs in the one line this page gives the offer.
        offer: OFFERS.frontOffice,
        blurb: 'Enquiries answered, quotes chased and invoices followed up without you remembering to. Nothing reaches a customer until you have approved it.',
        href: '/services#front-office',
    },
]

export function Services() {
    return (
        <section className="relative overflow-hidden bg-[#07070b] py-14 md:py-28">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[10%] top-[10%] h-[48rem] w-[48rem] rounded-full opacity-40"
                style={{
                    background:
                        'radial-gradient(closest-side, rgba(124,58,237,0.16), transparent 72%)',
                }}
            />

            <div className="container-custom relative z-10">
                <div className="max-w-2xl">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                        Services
                    </span>
                    <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.9rem] lg:leading-[1.08]">
                        What I do, and what it costs
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-white/55 sm:text-lg">
                        Most shops make you book a call to hear a number. Start with the free Operations
                        Audit instead — thirty minutes, no charge, and I will tell you if you don&apos;t
                        need me.
                    </p>
                </div>

                {/* ---- The lead offer. It is free, so it carries the most weight, not the least. ---- */}
                <Link
                    href="/contact"
                    className="group mt-12 block overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/[0.12] via-primary/[0.04] to-transparent p-6 transition-colors hover:border-primary/50 sm:p-8"
                >
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="max-w-xl">
                            <div className="flex items-center gap-3">
                                <span className="rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                                    Start here
                                </span>
                                <span className="text-[11px] uppercase tracking-[0.14em] text-white/40">
                                    30 minutes
                                </span>
                            </div>
                            <h3 className="mt-4 font-heading text-2xl font-bold text-white sm:text-[1.75rem]">
                                Operations Audit
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
                                I look at how the work actually moves through your business and tell you
                                which part is worth automating first — or that none of it is.
                            </p>
                        </div>
                        <div className="shrink-0 sm:text-right">
                            <div className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
                                Free
                            </div>
                            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                                Book it
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </span>
                        </div>
                    </div>
                </Link>

                {/* ---- Then the paid work, in order of commitment ---- */}
                <ul className="mt-4 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                    {LADDER.map(({ offer, blurb, href }) => (
                        <li key={offer.id}>
                            <Link
                                href={href}
                                className="group relative grid gap-3 py-7 transition-colors sm:grid-cols-[1fr_auto] sm:items-start sm:gap-10"
                            >
                                {/* The rule that lights up on hover — the only colour that moves */}
                                <span
                                    aria-hidden="true"
                                    className="absolute -left-4 top-6 hidden h-[calc(100%-3rem)] w-px bg-primary opacity-0 transition-opacity group-hover:opacity-100 sm:block"
                                />
                                <div className="max-w-2xl">
                                    <h3 className="font-heading text-xl font-semibold text-white transition-colors group-hover:text-primary-light sm:text-[1.35rem]">
                                        {offer.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-white/50 sm:text-[0.95rem]">
                                        {blurb}
                                    </p>
                                </div>
                                <div className="sm:min-w-[11rem] sm:text-right">
                                    <div className="font-heading text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                                        {offer.cadence === 'enquire' ? 'Monthly' : offer.price}
                                    </div>
                                    <div className="mt-1 text-xs text-white/35 sm:text-[0.8rem]">
                                        {offer.cadence === 'enquire'
                                            ? 'priced after the free audit'
                                            : offer.terms}
                                    </div>
                                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-white/0 transition-colors group-hover:text-primary">
                                        Details
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </span>
                                    <span className="sr-only">{subtitle(offer)}</span>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* ⚠️ TWO LINKS, NOT A NEW SECTION, AND SIZED TO FIT ONE LINE.
                    The homepage lost WhyChooseUs in October specifically to cut
                    mobile height — it was 1.5 phone screens — so a whole band
                    advertising /ai-for-small-business would undo a decision JD
                    made on purpose.

                    ⚠️ THE SMALLER PADDING AND `All Services` RATHER THAN
                    `View All Services` ARE LOAD-BEARING, NOT TIDYING. Two
                    full-size buttons WRAP at 393px, and the wrap cost 66px —
                    measured, against the 84px of headroom the page had under
                    check:mobile's 7,200px budget. That would have left 18px, so
                    the next person to edit any copy on this page would fail the
                    build and have no reason to suspect this link. Narrower gap
                    and padding below `sm:` keeps them on one line; re-run
                    `npm run check:mobile` if you change either label. */}
                <div className="mt-10 flex flex-wrap items-center gap-2 sm:gap-4">
                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-4 py-3 text-sm text-white/80 transition-colors hover:border-white/25 hover:text-white sm:px-6 sm:text-base"
                    >
                        All Services
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                        href="/ai-for-small-business"
                        className="group inline-flex items-center gap-1.5 rounded-lg border border-primary/30 px-4 py-3 text-sm text-white/80 transition-colors hover:border-primary/60 hover:text-white sm:px-6 sm:text-base"
                    >
                        AI for small business
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
