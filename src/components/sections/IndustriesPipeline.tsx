'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export interface PipelineIndustry {
    slug: string
    name: string
    includes: string
    tier: 1 | 2
    proof: string | null
    builds: { title: string; detail: string }[]
}

/**
 * Pick an industry; a spotlight moves across the three things I build for it.
 *
 * ⚠️ NOT A PIPELINE, ON PURPOSE. `builds` is ordered "most valuable first"
 * (lib/industries.ts), not intake -> work -> payment. The first draft labelled
 * each card with a stage, which put a client portal under "Getting paid". The
 * cards are numbered and lit in turn; no card claims a stage.
 *
 * ⚠️ NOTHING HERE MOVES WITH THE SCROLL. The section this replaces slid two card
 * rows in opposite directions off scroll position, and a reader called it
 * "criss crossing visuals ... a page scroll of doom". All motion is on a clock,
 * stops when the section is off screen or hovered, and is off entirely under
 * prefers-reduced-motion.
 *
 * ⚠️ PHONES SHOW TITLES ONLY. The home page has a measured height budget
 * (scripts/check-mobile-height.mjs); the first version of this section was
 * 1,453px on a phone and put the page 482px over it. Descriptions and the
 * `includes` line are `hidden md:block`, so they are still in the markup.
 *
 * ⚠️ EVERY INDUSTRY'S TEXT IS IN THE HTML. Inactive panels are `hidden`, not
 * unrendered, so a crawler or a model reading the page sees all of them (the
 * same rule IndustrySections.tsx states for the industry pages).
 */

const STEPS = 3
const STAGE_MS = 1800
const INDUSTRY_MS = STAGE_MS * 3 + 1200

// Whole class strings: Tailwind scans source, so `text-${c}` would not exist.
const ACCENT = [
    { text: 'text-neon-purple', ring: 'border-neon-purple/60', bg: 'bg-neon-purple', soft: 'bg-neon-purple/10', grad: 'from-neon-purple to-neon-pink' },
    { text: 'text-neon-pink', ring: 'border-neon-pink/60', bg: 'bg-neon-pink', soft: 'bg-neon-pink/10', grad: 'from-neon-pink to-neon-cyan' },
    { text: 'text-neon-cyan', ring: 'border-neon-cyan/60', bg: 'bg-neon-cyan', soft: 'bg-neon-cyan/10', grad: 'from-neon-cyan to-neon-blue' },
    { text: 'text-neon-blue', ring: 'border-neon-blue/60', bg: 'bg-neon-blue', soft: 'bg-neon-blue/10', grad: 'from-neon-blue to-neon-purple' },
] as const

export function IndustriesPipeline({ items, also }: { items: PipelineIndustry[]; also: readonly string[] }) {
    const sectionRef = useRef<HTMLElement>(null)
    const inView = useInView(sectionRef, { margin: '-120px' })
    const reduce = useReducedMotion()
    const [active, setActive] = useState(0)
    const [stage, setStage] = useState(0)
    const [paused, setPaused] = useState(false)
    // Once a visitor picks an industry, it stays picked: no carousel fighting them.
    const [chosen, setChosen] = useState(false)

    const running = inView && !paused && !reduce

    useEffect(() => {
        if (!running) return
        const t = setInterval(() => setStage((s) => (s + 1) % STEPS), STAGE_MS)
        return () => clearInterval(t)
    }, [running])

    useEffect(() => {
        if (!running || chosen || items.length < 2) return
        const t = setInterval(() => {
            setActive((a) => (a + 1) % items.length)
            setStage(0)
        }, INDUSTRY_MS)
        return () => clearInterval(t)
    }, [running, chosen, items.length])

    const pick = (i: number) => {
        setActive(i)
        setStage(0)
        setChosen(true)
    }

    const shownStage = reduce ? -1 : stage

    return (
        <section ref={sectionRef} className="py-14 md:py-28 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-secondary/30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-neon-purple/5 rounded-full blur-3xl" />

            <div className="relative z-10 container-custom">
                <div className="text-center mb-8 md:mb-14">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-sm font-medium mb-6">
                        Industries I Work With
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5">
                        Built for <span className="text-gradient-neon">Service Businesses</span>
                    </h2>
                    <p className="text-lg text-white/50 max-w-xl mx-auto">
                        Different trades, same three problems: getting work in, running it, getting paid.
                        The software changes shape; the problems do not.
                    </p>
                </div>

                <div
                    className="grid md:grid-cols-[260px_1fr] gap-4 md:gap-6"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    {/* industry picker: a scrolling chip row on phones, a list on desktop */}
                    <div role="tablist" aria-label="Industries" className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible -mx-4 px-4 md:mx-0 md:px-0 pb-1 md:pb-0 snap-x">
                        {items.map((it, i) => {
                            const a = ACCENT[i % ACCENT.length]
                            const on = i === active
                            return (
                                <button
                                    key={it.slug}
                                    role="tab"
                                    aria-selected={on}
                                    aria-controls={`ind-panel-${it.slug}`}
                                    onClick={() => pick(i)}
                                    className={`relative shrink-0 snap-start text-left rounded-xl border px-4 py-3 transition-colors duration-300 ${
                                        on ? `${a.ring} bg-secondary` : 'border-white/5 bg-secondary/50 hover:border-white/15'
                                    }`}
                                >
                                    <span className={`block text-sm md:text-[15px] font-semibold whitespace-nowrap md:whitespace-normal ${on ? 'text-white' : 'text-white/60'}`}>
                                        {it.name}
                                    </span>
                                    <span className={`mt-1 hidden md:inline-block text-[11px] uppercase tracking-wider ${it.tier === 1 ? a.text : 'text-white/35'}`}>
                                        {it.tier === 1 ? 'Proven' : 'Offer built'}
                                    </span>
                                    {on && !reduce && !chosen && running && (
                                        <motion.span
                                            key={`bar-${active}`}
                                            className={`absolute left-3 right-3 bottom-1 h-[2px] origin-left rounded-full ${a.bg}`}
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ duration: INDUSTRY_MS / 1000, ease: 'linear' }}
                                        />
                                    )}
                                </button>
                            )
                        })}
                    </div>

                    {/* the pipeline panels: all rendered, one shown */}
                    <div className="relative rounded-3xl border border-white/5 bg-secondary/70 backdrop-blur-sm p-5 md:p-9 md:min-h-[420px]">
                        {items.map((it, i) => {
                            const a = ACCENT[i % ACCENT.length]
                            const on = i === active
                            return (
                                <div key={it.slug} id={`ind-panel-${it.slug}`} role="tabpanel" hidden={!on}>
                                    <motion.p
                                        key={`inc-${on}`}
                                        initial={reduce ? false : { opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4 }}
                                        className="hidden md:block text-white/55 text-base mb-9 max-w-2xl"
                                    >
                                        {it.includes}
                                    </motion.p>

                                    {/* track + travelling job token (desktop) */}
                                    <div className="relative hidden md:block h-6 mb-6 mx-[calc(100%/6)]">
                                        <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10" />
                                        <motion.div
                                            className={`absolute top-1/2 left-0 h-px bg-gradient-to-r ${a.grad}`}
                                            animate={{ width: reduce ? '100%' : `${(Math.max(shownStage, 0) / 2) * 100}%` }}
                                            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                                        />
                                        {[0, 1, 2].map((s) => (
                                            <div
                                                key={s}
                                                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full border transition-colors duration-500 ${
                                                    s <= shownStage || reduce ? `${a.bg} border-transparent` : 'bg-background border-white/20'
                                                }`}
                                                style={{ left: `${s * 50}%` }}
                                            />
                                        ))}
                                        {!reduce && (
                                            <motion.div
                                                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                                                animate={{ left: `${shownStage * 50}%` }}
                                                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                                            >
                                                <span className={`block w-4 h-4 rounded-full ${a.bg} shadow-[0_0_18px_4px_rgba(255,255,255,0.25)]`} />
                                            </motion.div>
                                        )}
                                    </div>

                                    <ol className="grid md:grid-cols-3 gap-2 md:gap-4">
                                        {it.builds.map((b, s) => {
                                            const lit = reduce || s === shownStage
                                            return (
                                                <li
                                                    key={b.title}
                                                    className={`relative rounded-2xl border px-4 py-3 md:p-5 transition-all duration-500 ${
                                                        lit ? `${a.ring} ${a.soft}` : 'border-white/5 bg-background/40'
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-2 mb-1 md:mb-2">
                                                        <span className={`text-xs font-mono ${lit ? a.text : 'text-white/30'}`}>0{s + 1}</span>
                                                    </div>
                                                    <h3 className={`font-semibold text-base md:text-lg leading-snug md:mb-2 ${lit ? 'text-white' : 'text-white/75'}`}>
                                                        {b.title}
                                                    </h3>
                                                    <p className="hidden md:block text-sm text-white/45 leading-relaxed">{b.detail}</p>
                                                </li>
                                            )
                                        })}
                                    </ol>

                                    <div className="mt-6 md:mt-8 flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
                                        {it.proof ? (
                                            <p className="text-sm text-white/70 max-w-2xl border-l-2 pl-4 border-white/15">
                                                <span className={`font-semibold ${a.text}`}>Proof. </span>
                                                {it.proof}
                                            </p>
                                        ) : (
                                            <p className="text-sm text-white/40 max-w-2xl">
                                                No case study here yet. The page shows what I would build first.
                                            </p>
                                        )}
                                        <Link
                                            href={`/industries/${it.slug}`}
                                            className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold ${a.text} hover:underline`}
                                        >
                                            {it.name} <ArrowUpRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <p className="text-center text-white/35 text-sm mt-6 md:mt-10 max-w-3xl mx-auto">
                    <span className="hidden md:inline">I also work in {also.join(' · ')}.{' '}</span>
                    <span className="md:hidden">Plus {also.length} more industries.{' '}</span>
                    <Link href="/industries" className="text-white/60 hover:text-white underline underline-offset-4">
                        All industries
                    </Link>
                </p>
            </div>
        </section>
    )
}
