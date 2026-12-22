'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SCREENS, PRIVACY_NOTE, type ScreenKey } from '@/lib/screens'

/**
 * The moving parts of the industries hub and the industry pages (redesign,
 * 20 Dec 2026).
 *
 * ⚠️ SAME RULE AS IndustrySections.tsx: EVERY WORD IS IN THE HTML ON FIRST
 * RENDER. These pages are search and answer-engine work before they are
 * anything else. Motion here only changes which already-rendered item is
 * emphasised (opacity and transform), never whether text exists, so a crawler
 * with no JavaScript reads every stage, every industry and every build.
 *
 * ⚠️ A SCREENSHOT ONLY APPEARS WHERE IT GENUINELY SHOWS THE THING. Every screen
 * is from the system I built for my own handyman company. Under a trades build
 * that is the build itself. Under "maintenance intake" for property managers it
 * is the same thing a property manager's work order becomes. Under a clinic or
 * an insurance build there is no honest screen, so those get a typographic
 * panel, not a borrowed screenshot implying a client I do not have.
 *
 * Reduced motion: no auto-advance, no slide, crossfades only.
 */

function Shot({ screen, priority = false }: { screen: ScreenKey; priority?: boolean }) {
  const s = SCREENS[screen]
  const phone = s.kind === 'phone'
  return (
    <div
      className={`overflow-hidden border border-white/15 bg-white shadow-shot ${
        phone ? 'mx-auto w-[62%] max-w-[300px] rounded-[1.75rem]' : 'rounded-xl'
      }`}
    >
      <Image
        src={s.src}
        width={s.width}
        height={s.height}
        alt={s.alt}
        priority={priority}
        sizes={phone ? '300px' : '(min-width: 1024px) 640px, 92vw'}
        className={`block w-full ${phone ? 'h-auto max-h-[400px] object-cover object-top' : 'h-auto'}`}
      />
    </div>
  )
}

/** A screen fitted inside a fixed frame: as large as it can be without
 *  overflowing either side, at its own aspect ratio, never cropped. */
function FitShot({ screen, priority = false }: { screen: ScreenKey; priority?: boolean }) {
  const s = SCREENS[screen]
  const phone = s.kind === 'phone'
  return (
    <Image
      src={s.src}
      width={s.width}
      height={s.height}
      alt={s.alt}
      priority={priority}
      sizes={phone ? '300px' : '(min-width: 1024px) 640px, 92vw'}
      className={`block h-auto max-h-full w-auto max-w-full border border-white/15 bg-white shadow-shot ${
        phone ? 'rounded-[1.25rem]' : 'rounded-xl'
      }`}
    />
  )
}

// ── The hub's signature: the three problems, each shown on a real screen ─────

export type Stage = { title: string; line: string; screen: ScreenKey }

export function ThreeProblems({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setActive((a) => (a + 1) % stages.length), 5200)
    return () => clearInterval(t)
  }, [reduce, paused, stages.length])

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <ol className="space-y-3">
        {stages.map((s, i) => {
          const on = i === active
          return (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={`group relative w-full overflow-hidden rounded-xl border px-5 py-4 text-left transition-[border-color,background-color] duration-300 active:bg-neon-purple/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple ${
                  on ? 'border-neon-purple/50 bg-neon-purple/10' : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                }`}
              >
                <span className="flex items-baseline gap-4">
                  <span className={`font-mono text-sm ${on ? 'text-neon-purple' : 'text-white/40'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className={`block text-lg font-semibold ${on ? 'text-white' : 'text-white/75'}`}>
                      {s.title}
                    </span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-white/60">{s.line}</span>
                  </span>
                </span>
                {/* The progress line: how long until the next stage. Scale, not width. */}
                {on && !reduce && !paused && (
                  <motion.span
                    key={`bar-${active}`}
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-neon-purple/70"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5.2, ease: 'linear' }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ol>

      <div className="relative">
        {/* Every screen is rendered; only the active one is visible. A fixed
            16:10 frame, so a tall phone screen cannot set the stage's height
            and leave a gap under a wide desktop one. */}
        <div className="relative aspect-[16/10]">
          {stages.map((s, i) => (
            <motion.div
              key={s.screen}
              className="absolute inset-0 flex items-center justify-center"
              aria-hidden={i !== active}
              initial={false}
              animate={{ opacity: i === active ? 1 : 0, y: i === active || reduce ? 0 : 14 }}
              transition={{ duration: reduce ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <FitShot screen={s.screen} priority={i === 0} />
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-sm text-white/45">
          Real screens from the system I built for my own handyman company. {PRIVACY_NOTE}
        </p>
      </div>
    </div>
  )
}

// ── The hub's picker: every industry, previewed in place ─────────────────────

export type PickerItem = {
  slug: string
  name: string
  includes: string
  pain: string
  proof: string | null
  products: string[]
  shipped: boolean
}

export function IndustryPicker({ items }: { items: PickerItem[] }) {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const cur = items[active]

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <ul className="divide-y divide-white/10 border-y border-white/10">
        {items.map((it, i) => {
          const on = i === active
          return (
            <li key={it.slug}>
              <Link
                href={`/industries/${it.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center justify-between gap-4 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-purple"
              >
                <span>
                  <span className={`block text-xl font-semibold transition-colors md:text-2xl ${on ? 'text-white' : 'text-white/70'}`}>
                    {it.name}
                  </span>
                  <span className="mt-1 block text-sm text-white/45">
                    {it.shipped ? 'Shipped, and I can show you' : 'An offer and a target list, no case study yet'}
                  </span>
                  {/* On a phone there is no preview pane, so the pain is said here. */}
                  <span className="mt-3 block text-[15px] leading-relaxed text-white/65 lg:hidden">{it.pain}</span>
                </span>
                <ArrowUpRight
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${on ? 'translate-x-0.5 -translate-y-0.5 text-neon-purple' : 'text-white/30'}`}
                  aria-hidden="true"
                />
              </Link>
            </li>
          )
        })}
      </ul>

      <div className="hidden lg:block">
        <div className="sticky top-28 rounded-2xl border border-white/10 bg-secondary/40 p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cur.slug}
              initial={{ opacity: 0, y: reduce ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -6 }}
              transition={{ duration: 0.25 }}
            >
              <p className="text-sm text-white/45">{cur.includes}</p>
              <p className="mt-4 text-xl leading-relaxed text-white/85">{cur.pain}</p>
              {cur.proof && (
                <p className="mt-5 border-l-2 border-neon-purple pl-4 text-[15px] leading-relaxed text-white/65">
                  {cur.proof}
                </p>
              )}
              {cur.products.length > 0 && (
                <p className="mt-6 text-sm text-white/50">
                  Already built for this: <span className="text-white/80">{cur.products.join(', ')}</span>
                </p>
              )}
              <Link
                href={`/industries/${cur.slug}`}
                className="btn-primary mt-8 inline-flex"
              >
                Open {cur.name.toLowerCase()}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

// ── The industry page: builds told as a scroll story ─────────────────────────

export type StoryBuild = { title: string; detail: string; screen: ScreenKey | null }

/** `note` replaces the default caption, which is about the Haslett screens and
 *  would be false under anyone else's (the Morrell screens are not the handyman
 *  company's, and their figures are real, not changed). */
export function BuildStory({ builds, industry, note }: { builds: StoryBuild[]; industry: string; note?: string }) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])
  const reduce = useReducedMotion()

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { rootMargin: '-25% 0px -55% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const anyScreen = builds.some((b) => b.screen)

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <ol className="space-y-6 lg:space-y-[28vh] lg:py-[14vh]">
        {builds.map((b, i) => {
          const on = i === active
          return (
            <li
              key={b.title}
              data-i={i}
              ref={(el) => { refs.current[i] = el }}
              className={`transition-opacity duration-500 ${on ? 'opacity-100' : 'lg:opacity-40'}`}
            >
              <span className="font-mono text-sm text-neon-purple">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-2xl font-semibold text-white md:text-3xl">{b.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-white/70">{b.detail}</p>
              {b.screen && (
                <div className="mt-6 lg:hidden">
                  <Shot screen={b.screen} />
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="grid">
            {builds.map((b, i) => (
              <motion.div
                key={b.title}
                className="[grid-area:1/1]"
                aria-hidden="true"
                initial={false}
                animate={{ opacity: i === active ? 1 : 0, scale: i === active || reduce ? 1 : 0.97 }}
                transition={{ duration: reduce ? 0.2 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {b.screen ? (
                  <Shot screen={b.screen} />
                ) : (
                  <div className="flex aspect-[4/3] flex-col justify-end rounded-2xl border border-white/10 bg-gradient-to-br from-neon-purple/15 via-secondary/40 to-transparent p-10">
                    <span className="font-mono text-7xl font-bold text-white/10">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-4 text-3xl font-semibold leading-tight text-white/90">{b.title}</span>
                    <span className="mt-3 text-white/50">for {industry.toLowerCase()}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          {anyScreen && (
            <p className="mt-5 text-sm text-white/45">
              {note ?? <>Screens are from the system I built for my own handyman company. {PRIVACY_NOTE}</>}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
