'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export interface ShowcaseProof {
    slug: string
    name: string
    proof: string | null
}

/**
 * "Watch the software run a plumber." A phone plays the three moments of a job
 * (it comes in, it gets done, it gets paid) for three industries.
 *
 * ⚠️ PINNED, AND SCROLL CHOOSES WHAT IS SHOWN — NOTHING SLIDES WITH THE SCROLL.
 * JD's call (19 Dec 2026). The section this line of work replaced moved two card
 * rows sideways off the scroll position, and a reader called that "a page scroll
 * of doom". Here scrolling only picks which of nine moments is lit; the page
 * itself holds still under position: sticky, then carries on after the last.
 * Every industry button jumps straight to its moments, so nobody has to scroll
 * through all nine.
 *
 * ⚠️ NOTHING HERE MAY CLIP OVERFLOW ABOVE THE STICKY ELEMENT. `overflow: hidden`
 * on any ancestor silently turns position: sticky into position: relative. The
 * glow sits in its own clipped layer for that reason.
 *
 * ⚠️ THE SCENES ARE ILLUSTRATIONS, LABELLED AS SUCH; THE PROOF IS NOT. The
 * messages and jobs on the phone are made-up examples of the software at work.
 * Every figure comes from `proof` in lib/industries.ts via the server wrapper,
 * and an industry with no case study says so rather than showing numbers.
 *
 * ⚠️ EVERY CAPTION IS IN THE HTML. All nine step captions are rendered and the
 * inactive ones are hidden, so a crawler sees the whole section.
 */

type Scene =
    | { kind: 'message'; screen: string; msg: string; meta: string; result: string }
    | { kind: 'schedule'; screen: string; job: string; meta: string }
    | { kind: 'doc'; screen: string; docKind: string; doc: string; body: string; stamp: string }

interface Story {
    slug: string
    label: string
    who: string
    accent: { text: string; bg: string; border: string; soft: string; glow: string; hex: string; shadow: string }
    steps: { title: string; sub: string; scene: Scene }[]
}

// Whole class strings: Tailwind scans source, so `text-${c}` would not exist.
const STORIES: Story[] = [
    {
        slug: 'home-and-trade-services', label: 'Trades', who: 'plumber',
        accent: { text: 'text-neon-purple', bg: 'bg-neon-purple', border: 'border-neon-purple', soft: 'bg-neon-purple/15', glow: 'bg-neon-purple', hex: '#bf5af2', shadow: 'shadow-[0_0_28px_rgba(191,90,242,0.45)]' },
        steps: [
            { title: 'Work comes in without you', sub: 'A text at 7:42 pm becomes a ticket.',
              scene: { kind: 'message', screen: 'Messages', msg: 'Hi, our water heater is leaking. Can someone come out today?', meta: 'Text to the shop number · 7:42 pm', result: 'Water heater leak, address and photos attached.' } },
            { title: 'The job gets scheduled', sub: 'On the calendar, crew assigned.',
              scene: { kind: 'schedule', screen: 'Schedule', job: 'Water heater leak', meta: '2:00 pm · crew assigned · materials on the ticket' } },
            { title: 'Invoice goes out, gets paid', sub: 'Raised from the finished job, not from memory.',
              scene: { kind: 'doc', screen: 'Invoices', docKind: 'Invoice', doc: 'Water heater repair', body: 'Raised from the completed job. Contractor payout calculated.', stamp: 'Paid' } },
        ],
    },
    {
        slug: 'health-wellness-and-beauty', label: 'Wellness', who: 'med spa',
        accent: { text: 'text-neon-pink', bg: 'bg-neon-pink', border: 'border-neon-pink', soft: 'bg-neon-pink/15', glow: 'bg-neon-pink', hex: '#ff2d92', shadow: 'shadow-[0_0_28px_rgba(255,45,146,0.45)]' },
        steps: [
            { title: 'Booking that works on a phone', sub: 'After hours, without a phone call.',
              scene: { kind: 'message', screen: 'Booking', msg: 'Can I book a facial for Thursday after 5?', meta: 'From a phone, after hours', result: 'Thursday 5:30 held, deposit requested.' } },
            { title: 'Intake before they arrive', sub: 'Forms done, attached to the client.',
              scene: { kind: 'schedule', screen: 'Thursday', job: 'Intake form complete', meta: 'Before they arrive · on the client record, not a clipboard' } },
            { title: 'Recall and packages', sub: 'Who is due back, told automatically.',
              scene: { kind: 'doc', screen: 'Clients', docKind: 'Recall', doc: 'Due back in 6 weeks', body: 'Reminder sent automatically. Package balance correct without a spreadsheet.', stamp: 'Sent' } },
        ],
    },
    {
        slug: 'real-estate-and-property', label: 'Property', who: 'property manager',
        accent: { text: 'text-neon-cyan', bg: 'bg-neon-cyan', border: 'border-neon-cyan', soft: 'bg-neon-cyan/10', glow: 'bg-neon-cyan', hex: '#00ffff', shadow: 'shadow-[0_0_28px_rgba(0,255,255,0.35)]' },
        steps: [
            { title: 'A repair request comes in', sub: 'An email becomes a work order.',
              scene: { kind: 'message', screen: 'Maintenance', msg: 'Kitchen sink is leaking under the cabinet. Unit 4B.', meta: 'Tenant request by email', result: 'Work order opened for Unit 4B.' } },
            { title: 'The vendor gets scheduled', sub: 'Tenant told, nobody chasing.',
              scene: { kind: 'schedule', screen: 'Work orders', job: 'Unit 4B · sink leak', meta: 'Vendor scheduled · tenant notified' } },
            { title: 'The owner sees it', sub: 'Billed and reported, no phone call.',
              scene: { kind: 'doc', screen: 'Owners', docKind: 'Owner report', doc: 'Repair billed to the property', body: 'Cost and photos on the owner statement.', stamp: 'Done' } },
        ],
    },
]

const MOMENTS = STORIES.flatMap((s, si) => s.steps.map((_, k) => ({ si, k })))
const N = MOMENTS.length
const NAV = 80 // the fixed navbar, h-20
// The track's height classes spell out N = 9 and NAV = 80, because Tailwind only
// generates classes it can read in the source. This throws in development if a
// story gains or loses a step without them being updated.
if (process.env.NODE_ENV !== 'production' && N !== 9) throw new Error(`IndustriesShowcase: ${N} moments; update the h-[calc(9*...)] classes`)

export function IndustriesShowcase({
    proofs, others, also,
}: { proofs: ShowcaseProof[]; others: { slug: string; name: string }[]; also: readonly string[] }) {
    const track = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const [m, setM] = useState(0)
    const { scrollYProgress } = useScroll({ target: track, offset: [`start ${NAV}px`, 'end end'] })
    useMotionValueEvent(scrollYProgress, 'change', (p) => {
        const next = Math.min(N - 1, Math.max(0, Math.floor(p * N)))
        setM((cur) => (cur === next ? cur : next))
    })

    const { si, k } = MOMENTS[m]
    const story = STORIES[si]
    const step = story.steps[k]
    const proofOf = (slug: string) => proofs.find((p) => p.slug === slug)

    /** Scroll so moment `i` is the one lit: the middle of its slice of the track. */
    const jump = (i: number) => {
        const el = track.current
        if (!el) return
        const travel = el.offsetHeight - (window.innerHeight - NAV)
        const top = window.scrollY + el.getBoundingClientRect().top - NAV + ((i + 0.5) / N) * travel
        window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
    }

    const fade = reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 } }

    return (
        <section aria-labelledby="industries-heading" className="relative">
            {/* The scroll track: N slices of --step, plus one screen to pin across. */}
            <div
                ref={track}
                data-industries-track
                className="relative h-[calc(9*24svh+100svh-80px)] md:h-[calc(9*34vh+100vh-80px)]"
            >
                <div className="sticky overflow-hidden" style={{ top: NAV, height: `calc(100svh - ${NAV}px)` }}>
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-secondary/30" />
                    <div
                        aria-hidden
                        className={`absolute right-[8%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[120px] opacity-20 transition-colors duration-700 ${story.accent.glow}`}
                    />

                    <div className="relative z-10 container-custom h-full flex flex-col md:flex-row md:items-center gap-3 md:gap-16 py-4 md:py-8">
                        {/* words */}
                        <div className="md:flex-1 flex flex-col gap-3 md:gap-7 min-w-0">
                            <p className="text-[11px] md:text-sm uppercase tracking-[0.18em] text-neon-cyan">Industries I work with</p>
                            <h2 id="industries-heading" className="text-[26px] leading-[1.1] md:text-5xl lg:text-6xl font-bold tracking-tight">
                                Watch the software <br className="hidden md:block" />
                                run a{' '}
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.span key={story.who} className={`inline-block ${story.accent.text}`} {...fade} transition={{ duration: 0.3 }}>
                                        {story.who}.
                                    </motion.span>
                                </AnimatePresence>
                            </h2>

                            <div
                                className="relative grid grid-cols-3 md:inline-grid md:self-start p-1 rounded-full border border-white/10 bg-white/[0.03]"
                                role="group"
                                aria-label="Choose an industry"
                            >
                                {STORIES.map((s, i) => {
                                    const on = i === si
                                    return (
                                        <motion.button
                                            key={s.slug}
                                            type="button"
                                            aria-pressed={on}
                                            animate={on && !reduce ? { scale: [1, 1.1, 0.98, 1] } : { scale: 1 }}
                                            transition={{ duration: 0.45, ease: 'easeOut' }}
                                            onClick={() => jump(MOMENTS.findIndex((x) => x.si === i))}
                                            className={`relative min-h-[46px] md:min-h-[44px] px-2 md:px-7 rounded-full text-[15px] md:text-sm font-medium text-center transition-colors duration-300 ${
                                                on ? 'text-white' : 'text-white/50 hover:text-white/80'
                                            }`}
                                        >
                                            {/* the highlight slides between tabs (shared layoutId) */}
                                            {on && (
                                                <motion.span
                                                    layoutId="industry-pill"
                                                    aria-hidden
                                                    className={`absolute inset-0 rounded-full border overflow-hidden ${s.accent.border} ${s.accent.soft} ${s.accent.shadow}`}
                                                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                                                >
                                                    {/* how far through this industry's three moments */}
                                                    <span className="absolute left-4 right-4 bottom-[5px] h-[2px] rounded-full bg-white/15 overflow-hidden">
                                                        <motion.span
                                                            className={`block h-full rounded-full ${s.accent.bg}`}
                                                            initial={false}
                                                            animate={{ width: `${((k + 1) / 3) * 100}%` }}
                                                            transition={{ duration: reduce ? 0 : 0.4 }}
                                                        />
                                                    </span>
                                                </motion.span>
                                            )}
                                            {/* the pop: a ring bursts out when this tab comes into focus */}
                                            {on && !reduce && (
                                                <motion.span
                                                    key={`burst-${si}`}
                                                    aria-hidden
                                                    className={`absolute inset-0 rounded-full border-2 pointer-events-none ${s.accent.border}`}
                                                    initial={{ opacity: 0.9, scale: 1 }}
                                                    animate={{ opacity: 0, scale: 1.45 }}
                                                    transition={{ duration: 0.7, ease: 'easeOut' }}
                                                />
                                            )}
                                            <motion.span
                                                key={on ? `on-${si}` : 'off'}
                                                className="relative z-10 inline-block"
                                                animate={on && !reduce ? { scale: [1, 1.22, 0.96, 1] } : { scale: 1 }}
                                                transition={{ duration: 0.5, ease: 'easeOut' }}
                                            >
                                                {s.label}
                                            </motion.span>
                                        </motion.button>
                                    )
                                })}
                            </div>

                            {/* progress through all nine moments */}
                            <div className="flex gap-1" aria-hidden>
                                {MOMENTS.map((x, i) => (
                                    <span key={i} className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${i <= m ? STORIES[x.si].accent.bg : 'bg-white/10'}`} />
                                ))}
                            </div>

                            {/* desktop: the three steps of the current industry */}
                            <ol className="hidden md:flex flex-col gap-5 mt-1">
                                {story.steps.map((s, i) => (
                                    <li key={s.title} className={`flex gap-4 items-baseline transition-opacity duration-300 ${i === k ? 'opacity-100' : 'opacity-35'}`}>
                                        <span className={`font-mono text-sm ${i === k ? story.accent.text : 'text-white/40'}`}>0{i + 1}</span>
                                        <span>
                                            <span className="block text-xl font-semibold">{s.title}</span>
                                            <span className="block text-sm text-white/50 mt-1">{s.sub}</span>
                                        </span>
                                    </li>
                                ))}
                            </ol>

                            <ProofLine proof={proofOf(story.slug)} accentText={story.accent.text} className="hidden md:flex" />
                        </div>

                        {/* the phone */}
                        <div className="flex-1 md:flex-none min-h-0 flex items-center justify-center">
                            <Phone scene={step.scene} accent={story.accent} sceneKey={`${si}-${k}`} reduce={!!reduce} />
                        </div>

                        {/* phones: the current step under the phone */}
                        <div className="md:hidden text-center min-h-[64px]">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={`${si}-${k}`} {...fade} transition={{ duration: 0.25 }}>
                                    <p className="text-[17px] font-semibold leading-snug">
                                        <span className={`font-mono text-xs mr-2 ${story.accent.text}`}>0{k + 1}</span>
                                        {step.title}
                                    </p>
                                    <p className="text-sm text-white/50 mt-1">{step.sub}</p>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* after the pin: every caption in the markup, the proof on phones, the rest */}
            <div className="container-custom pb-14 md:pb-24 pt-6 md:pt-10">
                <ul className="sr-only">
                    {STORIES.map((s) => (
                        <li key={s.slug}>
                            {s.label}: {s.steps.map((x) => `${x.title}. ${x.sub}`).join(' ')}
                        </li>
                    ))}
                </ul>
                <div className="md:hidden mb-6">
                    <ProofLine proof={proofOf('home-and-trade-services')} accentText="text-neon-purple" className="flex" />
                </div>
                <p className="text-center text-white/40 text-sm max-w-3xl mx-auto leading-relaxed">
                    The phone shows examples of the software at work.{' '}
                    <span className="hidden md:inline">
                        I also build for {others.map((o) => o.name).join(', ')}, and work in {also.join(' · ')}.{' '}
                    </span>
                    <span className="md:hidden">Plus {others.length + also.length} more industries.{' '}</span>
                    <Link href="/industries" className="text-white/70 hover:text-white underline underline-offset-4">All industries</Link>
                </p>
            </div>
        </section>
    )
}

function ProofLine({ proof, accentText, className = '' }: { proof?: ShowcaseProof; accentText: string; className?: string }) {
    if (!proof) return null
    return (
        <div className={`${className} flex-col gap-2 max-w-xl`}>
            <p className="text-sm text-white/65 leading-relaxed">
                {proof.proof ? (
                    <><span className={`font-semibold ${accentText}`}>Proof. </span>{proof.proof}</>
                ) : (
                    <>No case study here yet, so no numbers. This is the system I would build first.</>
                )}
            </p>
            <Link href={`/industries/${proof.slug}`} className={`inline-flex items-center gap-1 text-sm font-semibold ${accentText} hover:underline`}>
                {proof.name} <ArrowUpRight className="w-4 h-4" />
            </Link>
        </div>
    )
}

function Phone({ scene, accent, sceneKey, reduce }: { scene: Scene; accent: Story['accent']; sceneKey: string; reduce: boolean }) {
    const pop = (d = 0) => (reduce ? {} : {
        initial: { opacity: 0, y: 14, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.45, delay: d, ease: [0.2, 0.8, 0.2, 1] as const },
    })
    return (
        <div
            aria-hidden
            className="relative h-full max-h-[620px] md:h-[min(620px,calc(100svh-200px))] rounded-[40px] md:rounded-[44px] bg-[#15151d] border border-white/10 p-3 shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
            style={{ aspectRatio: '1 / 2' }}
        >
            <div className="h-full w-full rounded-[30px] md:rounded-[32px] bg-[#0e0e14] overflow-hidden flex flex-col">
                <div className="h-11 md:h-14 shrink-0 flex items-center justify-center text-[11px] md:text-xs text-white/40 border-b border-white/5">
                    {scene.screen}
                </div>
                <div key={sceneKey} className="flex-1 p-3 md:p-4 flex flex-col gap-2.5 md:gap-3 text-left min-h-0">
                    {scene.kind === 'message' && (
                        <>
                            <motion.div {...pop()} className="self-start max-w-[88%] bg-[#262633] rounded-[18px] rounded-bl-md px-3 py-2.5 text-[12px] md:text-sm leading-snug">
                                {scene.msg}
                            </motion.div>
                            <motion.p {...pop(0.1)} className="text-[10px] md:text-[11px] text-white/40">{scene.meta}</motion.p>
                            <motion.div {...pop(0.35)} className={`mt-auto rounded-xl border ${accent.border} bg-white/[0.03] px-3 py-2.5 text-[11px] md:text-[13px] leading-snug`}>
                                <span className={`font-semibold ${accent.text}`}>Ticket created. </span>{scene.result}
                            </motion.div>
                        </>
                    )}
                    {scene.kind === 'schedule' && (
                        <>
                            <motion.p {...pop()} className="text-[10px] md:text-xs uppercase tracking-[0.1em] text-white/40">Today</motion.p>
                            <div className="h-8 md:h-10 rounded-lg bg-white/[0.04]" />
                            <motion.div {...pop(0.15)} className={`rounded-xl px-3 py-3 border-l-[3px] ${accent.border} ${accent.soft}`}>
                                <p className="font-semibold text-[13px] md:text-[15px]">{scene.job}</p>
                                <p className="text-[10px] md:text-xs text-white/55 mt-1 leading-snug">{scene.meta}</p>
                            </motion.div>
                            <div className="h-8 md:h-10 rounded-lg bg-white/[0.04]" />
                            <div className="h-8 md:h-10 rounded-lg bg-white/[0.04]" />
                        </>
                    )}
                    {scene.kind === 'doc' && (
                        <motion.div {...pop()} className="relative rounded-2xl bg-zinc-100 text-background p-4 pb-14 md:p-5 md:pb-16">
                            <p className="text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-zinc-500">{scene.docKind}</p>
                            <p className="font-bold text-[15px] md:text-lg mt-1 leading-tight">{scene.doc}</p>
                            <div className="h-px bg-zinc-300 my-3" />
                            <p className="text-[11px] md:text-[13px] leading-relaxed text-zinc-700">{scene.body}</p>
                            <motion.span
                                {...(reduce ? {} : { initial: { opacity: 0, scale: 1.8, rotate: -14 }, animate: { opacity: 1, scale: 1, rotate: -14 }, transition: { delay: 0.3, duration: 0.4 } })}
                                style={reduce ? { transform: 'rotate(-14deg)' } : undefined}
                                className="absolute right-3 bottom-3 border-[3px] border-green-600 text-green-600 font-extrabold uppercase tracking-[0.1em] text-sm md:text-base px-2 py-0.5 rounded-md"
                            >
                                {scene.stamp}
                            </motion.span>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    )
}
