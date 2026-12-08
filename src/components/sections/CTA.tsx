import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { EMAIL, MAILTO } from '@/lib/business'

/**
 * The booking ask, and the last selling section on the page.
 *
 * ⚠️ THE OLD COPY HERE WAS THE WEAKEST ON THE SITE AND ONE LINE OF IT OFFERED A
 * SERVICE THIS BUSINESS DOES NOT SELL. Worth recording all three faults,
 * because only the first one is obvious:
 *
 *   1. "Ready to Grow?" over "Let's Build Something Amazing Together", with
 *      "Amazing" in a gradient. Four words of which none are about the reader's
 *      business. This is the generated-landing-page register in its purest
 *      form, and it was the final thing a visitor read before deciding.
 *   2. ⚠️ "Whether you need a complete marketing overhaul or a custom
 *      application" — JAK LABS DOES NOT DO MARKETING OVERHAULS. Every offer in
 *      `lib/pricing.ts` is engineering: an AI reliability audit, an ops
 *      automation build, an LLM sprint, embedded front-office work. The line
 *      was template boilerplate that had been live long enough to look like
 *      positioning, and it invited exactly the enquiry that has to be turned
 *      down.
 *   3. IT ASKED FOR A DIFFERENT THING THAN THE REST OF THE PAGE. The hero and
 *      Services both lead with the free Operations Audit; this said "Schedule a
 *      Call". Three names for one action across one page reads as three
 *      actions, and the one with a price attached (free) is the one worth
 *      repeating.
 *
 * So: the same ask as the hero, by the same name, with what actually happens
 * stated instead of promised. No gradient panel, no blurred orbs, no
 * scroll-triggered stagger — the page's one rule is that nothing moves unless a
 * person moves it, and this file was three framer-motion blocks deep.
 *
 * ⚠️ THE FREE OPERATIONS AUDIT IS NOT IN `lib/pricing.ts` AND IS THE ONLY OFFER
 * ON THIS PAGE THAT IS NOT. Found while writing this (7 Dec 2026): `OFFERS` has
 * aiReliability, localSeo, llmSprint, opsAutomation, support and frontOffice —
 * no audit. So the page's PRIMARY conversion is hand-typed in three separate
 * files (Hero's button, Services' lead panel, here), while every offer it is a
 * front door TO reads from one registry. `frontOffice.terms` even refers to it
 * by name — "priced per business after the free Operations Audit" — so the
 * registry already depends on a thing the registry does not define.
 *
 * That is the drift shape the price ladder was rebuilt to remove, still present
 * in the one place it matters most. It is not fixed here because adding a
 * seventh OFFERS entry changes what `/services` and the pricing pages render,
 * which is a wider edit than a homepage restyle. Flagged, not fixed.
 */
export function CTA() {
    return (
        <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#07070b] py-12 md:py-28">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[-30%] h-[56rem] w-[56rem] -translate-x-1/2 rounded-full opacity-60"
                style={{
                    background:
                        'radial-gradient(closest-side, rgba(124,58,237,0.20), transparent 70%)',
                }}
            />

            <div className="container-custom relative z-10">
                <div className="grid gap-9 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
                    <div className="max-w-xl">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                            Next step
                        </span>
                        <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[3.1rem] lg:leading-[1.05]">
                            Start with the free Operations Audit
                        </h2>
                        <p className="mt-5 text-base leading-relaxed text-white/55 sm:text-lg">
                            Thirty minutes, no charge and no deck. I will tell you which part of your
                            business is worth automating first — and if the answer is none of it, I
                            will tell you that instead.
                        </p>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Link
                                href="/contact"
                                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
                            >
                                Book the audit
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            <a
                                href={MAILTO}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/12 px-6 py-3.5 text-sm font-semibold text-white/75 transition-colors hover:border-white/25 hover:text-white"
                            >
                                {EMAIL}
                            </a>
                        </div>
                    </div>

                    {/* What actually happens, rather than a promise about it. */}
                    <ol className="space-y-4 border-t border-white/[0.09] pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                        {[
                            ['You talk, I listen', 'How a job gets from enquiry to paid today, in your words.'],
                            ['I name the bottleneck', 'The one step costing you the most time, and what fixing it involves.'],
                            ['You get a number or a no', 'A scoped price, or the reason you should not spend it yet.'],
                        ].map(([title, body], i) => (
                            <li key={title} className="flex gap-4">
                                <span
                                    aria-hidden="true"
                                    className="mt-0.5 font-mono text-[11px] tracking-[0.12em] text-primary/70"
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className="text-sm font-semibold leading-snug text-white">
                                        {title}
                                    </h3>
                                    <p className="mt-1 text-sm leading-relaxed text-white/45">{body}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}
