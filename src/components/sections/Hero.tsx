'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BUILD_RANGE_SHORT } from '@/lib/pricing'
import { Lanyard } from './Lanyard'

/**
 * ⚠️ WHAT WAS DELIBERATELY REMOVED HERE, AND WHY IT MUST NOT COME BACK.
 *
 * This hero used to be the 2025 generated-landing-page template, in full: a
 * centred headline with a purple-to-pink gradient on the second line, three
 * blurred orbs drifting on 8s/10s/12s loops, a 50px grid overlay, a three-stat
 * row of giant coloured numbers, and a CTA that scaled to 105% on hover. Four
 * accent colours were in play at once.
 *
 * None of it was broken. That was the problem — it was *fluent*, and fluent in a
 * dialect every AI agent spoke that year, so an engineering agency's own site
 * read as generated rather than built. JD's call, 7 Dec 2026, after sending over
 * a portfolio doing the opposite.
 *
 * The replacement rules, which are the whole design:
 *   1. ONE light source. Not three orbs on timers — a single violet glow from
 *      upper-left that falls off into near-black, the way a photographed room
 *      does. Nothing on this page moves unless a person moves it.
 *   2. TWO colours. Violet and white on black. Pink and cyan are gone.
 *   3. ASYMMETRIC. Copy hard left, one object right. Centred layouts give the
 *      eye a wall; this gives it a path.
 *   4. The surprise is INTERACTION, not decoration — see Lanyard.tsx.
 *
 * ⚠️ THE STATS ARE REGISTERED FACTS AND THE SLOT IS NOT DECORATIVE. This page
 * has twice shipped invented numbers: "5x Average ROI" and "30% Cost Reduction"
 * were live here with nothing behind them, and /work carried "150+ Projects
 * Delivered" and "98% Client Satisfaction". The three below are real and two of
 * them come from @/lib/pricing. A redesign is exactly when a tempting round
 * number gets typed into a slot that looks empty. Nothing goes here that is not
 * in the facts register.
 */
export function Hero() {
    return (
        <section className="relative overflow-hidden bg-[#07070b]">
            {/* ONE light source. Upper-left, warm falloff, no animation. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[12%] -top-[28%] h-[70rem] w-[70rem] rounded-full opacity-[0.55]"
                style={{
                    background:
                        'radial-gradient(closest-side, rgba(124,58,237,0.30), rgba(124,58,237,0.10) 55%, transparent 78%)',
                }}
            />
            {/* Grain. A grid reads as a template; grain reads as a surface. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
                style={{
                    backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
                }}
            />

            <div className="container-custom relative z-10">
                <div className="grid items-center gap-8 pb-12 pt-20 md:grid-cols-[1.05fr_0.95fr] md:gap-6 md:pb-24 md:pt-36">
                    {/* ---- The argument ---- */}
                    <div className="max-w-2xl">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
                                Lansing, Michigan
                            </span>
                        </div>

                        <h1 className="font-heading text-[2.6rem] font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.9rem]">
                            I build the systems that let a business run{' '}
                            <span className="text-primary">without its owner</span>
                        </h1>

                        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/55 sm:text-lg">
                            Scheduling, quoting, invoicing and follow-up — the work that currently lives in a
                            group chat and your head. I&apos;m JD Kemp, one senior engineer, and I built this
                            for my own business first.
                        </p>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Link
                                href="/contact"
                                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
                            >
                                Book a free Operations Audit
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            <Link
                                href="/website-audit"
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/12 px-6 py-3.5 text-sm font-semibold text-white/75 transition-colors hover:border-white/25 hover:text-white"
                            >
                                Check my website free
                            </Link>
                        </div>

                        {/* The registered facts, stated rather than advertised. */}
                        <dl className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/[0.08] pt-6">
                            {[
                                { v: '456', l: 'Michigan sites audited' },
                                { v: '1', l: 'Engineer on your project' },
                                { v: BUILD_RANGE_SHORT, l: 'Typical build' },
                            ].map((s) => (
                                <div key={s.l} className="flex items-baseline gap-2">
                                    <dt className="sr-only">{s.l}</dt>
                                    <dd className="text-base font-semibold text-white">{s.v}</dd>
                                    <span aria-hidden="true" className="text-sm text-white/40">
                                        {s.l}
                                    </span>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* ---- The one object on the page you can touch ----
                        ⚠️ DESKTOP ONLY, AND THAT IS A MEASUREMENT, NOT A PREFERENCE.
                        `npm run check:mobile` budgets the hero at ONE 393x852 screen.
                        The copy alone is ~830px there; the lanyard added ~430px more,
                        failing at 1287px and pushing the first price on the page from
                        ~1760px down to 2162px against a 2000px budget. Three checks
                        went red at once. A touch visitor loses the badge and keeps a
                        hero that fits their screen — the right trade, but a real loss.
                        If it ever comes back to mobile it needs a smaller badge AND a
                        shorter rope AND a re-run of check:mobile, not just deleting
                        `hidden`. */}
                    <div className="relative hidden md:block">
                        <Lanyard />
                        <p className="mt-1 text-center text-[11px] uppercase tracking-[0.18em] text-white/25">
                            Drag the badge
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
