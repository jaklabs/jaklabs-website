'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BUILD_RANGE_SHORT } from '@/lib/pricing'
import { Lanyard } from './Lanyard'

/**
 * ⚠️ THIS HERO IS THE ONE PART OF THE 7–8 Dec 2026 REBUILD THAT SURVIVED.
 *
 * The rest of that rebuild was reverted on JD's call (9 Dec): every other page,
 * globals.css and the Tailwind palette are back to the 26 Nov state, and the
 * only things kept are this hero, the Footer's services list, and the badge.
 * So do not "restore consistency" by pushing this styling back out across the
 * site, and do not revert this to match the pages around it — the mix is
 * deliberate and it is what was asked for.
 *
 * ⚠️ WHAT MUST NOT COME BACK HERE. This hero used to be the 2025 generated-
 * landing-page template in full: a gradient-filled second line, three blurred
 * orbs drifting on 8s/10s/12s loops, a 50px grid overlay, a row of giant
 * coloured numbers, and a CTA that scaled to 105% on hover. Four accent colours
 * at once. None of it was broken — it was *fluent*, in a dialect every AI agent
 * spoke that year, so an engineering agency's own site read as generated rather
 * than built.
 *
 * The rules that replaced it:
 *   1. ONE light source. Not three orbs on timers — a single violet glow that
 *      falls off into near-black. Nothing moves unless a person moves it.
 *   2. TWO colours. Violet and white on black.
 *   3. CENTRED, and symmetric about the badge. ⚠️ This rule used to read
 *      "ASYMMETRIC — copy hard left, one object right", which is what shipped on
 *      7 Dec. JD's call on 9 Dec reversed it: the headline and standfirst centre,
 *      and the badge hangs above them from two straps. A two-strap lanyard is a
 *      symmetric object and a hard-left column fought it.
 *   4. The surprise is INTERACTION, not decoration — see Lanyard.tsx.
 *
 * ⚠️ THE STATS ARE REGISTERED FACTS AND THE SLOT IS NOT DECORATIVE. This page
 * has twice shipped invented numbers: "5x Average ROI" and "30% Cost Reduction"
 * were live here with nothing behind them, and /work carried "150+ Projects
 * Delivered" and "98% Client Satisfaction". The three below are real and two of
 * them come from @/lib/pricing. A redesign is exactly when a tempting round
 * number gets typed into a slot that looks empty. Nothing goes here that is not
 * in the facts register.
 *
 * ⚠️ NO `bg-[#07070b]` HERE ANY MORE. The rebuild painted this section a shade
 * darker than the site's own `background`, which was fine when every page was
 * being changed to match. Now that the other pages are back on #0a0a0f, a
 * hard-coded surface would draw a seam straight across the fold.
 */
export function Hero() {
    const [hintDone, setHintDone] = useState(false)

    return (
        <section className="relative overflow-hidden">
            {/* ONE light source. It sits top-centre rather than upper-left because
                the layout is symmetric now and the badge is the thing to light. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -top-[34%] h-[64rem] w-[64rem] -translate-x-1/2 rounded-full opacity-[0.55]"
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
                {/* ⚠️ THE TOP PADDING CLEARS THE FIXED NAVBAR, IT IS NOT TASTE. The navbar
                    is ~80px and overlays the hero, and the straps now start at the very
                    top of this block — at pt-4 they ran up through "Free Tools". */}
                <div className="mx-auto max-w-3xl pb-9 pt-20 text-center md:pb-24 md:pt-28">
                    {/* ---- The one object on the page you can touch ----
                        It hangs from the top of the hero on every width now, so the
                        straps read as coming from off-screen rather than from a box.

                        ⚠️ THE HINT DISAPPEARS ON FIRST TOUCH, AND THAT IS THE FIX — DO
                        NOT replace it with padding or a different position. Two
                        geometric attempts both shipped broken: below the badge, every
                        downward swing covered it; above the badge, a hard upward fling
                        buried it by 90px. A badge on a rope has momentum and can be
                        thrown past its own anchor in any direction, so no fixed spot
                        inside the swing envelope is safe. Both passed at rest and
                        failed only in motion.

                        So the hint stops existing before the badge can move: a
                        pointer-down is the only thing that starts a swing and it is
                        also what clears the hint (Lanyard's `onHintDone`). Reduced
                        motion fires it too — that badge never moves, so "Drag the
                        badge" was a false instruction to those visitors.

                        `opacity`, not conditional rendering, so dismissal cannot
                        reflow the hero. `npm run check:hint` guards all of it. */}
                    {/* ⚠️ THE HINT GOES ABOVE THE BADGE, AND check:hint PROVED WHY.
                        Placed below it, the badge's SETTLE ON LOAD — the lean in
                        Lanyard's build(), with nobody touching anything — covered this
                        line by 225px. Dismiss-on-touch does not help there: the visitor
                        this line is written for has not touched it yet. The badge falls
                        downward from its anchor on load, so a line above the anchor is
                        clear during the only motion an untouched badge ever makes. */}
                    <p
                        aria-hidden={hintDone}
                        className={`mb-3 text-[11px] uppercase tracking-[0.18em] text-white/25 transition-opacity duration-200 md:mb-4 ${
                            hintDone ? 'opacity-0' : 'opacity-100'
                        }`}
                    >
                        Drag the badge
                    </p>
                    <Lanyard onHintDone={() => setHintDone(true)} />

                    <h1 className="font-heading text-[2.6rem] font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.9rem]">
                        I build the systems that let a business run{' '}
                        <span className="text-primary">without its owner</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg md:mt-6">
                        Scheduling, quoting, invoicing and follow-up — the work that currently lives in a
                        group chat and your head. I&apos;m JD Kemp, one senior engineer, and I built this
                        for my own business first.
                    </p>

                    <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center md:mt-9">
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

                    {/* The registered facts, stated rather than advertised. They sit
                        below the buttons because that is where JD wanted them. */}
                    <dl className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-x-3 border-t border-white/[0.08] pt-5 md:mt-12 md:flex md:flex-wrap md:items-center md:justify-center md:gap-x-8 md:gap-y-4 md:pt-6">
                        {[
                            { v: '456', l: 'Michigan sites audited' },
                            { v: '1', l: 'Engineer on your project' },
                            { v: BUILD_RANGE_SHORT, l: 'Typical build' },
                        ].map((s) => (
                            <div key={s.l} className="md:flex md:items-baseline md:gap-2">
                                <dt className="sr-only">{s.l}</dt>
                                <dd className="text-sm font-semibold text-white md:text-base">{s.v}</dd>
                                <span
                                    aria-hidden="true"
                                    className="mt-0.5 block text-[11px] leading-tight text-white/40 md:mt-0 md:inline md:text-sm"
                                >
                                    {s.l}
                                </span>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}
