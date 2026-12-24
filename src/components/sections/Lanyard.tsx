'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * The hero's one piece of furniture: an ID badge on a lanyard that you can
 * grab, throw and watch settle.
 *
 * ⚠️ IT IS NOT DECORATION, AND THAT IS THE WHOLE POINT. The page it replaced
 * had three blurred orbs drifting on timers and a parallax — five things moving
 * on their own, none of which a visitor could touch. One object that responds to
 * a cursor beats all of them, because motion a person causes reads as a built
 * thing and motion on a loop reads as a template.
 *
 * ⚠️ VERLET, NOT A PHYSICS ENGINE, ON PURPOSE. The reference this came from
 * (a portfolio doing the same trick) uses three.js + react-three-fiber + rapier
 * + meshline — roughly 500KB–1MB of JavaScript. This file is a few KB and pulls
 * in nothing. The site carries city SEO pages whose entire job is ranking, so
 * the heavy version has to earn its weight before it ships, not after.
 *
 * The simulation is a chain of points with distance constraints: integrate each
 * point, then relax the constraints a dozen times so the strap stops stretching.
 * The badge hangs off the last point and takes its angle from the last segment.
 *
 * ⚠️ `touch-action: none` ON THE BADGE IS LOAD-BEARING. Without it a drag on a
 * phone scrolls the page instead, which both breaks the effect and strands the
 * visitor mid-hero. It is scoped to the badge alone — the rest of the section
 * scrolls normally.
 */

type Pt = { x: number; y: number; ox: number; oy: number }

const SEGMENTS = 16
const GRAVITY = 0.85
const FRICTION = 0.982
const RELAX = 12
/** Below this much total movement, with nobody dragging, the loop stops. */
const SLEEP_EPS = 0.02
const SLEEP_FRAMES = 40

/**
 * `onHintDone` fires once, the moment a "Drag the badge" hint has stopped being
 * true: either the visitor has just grabbed the badge, or reduced motion means
 * it was never draggable at all. See the hint's own comment in Hero.tsx — this
 * callback is the whole reason a swinging badge cannot cover that line.
 */
export function Lanyard({
    className = '',
    onHintDone,
}: {
    className?: string
    onHintDone?: () => void
}) {
    const wrapRef = useRef<HTMLDivElement>(null)
    const badgeRef = useRef<HTMLDivElement>(null)
    const strapLRef = useRef<SVGPathElement>(null)
    const strapRRef = useRef<SVGPathElement>(null)
    /** Where the two straps leave the top edge. Set by `build`, read by `paint`. */
    const anchors = useRef({ lx: 0, rx: 0 })
    /** The same curve again, unstroked — `textPath` needs a path of its own to run along. */
    const textGuideRef = useRef<SVGPathElement>(null)

    const pts = useRef<Pt[]>([])
    const seg = useRef(12)
    const raf = useRef<number | null>(null)
    const still = useRef(0)
    const dragging = useRef(false)
    const grabDx = useRef(0)
    const grabDy = useRef(0)
    const reduced = useRef(false)
    /** Held in a ref so firing it never depends on the render that set it. */
    const hintCb = useRef(onHintDone)
    hintCb.current = onHintDone
    const hintFired = useRef(false)
    const dismissHint = useCallback(() => {
        if (hintFired.current) return
        hintFired.current = true
        hintCb.current?.()
    }, [])
    /** The strap is drawn in SVG user units, so it does not inherit the badge's
     *  responsive width — it gets measured once from the wrapper instead. */
    const [strapW, setStrapW] = useState(17)

    /** Build the chain hanging from the anchor, with a small lean so it has somewhere to settle from. */
    const build = useCallback((w: number, h: number, badgeH: number) => {
        const anchorX = w * 0.5
        // ⚠️ TWO STRAPS, ONE ROPE. The physics stays a single chain from the centre
        // — it is what decides where the badge is and how it is angled. The two
        // straps are DRAWN from these spread anchors down to wherever that chain
        // ends, which is why a hard throw still looks right: both straps follow the
        // same clip. Simulating two ropes would need a constraint joining them at
        // the badge and buys nothing visible.
        const spread = Math.min(w * 0.17, 170)
        anchors.current = { lx: anchorX - spread, rx: anchorX + spread }
        // ⚠️ THE ROPE IS MEASURED FROM THE BADGE, NOT GUESSED AS A FRACTION OF THE
        // WRAPPER — and that is the fix for a bug this file has now produced TWICE.
        // A fraction encodes an assumption about how tall the badge is, so every
        // time the badge is resized the fraction silently becomes wrong: at 0.46 on
        // a 268px phone wrapper the badge hung 45px past the bottom over the drag
        // hint, and at 0.40 on a 580px desktop wrapper it hung 73px past and landed
        // on the <h1>. Both were "just a number that needed retuning", which is the
        // tell that the number should not have been there at all.
        //
        // So: the badge must END inside the wrapper, and the only quantity that can
        // guarantee that is the badge's own rendered height. `badgeH` is measured,
        // never assumed; if it has not rendered yet it comes through as 0 and the
        // fraction below is a floor to build from, not an answer.
        const room = h - badgeH - 8
        const ropeLen = badgeH > 0
            ? Math.max(40, Math.min(room, h * 0.46))
            : Math.max(48, h * 0.21)
        seg.current = ropeLen / (SEGMENTS - 1)
        const lean = reduced.current ? 0 : 14
        pts.current = Array.from({ length: SEGMENTS }, (_, i) => {
            const t = i / (SEGMENTS - 1)
            const x = anchorX + lean * t * t
            const y = t * ropeLen
            return { x, y, ox: x, oy: y }
        })
    }, [])

    const step = useCallback(() => {
        const p = pts.current
        if (p.length === 0) return 0
        let moved = 0

        for (let i = 1; i < p.length; i++) {
            const n = p[i]
            const vx = (n.x - n.ox) * FRICTION
            const vy = (n.y - n.oy) * FRICTION
            n.ox = n.x
            n.oy = n.y
            n.x += vx
            n.y += vy + GRAVITY
            moved += Math.abs(vx) + Math.abs(vy)
        }

        const L = seg.current
        // The anchor is pinned by never being integrated (the loop above starts at 1)
        // and by never being moved below (`i !== 0`). Nothing else holds it.
        for (let k = 0; k < RELAX; k++) {
            for (let i = 0; i < p.length - 1; i++) {
                const a = p[i]
                const b = p[i + 1]
                const dx = b.x - a.x
                const dy = b.y - a.y
                const d = Math.hypot(dx, dy) || 0.0001
                const diff = (d - L) / d / 2
                const ox = dx * diff
                const oy = dy * diff
                if (i !== 0) {
                    a.x += ox
                    a.y += oy
                }
                b.x -= ox
                b.y -= oy
            }
        }
        return moved
    }, [])

    const paint = useCallback(() => {
        const p = pts.current
        if (p.length === 0) return
        const last = p[p.length - 1]
        const prev = p[p.length - 2]

        // The clip the straps meet at — slightly above the badge's own top edge so
        // the webbing disappears behind the hardware rather than stopping at it.
        const clipX = last.x
        const clipY = last.y
        const { lx, rx } = anchors.current
        // A quadratic with the control point pushed outward gives each strap the
        // slight bow a real lanyard has under its own weight. Pulling the control
        // point toward the anchor's side keeps the two curves from crossing when
        // the badge is thrown far to one side.
        const bow = (ax: number) => {
            const mx = (ax + clipX) / 2
            const my = clipY * 0.46
            return `M${ax.toFixed(2)},0 Q${(mx + (ax - clipX) * 0.16).toFixed(2)},${my.toFixed(2)} ${clipX.toFixed(2)},${clipY.toFixed(2)}`
        }
        const dL = bow(lx)
        strapLRef.current?.setAttribute('d', dL)
        strapRRef.current?.setAttribute('d', bow(rx))
        // The printing runs along the left strap only — a lanyard is printed on its
        // webbing, and repeating it on both reads as a pattern rather than a strap.
        textGuideRef.current?.setAttribute('d', dL)

        const angle = (Math.atan2(last.y - prev.y, last.x - prev.x) * 180) / Math.PI - 90
        // A little 3D off sideways speed, so a hard throw shows the card's edge.
        const tilt = Math.max(-38, Math.min(38, (last.x - last.ox) * 2.6))
        const b = badgeRef.current
        if (b) {
            b.style.transform =
                `translate3d(${(last.x).toFixed(2)}px, ${(last.y).toFixed(2)}px, 0) ` +
                `translate(-50%, 0) rotate(${angle.toFixed(2)}deg) rotateY(${tilt.toFixed(2)}deg)`
        }
    }, [])

    const loop = useCallback(() => {
        const moved = step()
        paint()
        if (!dragging.current && moved < SLEEP_EPS) {
            still.current += 1
        } else {
            still.current = 0
        }
        if (still.current > SLEEP_FRAMES) {
            raf.current = null
            return
        }
        raf.current = requestAnimationFrame(loop)
    }, [step, paint])

    const wake = useCallback(() => {
        still.current = 0
        if (raf.current === null && !reduced.current) raf.current = requestAnimationFrame(loop)
    }, [loop])

    useEffect(() => {
        const wrap = wrapRef.current
        if (!wrap) return

        reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        // Nothing to drag, so do not tell anyone to drag it.
        if (reduced.current) dismissHint()

        const size = () => {
            const r = wrap.getBoundingClientRect()
            setStrapW(r.width < 420 ? 8 : 12)
            // The badge is transformed, so its rect is the rotated bounding box.
            // offsetHeight is the untransformed layout height, which is what the
            // rope has to clear.
            build(r.width, r.height, badgeRef.current?.offsetHeight ?? 0)
            paint()
            wake()
        }
        size()

        const ro = new ResizeObserver(size)
        ro.observe(wrap)

        // Off-screen costs nothing: the loop only runs where it can be seen.
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) wake()
                else if (raf.current !== null) {
                    cancelAnimationFrame(raf.current)
                    raf.current = null
                }
            },
            { threshold: 0 },
        )
        io.observe(wrap)

        return () => {
            ro.disconnect()
            io.disconnect()
            if (raf.current !== null) cancelAnimationFrame(raf.current)
            raf.current = null
        }
    }, [build, paint, wake, dismissHint])

    const onDown = (e: React.PointerEvent) => {
        if (reduced.current) return
        const wrap = wrapRef.current
        if (!wrap) return
        const r = wrap.getBoundingClientRect()
        const last = pts.current[pts.current.length - 1]
        grabDx.current = e.clientX - r.left - last.x
        grabDy.current = e.clientY - r.top - last.y
        dragging.current = true
        dismissHint()
        ;(e.target as Element).setPointerCapture?.(e.pointerId)
        wake()
    }

    const onMove = (e: React.PointerEvent) => {
        if (!dragging.current) return
        const wrap = wrapRef.current
        if (!wrap) return
        const r = wrap.getBoundingClientRect()
        const last = pts.current[pts.current.length - 1]
        // Set the position only. Verlet reads velocity as (now - previous), so a
        // throw carries the speed of the hand without any of this tracking it.
        last.x = e.clientX - r.left - grabDx.current
        last.y = e.clientY - r.top - grabDy.current
        wake()
    }

    const onUp = (e: React.PointerEvent) => {
        dragging.current = false
        ;(e.target as Element).releasePointerCapture?.(e.pointerId)
        wake()
    }

    return (
        <div
            ref={wrapRef}
            className={`relative h-[284px] w-full select-none md:h-[clamp(440px,42vw,580px)] ${className}`}
            style={{ perspective: '1200px' }}
        >
            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                <defs>
                    <linearGradient id="strapFill" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#2a1f4d" />
                        <stop offset="45%" stopColor="#4c3a86" />
                        <stop offset="100%" stopColor="#241a42" />
                    </linearGradient>
                </defs>
                {/* Two straps, meeting at the clip. Drawn before the badge so the
                    hardware covers where they land. */}
                <path ref={strapLRef} fill="none" stroke="url(#strapFill)" strokeWidth={strapW} strokeLinecap="round" />
                <path ref={strapRRef} fill="none" stroke="url(#strapFill)" strokeWidth={strapW} strokeLinecap="round" />
                <path id="strapCentre" ref={textGuideRef} fill="none" stroke="none" />
                <text
                    className="fill-white/45"
                    style={{ fontSize: 8.5, letterSpacing: '0.22em', fontWeight: 600 }}
                >
                    <textPath href="#strapCentre" startOffset="2%">
                        JAK LABS · JAK LABS · JAK LABS · JAK LABS · JAK LABS
                    </textPath>
                </text>
            </svg>

            <div
                ref={badgeRef}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                role="img"
                aria-label="JAK Labs identification badge: JD Kemp, Engineer, Lansing, Michigan"
                className="absolute left-0 top-0 w-[124px] cursor-grab active:cursor-grabbing md:w-[clamp(176px,19vw,236px)]"
                style={{ touchAction: 'none', transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
                {/* Clip hardware — the badge hangs from this, not from the card edge. */}
                <div className="mx-auto h-2.5 w-7 rounded-sm bg-gradient-to-b from-zinc-400 to-zinc-600 shadow-md md:h-3 md:w-9" />
                <div className="mx-auto -mt-px h-2 w-3.5 rounded-b-sm bg-zinc-500/80 md:h-2.5 md:w-4" />

                <div className="relative mt-[-2px] overflow-hidden rounded-xl border border-white/15 bg-[#0d0b14] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)]">
                    {/* Slot punch */}
                    <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-white/15 md:mt-2.5 md:h-1.5 md:w-10" />

                    <div className="px-2.5 pb-2.5 pt-2 md:px-3 md:pb-3 md:pt-2.5">
                        <div className="mb-1.5 flex items-center justify-between md:mb-2">
                            <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-primary">JAK Labs</span>
                            <span className="text-[8px] font-medium uppercase tracking-[0.14em] text-white/35">MI</span>
                        </div>

                        <div className="relative aspect-square overflow-hidden rounded-md md:aspect-[4/5]">
                            <Image
                                src="/images/badge-jd-2026-12.jpg"
                                alt=""
                                width={460}
                                height={584}
                                priority
                                draggable={false}
                                className="h-full w-full object-cover object-top"
                            />
                        </div>

                        <div className="mt-2.5">
                            <div className="text-[11px] font-bold leading-tight tracking-tight text-white md:text-[13px]">JD Kemp</div>
                            <div className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.18em] text-primary md:text-[8.5px]">Engineer</div>
                        </div>

                        <div className="mt-2 hidden items-end justify-between border-t border-white/10 pt-2 md:flex">
                            <span className="text-[7.5px] uppercase tracking-[0.14em] text-white/40">Lansing, MI</span>
                            <span className="text-[7.5px] font-mono text-white/30">001</span>
                        </div>
                    </div>

                    {/* Sheen */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent" />
                </div>
            </div>
        </div>
    )
}
