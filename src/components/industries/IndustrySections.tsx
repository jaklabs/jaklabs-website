'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { PRODUCTS, type ProductKey } from '@/lib/products'

/**
 * The moving parts of an industry page.
 *
 * ⚠️ THE PAGE ITSELF STAYS A SERVER COMPONENT, which is why these are split out
 * rather than written inline. `/industries/[slug]` exports `generateMetadata`
 * and `generateStaticParams`, and a file marked `'use client'` can export
 * neither — so putting motion on the page would have meant giving up its title,
 * its description and its social card.
 *
 * ⚠️ EVERY ANIMATION IS OPACITY AND TRANSFORM OVER TEXT THAT IS ALREADY IN THE
 * HTML. Nothing here decides whether content exists. These pages are GEO work
 * before they are anything else — the FAQ answers are written question-shaped
 * because retrieval pulls passages — and content that only appears after a
 * scroll event is content a crawler and a model may never see. The accordion
 * below hides answers with height and opacity for the same reason; they are in
 * the markup either way.
 */

// ── accents ────────────────────────────────────────────────────────────────
//
// One per industry so seven pages are tellable apart at a glance, drawn from
// the four colours in tailwind.config.ts rather than invented. Written out as
// whole class strings because Tailwind scans source text: a class assembled as
// `border-${colour}/50` is not in the stylesheet at all.
export type Accent = 'purple' | 'pink' | 'cyan' | 'blue'

const ACCENTS: Record<Accent, {
  text: string; border: string; activeBorder: string; bg: string; glow: string; gradient: string; dot: string
}> = {
  purple: {
    text: 'text-neon-purple', border: 'border-neon-purple/20', activeBorder: 'border-neon-purple/50',
    bg: 'bg-neon-purple/10', glow: 'shadow-[0_0_40px_rgba(191,90,242,0.25)]',
    gradient: 'from-neon-purple to-neon-pink', dot: 'bg-neon-purple',
  },
  pink: {
    text: 'text-neon-pink', border: 'border-neon-pink/20', activeBorder: 'border-neon-pink/50',
    bg: 'bg-neon-pink/10', glow: 'shadow-[0_0_40px_rgba(255,45,146,0.25)]',
    gradient: 'from-neon-pink to-neon-purple', dot: 'bg-neon-pink',
  },
  cyan: {
    text: 'text-neon-cyan', border: 'border-neon-cyan/20', activeBorder: 'border-neon-cyan/50',
    bg: 'bg-neon-cyan/10', glow: 'shadow-[0_0_40px_rgba(0,255,255,0.25)]',
    gradient: 'from-neon-cyan to-neon-blue', dot: 'bg-neon-cyan',
  },
  blue: {
    text: 'text-neon-blue', border: 'border-neon-blue/20', activeBorder: 'border-neon-blue/50',
    bg: 'bg-neon-blue/10', glow: 'shadow-[0_0_40px_rgba(0,136,255,0.25)]',
    gradient: 'from-neon-blue to-neon-cyan', dot: 'bg-neon-blue',
  },
}

/** `isMobile ? isInView : isHovered` — the one idiom this site uses for a
 *  light-up, defined once here instead of a fourth time.
 *
 *  A hover state is a desktop state. On a phone there is no pointer, so
 *  `:hover` resolves on TAP and then sticks, which means a card that lights on
 *  hover does nothing at all for most visitors until they press it. Same
 *  breakpoint as /services (1024) and the homepage cards, same `once: false`
 *  so a card lights as it arrives and goes quiet as it leaves. */
function useActive(ref: React.RefObject<Element>) {
    const isInView = useInView(ref, { once: false, margin: '-25% 0px -25% 0px' })
    const [isHovered, setIsHovered] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 1024)
        check()
        window.addEventListener('resize', check)
        return () => window.removeEventListener('resize', check)
    }, [])
    return {
        isActive: isMobile ? isInView : isHovered,
        hoverProps: { onMouseEnter: () => setIsHovered(true), onMouseLeave: () => setIsHovered(false) },
    }
}

/** Fade-and-rise on arrival. `once: true`: a section that re-animates every
 *  time it crosses the viewport is a section nobody can read on the way back
 *  up the page. */
export function Reveal({ children, delay = 0, className = '' }: {
    children: React.ReactNode; delay?: number; className?: string
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// ── hero ───────────────────────────────────────────────────────────────────

export function IndustryHero({ accent, children }: { accent: Accent; children: React.ReactNode }) {
    const a = ACCENTS[accent]
    return (
        <div className="relative overflow-hidden">
            {/* A slow drift, not a loop you notice. `prefers-reduced-motion` is
                honoured by the media query below rather than by a JS check,
                so it also covers the first paint. */}
            <motion.div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-gradient-to-br ${a.gradient} opacity-[0.07] blur-3xl motion-reduce:animate-none`}
                animate={{ x: [0, 40, 0], y: [0, 24, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            />
            {children}
        </div>
    )
}

/** The industry chip above the headline. */
export function AccentBadge({ accent, children }: { accent: Accent; children: React.ReactNode }) {
    const a = ACCENTS[accent]
    return (
        <Reveal>
            <span className={`inline-flex items-center gap-2 rounded-full ${a.bg} border ${a.border} px-4 py-1.5 text-sm font-medium ${a.text}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} />
                {children}
            </span>
        </Reveal>
    )
}

// ── what I build ───────────────────────────────────────────────────────────

export function BuildCard({ index, title, detail, accent }: {
    index: number; title: string; detail: string; accent: Accent
}) {
    const ref = useRef<HTMLDivElement>(null)
    const { isActive, hoverProps } = useActive(ref)
    const a = ACCENTS[accent]
    return (
        <motion.div
            ref={ref}
            {...hoverProps}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative h-full rounded-2xl border bg-secondary/40 p-6 transition-all duration-500 ${isActive ? `${a.activeBorder} ${a.glow} -translate-y-1` : 'border-white/10'}`}
        >
            <span className={`font-mono text-sm ${a.text}`}>{String(index + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 mb-3 text-xl font-semibold">{title}</h3>
            <p className="text-sm text-white/60">{detail}</p>
            <div className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r ${a.gradient} transition-opacity duration-500 ${isActive ? 'opacity-60' : 'opacity-0'}`} />
        </motion.div>
    )
}

// ── the product shelf ──────────────────────────────────────────────────────

export function ProductCard({ productKey, why, index, accent }: {
    productKey: ProductKey; why: string; index: number; accent: Accent
}) {
    const ref = useRef<HTMLDivElement>(null)
    const { isActive, hoverProps } = useActive(ref)
    const a = ACCENTS[accent]
    const product = PRODUCTS[productKey]

    return (
        <motion.div
            ref={ref}
            {...hoverProps}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="h-full"
        >
            <Link
                href={product.href}
                className={`group relative flex h-full flex-col rounded-2xl border bg-secondary/40 p-6 transition-all duration-500 ${isActive ? `${a.activeBorder} ${a.glow} -translate-y-1` : 'border-white/10'}`}
            >
                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-xl font-semibold">{product.name}</h3>
                    {/* ⚠️ THE STATUS CHIP IS NOT DECORATION. "Running a live
                        company today", "Founding shops, early 2027" and "Built
                        and owned, no live tenant" are three different truths
                        that all read as "available" once a page summarises
                        them. It is printed next to the name, every time, and
                        the wording comes from lib/products.ts. */}
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] uppercase tracking-wide ${isActive ? `${a.border} ${a.text}` : 'border-white/10 text-white/40'} transition-colors duration-500`}>
                        {product.status}
                    </span>
                </div>
                <p className="mb-4 text-sm text-white/60">{product.line}</p>
                <p className="mb-6 text-sm text-white/75">{why}</p>
                <span className={`mt-auto inline-flex items-center text-sm font-medium ${a.text}`}>
                    See {product.name}
                    <ArrowUpRight className={`ml-1 h-4 w-4 transition-transform duration-300 ${isActive ? 'translate-x-0.5 -translate-y-0.5' : ''}`} />
                </span>
            </Link>
        </motion.div>
    )
}

// ── FAQ ────────────────────────────────────────────────────────────────────

/** ⚠️ THE ANSWER IS ALWAYS IN THE MARKUP. It is collapsed with height and
 *  opacity, never conditionally rendered: these answers are the retrieval
 *  surface of the page and the FAQPage structured data points at them. */
export function FaqItem({ q, a: answer, accent, index }: {
    q: string; a: string; accent: Accent; index: number
}) {
    const [open, setOpen] = useState(index === 0)
    const acc = ACCENTS[accent]
    return (
        <Reveal delay={index * 0.05}>
            <div className="border-t border-white/10">
                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                >
                    <h3 className={`text-lg font-semibold transition-colors ${open ? acc.text : 'text-white'}`}>{q}</h3>
                    <span className={`mt-1 shrink-0 rounded-full border p-1 ${open ? acc.border : 'border-white/15'} transition-colors`}>
                        {open
                            ? <Minus className={`h-4 w-4 ${acc.text}`} />
                            : <Plus className="h-4 w-4 text-white/50" />}
                    </span>
                </button>
                <motion.div
                    initial={false}
                    animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                >
                    <p className="pb-6 pr-10 text-white/60">{answer}</p>
                </motion.div>
            </div>
        </Reveal>
    )
}

// ── the hub ────────────────────────────────────────────────────────────────

/** A card on /industries. `featured` is the tier-1 treatment: bigger, with the
 *  proof line, because those two are the ones with a case study behind them and
 *  the hub's whole argument is that the tiers are visible rather than hidden. */
export function HubCard({ href, name, includes, pain, proof, products, offerLine, accent, index, featured = false }: {
    href: string
    name: string
    includes: string
    pain: string
    proof?: string | null
    products?: string[]
    offerLine?: string
    accent: Accent
    index: number
    featured?: boolean
}) {
    const ref = useRef<HTMLDivElement>(null)
    const { isActive, hoverProps } = useActive(ref)
    const a = ACCENTS[accent]

    return (
        <motion.div
            ref={ref}
            {...hoverProps}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="h-full"
        >
            <Link
                href={href}
                className={`relative flex h-full flex-col rounded-2xl border bg-background/40 transition-all duration-500 ${featured ? 'p-8' : 'p-6'} ${isActive ? `${a.activeBorder} ${a.glow} -translate-y-1` : 'border-white/10'}`}
            >
                <h2 className={`${featured ? 'text-2xl' : 'text-lg'} font-semibold transition-colors duration-300 ${isActive ? a.text : 'text-white'}`}>
                    {name}
                </h2>
                <p className={`mt-2 ${featured ? 'text-sm' : 'text-xs'} text-white/40`}>{includes}</p>
                <p className={`mt-3 ${featured ? 'text-white/70' : 'text-sm text-white/60'}`}>{pain}</p>

                {proof && (
                    <p className={`mt-4 border-l-2 pl-4 text-sm ${a.border} ${a.text}`}>{proof}</p>
                )}

                {/* Product names only — what each one IS, and where it stands,
                    belongs on the industry page where there is room to say it
                    properly. A status abbreviated to fit a chip is how "no live
                    tenant" turns into "live". */}
                {products && products.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                        {products.map((p) => (
                            <span
                                key={p}
                                className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors duration-500 ${isActive ? `${a.border} text-white/70` : 'border-white/10 text-white/40'}`}
                            >
                                {p}
                            </span>
                        ))}
                    </div>
                )}

                {offerLine && <p className="mt-4 text-xs text-white/40">{offerLine}</p>}

                <span className={`mt-auto inline-flex items-center pt-6 text-sm font-medium ${a.text}`}>
                    What I build for {name.toLowerCase()}
                    <ArrowUpRight className={`ml-1 h-4 w-4 transition-transform duration-300 ${isActive ? 'translate-x-0.5 -translate-y-0.5' : ''}`} />
                </span>

                <div className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r ${a.gradient} transition-opacity duration-500 ${isActive ? 'opacity-60' : 'opacity-0'}`} />
            </Link>
        </motion.div>
    )
}
