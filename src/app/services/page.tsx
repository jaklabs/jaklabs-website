import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { OFFERS, subtitle, BUILD_RANGE_SHORT } from '@/lib/pricing'

/**
 * ⚠️ WHAT THIS PAGE USED TO BE, AND WHY NONE OF IT COMES BACK (8 Dec 2026).
 *
 * This was the heaviest page on the site and it sold nothing with any of it:
 *
 *   - A 70vh hero whose only content was the words "OUR SERVICES" in a
 *     violet→pink→cyan gradient, with a `textShadow` keyframe pulsing on a 2s
 *     infinite loop, over three blurred orbs drifting on 8s/10s/12s timers and
 *     a 50px grid overlay. Four accent colours, nothing to read.
 *   - THREE separate scroll-linked marquees — "TRANSFORMING IDEAS INTO DIGITAL
 *     EXCELLENCE", "AI RELIABILITY • EVAL HARNESSES •" and a third — sliding
 *     in alternating directions off scroll position. This is the exact pattern
 *     a reader called "criss crossing visuals ... a page scroll of doom", and
 *     it was removed from the homepage on 7 Dec for that reason.
 *   - Two stock PhotoCards captioned STRATEGY and ANALYTICS, zooming on hover.
 *     Neither depicts anything this business does.
 *   - Pricing cards in three neon colours, where the colour encoded nothing,
 *     and a "Most Popular" badge on one of six — a popularity claim on a
 *     business with one production client.
 *   - ✦ as the list bullet.
 *
 * THE DATA IS UNCHANGED. Every price, lead time, feature line and the whole
 * `pricingPlans` array were copied across verbatim; only the presentation was
 * rewritten. Two fields were dropped because nothing should render them again:
 * `color` (a neon token sitting in the data layer, which is how a palette
 * creeps back) and `featured`.
 *
 * ⚠️ THE ANCHORS ARE LOAD-BEARING. `#ai-reliability`, `#llm-sprint`,
 * `#ops-automation`, `#local-seo`, `#front-office` and `#embedded` are linked
 * from the site footer on every page. Rename one and you break six links
 * sitewide, silently — nothing in the build checks an in-page anchor.
 *
 * ⚠️ NO framer-motion, NO scroll-reveal. Same rule as the homepage: nothing
 * moves unless a person moves it. That makes this a SERVER component again,
 * which is why there is no 'use client' at the top.
 */

export const metadata: Metadata = {
    title: 'Services and Pricing | JAK Labs',
    description:
        'Published prices for AI reliability audits, LLM integration sprints, ops-automation builds and embedded engineering. Starts with a free 30-minute Operations Audit.',
}

// True and checkable. The previous set — 125+ projects, 150+ clients served,
// 100% satisfaction — was invented, and a fabricated number is the cheapest
// possible thing for a prospect to disprove.
const stats = [
    { value: '456', label: 'Michigan sites audited' },
    { value: '7', label: 'Checks, free, no signup' },
    { value: '1', label: 'Engineer on your project' },
    { value: BUILD_RANGE_SHORT, label: 'Typical build' },
]

/**
 * ⚠️ EVERY `subtitle` SAYS "one-time" AND "delivered in", AND BOTH WORDS ARE LOAD-BEARING.
 *
 * This read `$1,500 flat · about a week` until 2026-10-15, and a reader in a
 * Facebook group quoted it back as **"1500 / week (about)"** — he parsed the
 * middot as "per" and the duration as the billing period, then said the pricing
 * sounded "unsure and open to charging more". A one-off audit was being read as
 * a $6,000-a-month retainer.
 *
 * "flat" only denies HOURLY billing; it does not deny a RECURRING one, which is
 * the reading that actually happened. "one-time" denies it, and "delivered in"
 * re-labels the duration as a lead time instead of a billing period. Keep both
 * on every line, including the "From $X" ones — a range is not self-evidently
 * a total.
 *
 * The lesson generalises past this file: a price and a duration side by side
 * are read as a RATE unless something in between forbids it.
 */

// Four service areas, each its own pillar. The hrefs are anchors into the
// packages below rather than /services/<slug> pages — those never existed and
// every one of them was a dead link.
/**
 * ⚠️ EVERY `subtitle` SAYS "one-time" AND "delivered in", AND BOTH WORDS ARE LOAD-BEARING.
 *
 * This read `$1,500 flat · about a week` until 2026-10-15, and a reader in a
 * Facebook group quoted it back as **"1500 / week (about)"** — he parsed the
 * middot as "per" and the duration as the billing period, then said the pricing
 * sounded "unsure and open to charging more". A one-off audit was being read as
 * a $6,000-a-month retainer.
 *
 * "flat" only denies HOURLY billing; it does not deny a RECURRING one, which is
 * the reading that actually happened. "one-time" denies it, and "delivered in"
 * re-labels the duration as a lead time instead of a billing period. Keep both
 * on every line, including the "From $X" ones — a range is not self-evidently
 * a total.
 *
 * The lesson generalises past this file: a price and a duration side by side
 * are read as a RATE unless something in between forbids it.
 */
const services = [
    { id: 'ai-reliability', title: 'AI Reliability Audit', description: 'Your AI feature reviewed before it ships a wrong or unsafe answer. Eval harness, retrieval gates, a prioritised fix list.', href: '#ai-reliability' },
    { id: 'llm-sprint', title: 'LLM Integration Sprint', description: 'One production-ready AI feature, built end-to-end on your stack and your data — with the gates that keep it honest.', href: '#llm-sprint' },
    { id: 'ops-automation', title: 'Ops-Automation Build', description: 'One manual workflow automated: lead intake to ticketing to invoicing, receipt OCR, accounting sync. The Haslett build.', href: '#ops-automation' },
    { id: 'local-seo', title: 'Local SEO Audit', description: 'Why a local business does not show up, in priority order — technical, local pack and structure. Fixed price, no retainer.', href: '#local-seo' },
    { id: 'front-office', title: 'Front Office', description: 'The follow-up happens without you remembering it — enquiries answered, quotes chased, invoices followed. You approve; you never write it.', href: '#front-office' },
    { id: 'embedded', title: 'Embedded Engineering', description: 'I join your team for a stretch and ship on your real systems. Forward-deployed, monthly, no recruiter.', href: '#embedded' },
]

const pricingPlans = [
    {
        id: 'ai-reliability',
        title: 'AI Reliability Audit',
        subtitle: subtitle(OFFERS.aiReliability),
        description: 'You have an AI feature in or near production and no way to know whether it is about to say something wrong.',
        features: [
            { category: 'What I review', items: ['Prompts, retrieval and data flow end to end', 'Failure modes — where it breaks and how quietly', 'What reaches a user without being checked'] },
            { category: 'What you get', items: ['An evaluation-harness design for your system', 'Retrieval-quality gate recommendations', 'A prioritised, plain-English fix list', 'A 45-minute walkthrough'] },
            { category: 'Why me', items: ['I built a PHI-grade reliability layer for a HIPAA telehealth platform', 'Eval + retrieval gates that verify output before it could reach a patient'] },
            { category: 'What happens next', items: ['The fix list is the scope for a build — priced separately, never assumed'] },
        ]
    },
    {
        // Added 2026-09-20, and it REVERSES a deliberate decision — /seo-marketing
        // was 301'd to this page because "ranking for work you cannot take is
        // worse than not ranking". JD now takes it, so the redirect comes off.
        //
        // ⚠️ SOLD AS A ONE-OFF, NEVER A RETAINER. That was the explicit choice:
        // fixed scope and a published price, like everything else here. An SEO
        // retainer is the one shape that commits time every month and is hardest
        // to walk back once sold.
        //
        // ⚠️ NO RANKING PROMISES, EVER. "First page" and "#1 for your keyword"
        // are outcomes no one controls, and the FTC treats an unsubstantiated
        // outcome claim as deceptive regardless of intent. Everything under
        // "What you get" is a deliverable; nothing is a result.
        //
        // The proof under "Why me" is all registered in content-engine/facts.toml:
        // 456 sites swept, 154 with no tappable phone number, 217 console errors.
        // That is a real corpus, gathered with tooling on this site, and it is
        // stronger than any testimonial because a reader can run the free audit
        // against their own site and see the same machine work.
        id: 'local-seo',
        title: 'Local SEO Audit',
        subtitle: subtitle(OFFERS.localSeo),
        description: 'You are a local business, you know people search for what you do, and you are not the one they find.',
        features: [
            { category: 'What I check', items: ['The technical floor — speed, mobile, whether Google can index you at all', 'Google Business Profile and the local pack, which is what actually ranks locally', 'Page structure and internal links — what your site says it is about', 'Whether a phone on a phone can tap to call you'] },
            { category: 'What you get', items: ['A prioritised fix list, worst-first, in plain English', 'The specific pages and the specific lines to change', 'A 45-minute walkthrough of why each one matters', 'Everything written so your own developer could do it'] },
            { category: 'Why me', items: ['I swept 456 Michigan business sites with my own tooling and read every result', '154 of them had no tappable phone number on a mobile screen', 'I run a local service business, so I know which of these actually costs a call'] },
            { category: 'What this is not', items: ['Not a retainer, and not a ranking promise — nobody can sell you a position', 'The fixes are quoted separately if you want me to do them, never assumed'] },
        ]
    },
    {
        id: 'llm-sprint',
        title: 'LLM Integration Sprint',
        subtitle: subtitle(OFFERS.llmSprint),
        description: 'You want a real AI feature — a chatbot, document processing, a copilot — and you have no AI engineer in-house.',
        features: [
            { category: 'What gets built', items: ['One production-ready LLM feature, end to end', 'Integrated with your actual stack, not a sandbox', 'Deployed, documented, and handed over'] },
            { category: 'Built in from the start', items: ['Evaluation gates before anything reaches a user', 'Retrieval quality measured, not assumed', 'Controlled agent state — no unbounded loops'] },
            { category: 'Why me', items: ['I ship LLM features into live production, not demos', 'Claude-vision receipt OCR running inside a live CRM', 'The reliability layer is the part I care most about'] },
            { category: 'Fixed scope', items: ['One feature, one price, agreed before I start'] },
        ]
    },
    {
        id: 'ops-automation',
        title: 'Ops-Automation Build',
        subtitle: subtitle(OFFERS.opsAutomation),
        description: 'Your team is drowning in manual work that a system should be doing. This is the build I did for my own business first.',
        features: [
            { category: 'What gets automated', items: ['Lead intake → ticketing → scheduling → invoicing', 'Receipt and document OCR', 'QuickBooks / Plaid sync and clean books', 'The follow-up that only happens when someone remembers'] },
            { category: 'Built on your stack', items: ['Your tools where they work, replaced where they do not', 'AWS, Terraform-managed', 'Yours to keep — no platform lock-in'] },
            { category: 'Why me', items: ['I built exactly this for Haslett Handyman and I still operate it', '$216K invoiced at ~99% collected', '3,235 transactions auto-categorised', '~140 hours of admin removed'] },
            { category: 'Optional after', items: [`${subtitle(OFFERS.support)} — to keep it running, improved and supported`] },
            { category: 'Or have it run for you', items: ['Front Office, below — the follow-up happens without you remembering it'] },
        ]
    },
    {
        id: 'front-office',
        title: 'Front Office',
        subtitle: subtitle(OFFERS.frontOffice),
        description: 'The work your office does between jobs — answering, chasing, following up — happens whether or not anyone remembers it. This runs my own business.',
        features: [
            { category: 'What gets handled', items: ['Every new enquiry picked up and answered', 'Every quote chased until there is an answer', 'Invoices followed up without you chasing them', 'Replies read and routed, not left sitting in an inbox'] },
            // ⚠️ THIS IS THE DIFFERENTIATOR AND IT IS A DECIDED POSITION, not copy.
            // JD, 2026-11-07: the approval gate stays whole, no auto-approve
            // (foundation-agent/DECISIONS.md). The commoditised tier of this market
            // cannot say it, so it belongs on the page — and if the gate is ever
            // lowered, this block has to come off with it.
            { category: 'You stay in control', items: ['Nothing a customer sees goes out until you have read it', 'You approve from your phone — you never write the message', 'One tap clears a whole morning of them'] },
            { category: 'Why me', items: ['It runs my own business before it runs yours', '51 scheduled automations, 18 of them moving real money', '$216K invoiced through software I wrote and still operate', '~140 hours of admin removed'] },
            { category: 'How it is priced', items: ['Starts with the free 30-minute Operations Audit', 'The scope — and the price — comes out of what that finds', 'Monthly, cancel with notice. The build that sets it up is priced separately'] },
        ]
    },
    {
        id: 'embedded',
        title: 'Embedded Engineering',
        subtitle: 'Monthly retainer · fractional',
        description: 'You need an engineer inside the business for a stretch — not a contractor lobbing code over a wall.',
        features: [
            { category: 'How it works', items: ['I embed with your team for a defined period', 'I learn your domain and your data before I build', 'I ship on your real systems, and I support what I ship'] },
            { category: 'What it suits', items: ['A backlog nobody has time to own', 'An AI or automation project that keeps stalling', 'A team with real ops and no in-house AI engineering'] },
            { category: 'Why me', items: ['I run a business as well as building software, so I speak both', 'One senior engineer — the person you talk to writes the code'] },
            { category: 'Terms', items: ['Monthly, cancel with notice, scope agreed each cycle'] },
        ]
    },
]

export default function ServicesPage() {
    return (
        <>
            {/* ---- Hero: an argument, not a word in a glow ---- */}
            <section className="relative overflow-hidden bg-[#07070b]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[12%] -top-[30%] h-[62rem] w-[62rem] rounded-full opacity-[0.55]"
                    style={{
                        background:
                            'radial-gradient(closest-side, rgba(124,58,237,0.28), rgba(124,58,237,0.09) 55%, transparent 78%)',
                    }}
                />
                <div className="container-custom relative z-10 pb-14 pt-20 md:pb-20 md:pt-32">
                    <div className="max-w-3xl">
                        <span className="eyebrow">Services</span>
                        <h1 className="mt-4 font-heading text-[2.6rem] font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.9rem]">
                            Published prices, so you can rule me out{' '}
                            <span className="text-primary">without a call</span>
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
                            Most shops make you book a call to hear a number. Every price below is on
                            the page. Start with the free Operations Audit — thirty minutes, no
                            charge — and the scope comes out of what it finds.
                        </p>
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Link href="/contact" className="btn-primary">
                                Book the free audit
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="#packages" className="btn-secondary">
                                Jump to the prices
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---- The registered facts ---- */}
            <section className="border-y border-white/[0.07] bg-[#07070b]">
                <div className="container-custom">
                    <dl className="grid grid-cols-2 gap-px bg-white/[0.07] sm:grid-cols-4">
                        {stats.map((s) => (
                            <div key={s.label} className="bg-[#07070b] px-4 py-7 sm:py-9">
                                <dd className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                    {s.value}
                                </dd>
                                <dt className="mt-1.5 text-xs text-white/40 sm:text-sm">{s.label}</dt>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ---- What I do, as an index into the prices below ---- */}
            <section className="bg-[#07070b] py-12 md:py-24">
                <div className="container-custom">
                    <div className="max-w-2xl">
                        <span className="eyebrow">The work</span>
                        <h2 className="heading-lg mt-4">Six things, and what each one is for</h2>
                    </div>
                    <ul className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                        {services.map((s, i) => (
                            <li key={s.id}>
                                <Link
                                    href={s.href}
                                    className="group grid gap-2 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-baseline sm:gap-6"
                                >
                                    <span aria-hidden="true" className="index-num">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <div>
                                        <h3 className="font-heading text-xl font-semibold text-white transition-colors group-hover:text-primary-light sm:text-[1.35rem]">
                                            {s.title}
                                        </h3>
                                        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/50">
                                            {s.description}
                                        </p>
                                    </div>
                                    <ArrowUpRight className="hidden h-4 w-4 text-white/25 transition-colors group-hover:text-primary sm:block" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ---- The prices ---- */}
            <section id="packages" className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-24">
                <div className="container-custom">
                    <div className="max-w-2xl">
                        <span className="eyebrow">Pricing</span>
                        <h2 className="heading-lg mt-4">What each one costs</h2>
                        <p className="standfirst mt-5">
                            Every engagement starts with the free 30-minute Operations Audit. I walk
                            your process the way a customer would, and the scope comes out of what
                            that finds.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-px bg-white/[0.07] md:grid-cols-2">
                        {pricingPlans.map((plan) => (
                            <article
                                key={plan.id}
                                id={plan.id}
                                className="scroll-mt-24 bg-[#0a0a10] p-6 sm:p-8"
                            >
                                <h3 className="font-heading text-2xl font-bold tracking-tight text-white">
                                    {plan.title}
                                </h3>
                                <p className="mt-1.5 text-sm font-medium text-primary">
                                    {plan.subtitle}
                                </p>
                                <p className="mt-4 text-sm leading-relaxed text-white/55">
                                    {plan.description}
                                </p>

                                <div className="mt-7 space-y-6">
                                    {plan.features.map((feature) => (
                                        <div key={feature.category}>
                                            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/35">
                                                {feature.category}
                                            </h4>
                                            <ul className="mt-2.5 space-y-2">
                                                {feature.items.map((item) => (
                                                    <li
                                                        key={item}
                                                        className="border-l border-white/[0.09] pl-3 text-sm leading-relaxed text-white/65"
                                                    >
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href="/contact"
                                    className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-light"
                                >
                                    Start with the free Operations Audit
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                </Link>
                            </article>
                        ))}
                    </div>

                    {/* ⚠️ THE MOST DIFFERENTIATED SENTENCE ON THE PAGE. Kept verbatim.
                        Everything else here is a price; this is the only part that
                        tells a reader what I will not sell them. */}
                    <div className="mt-10 rounded-xl border border-primary/20 bg-primary/[0.04] p-6 sm:p-8">
                        <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                            Software should be the last resort, not the first
                        </h2>
                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60 sm:text-base">
                            Instead of one-size-fits-all packages, I start by finding out whether you
                            need software at all, and what it would actually cost. If a reminder and a
                            template solve it, that is what I will tell you. Otherwise we scope the
                            real need and build it.
                        </p>
                    </div>
                </div>
            </section>

            {/* ---- The ask ---- */}
            <section className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-24">
                <div className="container-custom">
                    <div className="max-w-2xl">
                        <span className="eyebrow">Next step</span>
                        <h2 className="heading-lg mt-4">Start with the free Operations Audit</h2>
                        <p className="standfirst mt-5">
                            Thirty minutes, no charge and no deck. If none of the work above is worth
                            doing for you, I will say so.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Link href="/contact" className="btn-primary">
                                Book the audit
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/website-audit" className="btn-secondary">
                                Check my website free
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
