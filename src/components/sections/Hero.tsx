'use client'

import { useState } from 'react'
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
    const [hintDone, setHintDone] = useState(false)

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
                <div className="grid items-center gap-4 pb-8 pt-12 md:grid-cols-[1.05fr_0.95fr] md:gap-6 md:pb-24 md:pt-36">
                    {/* ---- The argument ---- */}
                    <div className="max-w-2xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 md:mb-6">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
                                Lansing, Michigan
                            </span>
                        </div>

                        <h1 className="font-heading text-[2.6rem] font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.9rem]">
                            I build the systems that let a business run{' '}
                            <span className="text-primary">without its owner</span>
                        </h1>

                        <p className="mt-5 max-w-lg text-base leading-relaxed text-white/55 sm:text-lg md:mt-6">
                            Scheduling, quoting, invoicing and follow-up — the work that currently lives in a
                            group chat and your head. I&apos;m JD Kemp, one senior engineer, and I built this
                            for my own business first.
                        </p>

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-9">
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
                        <dl className="mt-8 grid grid-cols-3 gap-x-3 border-t border-white/[0.08] pt-5 md:mt-12 md:flex md:flex-wrap md:items-center md:gap-x-8 md:gap-y-4 md:pt-6">
                            {[
                                { v: '456', l: 'Michigan sites audited' },
                                { v: '1', l: 'Engineer on your project' },
                                { v: BUILD_RANGE_SHORT, l: 'Typical build' },
                            ].map((s) => (
                                <div key={s.l} className="md:flex md:items-baseline md:gap-2">
                                    <dt className="sr-only">{s.l}</dt>
                                    <dd className="text-sm font-semibold text-white md:text-base">{s.v}</dd>
                                    <span aria-hidden="true" className="mt-0.5 block text-[11px] leading-tight text-white/40 md:mt-0 md:inline md:text-sm">
                                        {s.l}
                                    </span>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* ---- The one object on the page you can touch ----
                        ⚠️ IT IS ON PHONES AGAIN AS OF 8 Dec 2026, AND THAT COST SOMETHING
                        SPECIFIC. It was desktop-only from 7 Dec because it failed three
                        mobile checks at once: the hero hit 1287px against an 852px budget
                        and it pushed the first price on the page from ~1760px to 2162px
                        against a 2000px limit.

                        JD's call, 8 Dec: bring it back and pay for it. What that bought
                        and what it cost is recorded in scripts/check-mobile-height.mjs
                        next to the raised budget — read that before trimming anything
                        here, because the margin on `firstPricePx` is now thin and it is
                        the metric that actually matters.

                        The phone version is NOT the desktop one scaled down: a shorter
                        rope, a 108px badge, a square photo instead of 4:5, and the
                        Lansing/001 footer hidden — see Lanyard.tsx. A badge that is all
                        chrome and no face is not worth the pixels. */}
                    {/* ⚠️ THE HINT DISAPPEARS ON FIRST TOUCH, AND THAT IS THE FIX — DO NOT
                        REPLACE IT WITH PADDING OR A DIFFERENT POSITION. Two earlier
                        attempts both failed on the live site:

                          · below the badge, the resting badge cleared the text by 5px, so
                            every downward swing dropped a corner onto the one line telling
                            a touch visitor the badge is interactive;
                          · above the badge, a hard UPWARD fling buries it by 90px. Measured
                            on jaklabs.io at 393×852, four fling directions: "down hard" and
                            "diagonal hard" clear it, "up hard" and "sideways hard" do not.

                        The badge hangs from a rope with momentum, so it can be thrown past
                        its own anchor in any direction. There is NO fixed position inside
                        that swing envelope that a badge cannot reach, which is why both
                        geometric fixes were wrong — and why each one passed at rest and
                        failed only in motion, after the local checks had gone green.

                        So the hint stops existing before the badge can move. A pointer-down
                        is the only thing that can start a swing, and it is also what clears
                        the hint (Lanyard's `onHintDone`) — the line is gone before the first
                        frame of motion. Reduced motion fires it too: that badge never moves,
                        so "Drag the badge" was a false instruction to begin with.

                        `opacity` and not conditional rendering, so dismissing it cannot
                        reflow the hero and spend height the budget does not have. The fade
                        is 200ms rather than 500: it is the one window where a half-painted
                        hint and a moving badge coexist, and `check:hint` samples that window
                        deliberately instead of hoping to miss it. */}
                    <div className="relative flex flex-col-reverse md:flex-col">
                        <Lanyard onHintDone={() => setHintDone(true)} />
                        <p
                            aria-hidden={hintDone}
                            className={`mb-2 text-center text-[11px] uppercase tracking-[0.18em] text-white/25 transition-opacity duration-200 md:mb-0 md:mt-1 ${
                                hintDone ? 'opacity-0' : 'opacity-100'
                            }`}
                        >
                            Drag the badge
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
