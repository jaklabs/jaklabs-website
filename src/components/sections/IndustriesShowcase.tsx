'use client'

import { useEffect, useRef, useState } from 'react'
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
    // ⚠️ HYDRATION: useReducedMotion() is null on the server and TRUE on the first browser
    // render for a reduced-motion visitor, so branching on it directly made the two disagree
    // (React #425, the whole page re-rendered client-side; found by the Hallmark audit,
    // 19 Dec). Read it only once mounted: the first render matches the server, then flips.
    const prefersReduced = useReducedMotion()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])
    const reduce = mounted && !!prefersReduced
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
                className="relative h-[calc(9*24*var(--svh)+100*var(--svh)-80px)] md:h-[calc(9*34vh+100vh-80px)]"
            >
                <div className="sticky overflow-hidden" style={{ top: NAV, height: `calc(100 * var(--svh) - ${NAV}px)` }}>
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

            {/* ⚠️ ON PHONES, THE PIN AND THEN THIS LIST: BOTH (JD, 21 Dec 2026). The
                list was first written to REPLACE the pin on phones, to get the home
                page under check:mobile's 9,300px budget. JD wanted the pin kept,
                with the list below it, and said the budget can break for it. Each
                industry is one tappable row with its three moments and its proof. */}
            <div className="container-custom pt-10 md:hidden">
                <h2 className="text-[26px] font-bold leading-[1.1] tracking-tight">Built for the way your business already works</h2>
                <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                    {STORIES.map((s) => {
                        const pr = proofOf(s.slug)
                        return (
                            <li key={s.slug}>
                                <Link
                                    href={`/industries/${s.slug}`}
                                    className="flex items-start justify-between gap-4 py-5 active:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-purple"
                                >
                                    <span className="min-w-0">
                                        <span className={`block text-lg font-semibold ${s.accent.text}`}>{pr?.name ?? s.label}</span>
                                        <span className="mt-1 block text-[15px] leading-relaxed text-white/70">
                                            {s.steps.map((x, i) => (i ? x.title.charAt(0).toLowerCase() + x.title.slice(1) : x.title)).join(', then ')}.
                                        </span>
                                        <span className="mt-2 block text-sm leading-relaxed text-white/50">
                                            {pr?.proof ?? 'No case study here yet, so no numbers.'}
                                        </span>
                                    </span>
                                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-white/40" aria-hidden />
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </div>

            {/* after the pin: every caption in the markup, the rest */}
            <div className="container-custom pb-14 md:pb-24 pt-6 md:pt-10">
                <ul className="sr-only">
                    {STORIES.map((s) => (
                        <li key={s.slug}>
                            {s.label}: {s.steps.map((x) => `${x.title}. ${x.sub}`).join(' ')}
                        </li>
                    ))}
                </ul>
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

/**
 * The phone. Each scene plays out like the real app, in sequence, and replays
 * whenever scrolling brings its moment back (the scene is keyed by moment).
 *
 * ⚠️ SEQUENCED BY A PHASE COUNTER, NOT BY STACKED DELAYS. A typing bubble has to
 * be REPLACED by the message, which a delay cannot express; `usePhases` steps
 * 0..n on a timer and each element appears from the phase it belongs to. Under
 * reduced motion it starts at the last phase, so everything is simply there.
 */
function usePhases(count: number, stepMs: number, reduce: boolean) {
    const [phase, setPhase] = useState(0) // never from `reduce`: must match the server
    useEffect(() => {
        if (reduce) { setPhase(count); return }
        setPhase(0)
        const ids = Array.from({ length: count }, (_, i) => setTimeout(() => setPhase(i + 1), stepMs * (i + 1)))
        return () => ids.forEach(clearTimeout)
    }, [count, stepMs, reduce])
    return phase
}

const EASE = [0.2, 0.8, 0.2, 1] as const
const rise = (reduce: boolean, d = 0) => (reduce ? { initial: false as const } : {
    initial: { opacity: 0, y: 16, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.45, delay: d, ease: EASE },
})

function Phone({ scene, accent, sceneKey, reduce }: { scene: Scene; accent: Story['accent']; sceneKey: string; reduce: boolean }) {
    return (
        <div
            aria-hidden
            className="relative h-full max-h-[620px] md:h-[min(620px,calc(100svh-200px))] aspect-[1/2] [@media(max-height:720px)]:aspect-[5/8] rounded-[40px] md:rounded-[44px] bg-[#15151d] border border-white/10 p-3 shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
        >
            <div className="relative h-full w-full rounded-[30px] md:rounded-[32px] bg-[#0e0e14] overflow-hidden flex flex-col">
                <div className="h-11 md:h-14 shrink-0 flex items-center justify-center text-[11px] md:text-xs text-white/40 border-b border-white/5">
                    {scene.screen}
                </div>
                <div key={sceneKey} className="relative flex-1 p-3 md:p-4 flex flex-col gap-2.5 md:gap-3 text-left min-h-0">
                    {scene.kind === 'message' && <MessageScene scene={scene} accent={accent} reduce={reduce} />}
                    {scene.kind === 'schedule' && <ScheduleScene scene={scene} accent={accent} reduce={reduce} />}
                    {scene.kind === 'doc' && <DocScene scene={scene} accent={accent} reduce={reduce} />}
                </div>
            </div>
        </div>
    )
}

type Of<K extends Scene['kind']> = Extract<Scene, { kind: K }>

function MessageScene({ scene, accent, reduce }: { scene: Of<'message'>; accent: Story['accent']; reduce: boolean }) {
    // 1 banner · 2 message replaces typing · 3 meta · 4 reading shimmer · 5 ticket
    const p = usePhases(5, 380, reduce)
    return (
        <>
            {p >= 1 && (
                <motion.div {...(reduce ? {} : { initial: { y: -40, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { type: 'spring', stiffness: 420, damping: 30 } })}
                    className="flex items-center gap-2 rounded-xl bg-white/[0.06] border border-white/10 px-2.5 py-1.5 text-[10px] md:text-[11px] text-white/70 [@media(max-height:720px)]:hidden">
                    <span className={`w-1.5 h-1.5 rounded-full ${accent.bg}`} />
                    New {scene.screen === 'Messages' ? 'message' : 'request'}
                    <span className="ml-auto text-white/35">now</span>
                </motion.div>
            )}
            <AnimatePresence mode="wait" initial={false}>
                {p < 2 ? (
                    <motion.div key="typing" exit={reduce ? undefined : { opacity: 0, scale: 0.9 }} transition={{ duration: 0.15 }}
                        className="self-start bg-[#262633] rounded-[18px] rounded-bl-md px-3.5 py-3 flex gap-1">
                        {[0, 1, 2].map((d) => (
                            <motion.span key={d} className="w-1.5 h-1.5 rounded-full bg-white/60"
                                animate={reduce ? undefined : { y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.12 }} />
                        ))}
                    </motion.div>
                ) : (
                    <motion.div key="msg" {...rise(reduce)} className="self-start max-w-[88%] bg-[#262633] rounded-[18px] rounded-bl-md px-3 py-2.5 text-[12px] md:text-sm leading-snug">
                        {scene.msg}
                    </motion.div>
                )}
            </AnimatePresence>
            {p >= 3 && <motion.p {...rise(reduce)} className="text-[10px] md:text-[11px] text-white/40 [@media(max-height:720px)]:hidden">{scene.meta}</motion.p>}
            <div className="mt-auto">
                <AnimatePresence mode="wait" initial={false}>
                    {p === 4 && (
                        <motion.div key="reading" exit={{ opacity: 0 }} className="relative overflow-hidden rounded-xl bg-white/[0.04] px-3 py-2.5 text-[11px] md:text-xs text-white/45">
                            Reading the message…
                            <motion.span className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                                initial={{ x: '-100%' }} animate={{ x: '250%' }} transition={{ duration: 0.8, repeat: Infinity }} />
                        </motion.div>
                    )}
                    {p >= 5 && (
                        <motion.div key="ticket" {...(reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { type: 'spring', stiffness: 300, damping: 24 } })}
                            className={`flex gap-2.5 items-start rounded-xl border ${accent.border} bg-white/[0.03] px-3 py-2.5 text-[11px] md:text-[13px] leading-snug`}>
                            <Check accent={accent} reduce={reduce} />
                            <span><span className={`font-semibold ${accent.text}`}>Ticket created. </span>{scene.result}</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    )
}

function ScheduleScene({ scene, accent, reduce }: { scene: Of<'schedule'>; accent: Story['accent']; reduce: boolean }) {
    // 1 slots · 2 job drops into 2:00 · 3 slot pulse · 4 chip
    const p = usePhases(4, 330, reduce)
    const slots = ['8:00', '10:00', '12:00', '2:00', '4:00']
    return (
        <>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.1em] text-white/40">Today</p>
            <div className="flex flex-col gap-1.5 md:gap-2">
                {slots.map((t, i) => (
                    <motion.div key={t} {...(reduce ? {} : { initial: { opacity: 0, x: -10 }, animate: { opacity: 1, x: 0 }, transition: { delay: i * 0.05 } })}
                        className={`flex items-stretch gap-2 ${t !== '10:00' && t !== '2:00' ? '[@media(max-height:720px)]:hidden' : ''}`}>
                        <span className="w-9 shrink-0 pt-1.5 text-[9px] md:text-[10px] font-mono text-white/30">{t}</span>
                        {t === '2:00' ? (
                            <div className="relative flex-1 min-h-[52px] md:min-h-[64px] rounded-xl bg-white/[0.03]">
                                {p >= 3 && !reduce && (
                                    <motion.span className={`absolute inset-0 rounded-xl border-2 ${accent.border}`}
                                        initial={{ opacity: 0.9, scale: 1 }} animate={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.7 }} />
                                )}
                                {p >= 2 && (
                                    <motion.div {...(reduce ? {} : { initial: { y: -70, opacity: 0, rotate: -3 }, animate: { y: 0, opacity: 1, rotate: 0 }, transition: { type: 'spring', stiffness: 360, damping: 20 } })}
                                        className={`h-full rounded-xl px-2.5 py-2 border-l-[3px] ${accent.border} ${accent.soft}`}>
                                        <p className="font-semibold text-[12px] md:text-[14px] leading-tight">{scene.job}</p>
                                        <p className="text-[9px] md:text-[11px] text-white/55 mt-0.5 leading-snug">{scene.meta}</p>
                                    </motion.div>
                                )}
                            </div>
                        ) : (
                            <div className="flex-1 h-7 md:h-9 rounded-lg bg-white/[0.04]" />
                        )}
                    </motion.div>
                ))}
            </div>
            {p >= 4 && (
                <motion.div {...(reduce ? {} : { initial: { opacity: 0, scale: 0.6 }, animate: { opacity: 1, scale: [0.6, 1.1, 1] }, transition: { duration: 0.4 } })}
                    className="mt-auto self-start flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 pl-1 pr-3 py-1 text-[10px] md:text-[11px] text-white/75">
                    <span className={`w-5 h-5 rounded-full ${accent.bg} text-background text-[9px] font-bold flex items-center justify-center`}>✓</span>
                    Scheduled and notified
                </motion.div>
            )}
        </>
    )
}

function DocScene({ scene, accent, reduce }: { scene: Of<'doc'>; accent: Story['accent']; reduce: boolean }) {
    // 1-3 lines fill · 4 sending bar · 5 stamp + shake
    const p = usePhases(5, 300, reduce)
    const lines = scene.body.split('. ').filter(Boolean).map((l) => l.replace(/\.$/, ''))
    return (
        <>
            <motion.div
                {...(reduce ? {} : { initial: { opacity: 0, y: 40 }, animate: p >= 5 ? { opacity: 1, y: 0, x: [0, -5, 5, -3, 0] } : { opacity: 1, y: 0 }, transition: { duration: 0.4, ease: EASE } })}
                className="relative rounded-2xl bg-zinc-100 text-background p-4 pb-14 md:p-5 md:pb-16 overflow-hidden">
                <p className="text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-zinc-500">{scene.docKind}</p>
                <p className="font-bold text-[15px] md:text-lg mt-1 leading-tight">{scene.doc}</p>
                <div className="h-px bg-zinc-300 my-3" />
                <ul className="flex flex-col gap-1.5">
                    {lines.map((l, i) => (
                        <li key={l} className={`flex items-start gap-2 text-[11px] md:text-[13px] leading-snug text-zinc-700 ${i > 0 ? '[@media(max-height:720px)]:hidden' : ''}`}>
                            {p >= i + 1 ? (
                                <motion.span {...rise(reduce)} className="flex gap-2"><span className={`mt-[5px] w-1.5 h-1.5 shrink-0 rounded-full ${accent.bg}`} />{l}.</motion.span>
                            ) : (
                                <span className="h-3 w-full rounded bg-zinc-200" />
                            )}
                        </li>
                    ))}
                </ul>
                {p >= 4 && p < 5 && !reduce && (
                    <div className="absolute left-4 right-4 bottom-5 h-1.5 rounded-full bg-zinc-200 overflow-hidden">
                        <motion.div className={`h-full ${accent.bg}`} initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 0.3 }} />
                    </div>
                )}
                {p >= 5 && (
                    <motion.span
                        {...(reduce ? {} : { initial: { opacity: 0, scale: 2.2, rotate: -14 }, animate: { opacity: 1, scale: 1, rotate: -14 }, transition: { type: 'spring', stiffness: 500, damping: 18 } })}
                        style={reduce ? { transform: 'rotate(-14deg)' } : undefined}
                        className="absolute right-3 bottom-3 border-[3px] border-green-600 text-green-600 font-extrabold uppercase tracking-[0.1em] text-sm md:text-base px-2 py-0.5 rounded-md"
                    >
                        {scene.stamp}
                    </motion.span>
                )}
            </motion.div>
            {p >= 5 && (
                <motion.p {...rise(reduce, 0.2)} className="text-[10px] md:text-[11px] text-white/40 text-center [@media(max-height:720px)]:hidden">
                    {scene.docKind === 'Invoice' ? 'Sent from the finished job' : 'Done without a phone call'}
                </motion.p>
            )}
        </>
    )
}

function Check({ accent, reduce }: { accent: Story['accent']; reduce: boolean }) {
    return (
        <span className={`mt-0.5 w-4 h-4 shrink-0 rounded-full ${accent.bg} flex items-center justify-center`}>
            <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
                <motion.path d="M2.5 6.5l2.2 2.2L9.5 3.8" stroke="#0a0a0f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.15 }} />
            </svg>
        </span>
    )
}
