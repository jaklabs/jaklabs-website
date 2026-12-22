'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { CRM_HOME, DEMO_AFTER, DEMO_BEFORE, FIELD_MY_CARD, FIELD_TODAY, type Shot } from '@/lib/showcase'

/**
 * The /showcase story, pinned like Signed to Paid on the home page: a tall
 * track, a sticky screen, and the scroll position only CHOOSES which beat is
 * lit. Nothing slides with the scroll.
 *
 * ⚠️ BEATS 1 TO 3 USE THE MADE-UP DEMO APP ONLY. It is the one before/after the
 * site may show. Beat 4 shows the Haslett apps, after only.
 *
 * ⚠️ SAYS WHAT, NEVER HOW (JAK Showcase is for sale). No detection method, no
 * OCR, no browser automation, no commands. "Checked twice" is the claim.
 *
 * ⚠️ NO overflow other than `clip` on any ancestor of the sticky element.
 */

type Beat = { title: string; line: string; chip: string }

const BEATS: Beat[] = [
  {
    title: 'You can’t show it',
    line: 'Your best work is a CRM, a field app or a back office full of customer names, addresses, phone numbers and money. So it never makes the portfolio, the sales deck or the job application.',
    chip: 'Real customers on every screen',
  },
  {
    title: 'Every customer becomes a fake',
    line: 'Names, addresses, phones, emails, record numbers and amounts all become believable fakes. The same customer has the same fake name on every screen, and the numbers still add up. No blur boxes, no black bars.',
    chip: 'One consistent fake world',
  },
  {
    title: 'Checked twice before it leaves',
    line: 'Every finished screen is checked twice, and anything real left on it fails. A check that could not see the real data in the first place fails too. A person approves every change and looks at every screen before it goes anywhere.',
    chip: 'Checked twice: passed',
  },
  {
    title: 'Ready to post',
    line: 'Screenshots at desktop and phone sizes, a LinkedIn carousel, a case-study page, a section for your website, and a plain-English breakdown of how the apps work together.',
    chip: 'Carousel, case study, site section',
  },
]

const NAV = 80
const N = BEATS.length
const SPRING = { type: 'spring', stiffness: 260, damping: 20, mass: 0.9, opacity: { duration: 0.3, ease: 'easeOut' } } as const

function Frame({ shot, priority, className = '' }: { shot: Shot; priority?: boolean; className?: string }) {
  return (
    <Image
      src={shot.src}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      priority={priority}
      sizes="(min-width: 1024px) 680px, 92vw"
      className={`block h-auto w-full ${className}`}
    />
  )
}

/** Beats 1 to 3: the demo work order. The after layer is wiped across by a
 *  scan line when beat 2 lights, and stays for beat 3, where the stamp lands. */
function DemoStage({ active, reduce }: { active: number; reduce: boolean }) {
  const faked = active >= 1
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-white/15 bg-white shadow-shot">
      <Frame shot={DEMO_BEFORE} priority />
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ clipPath: faked ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
        transition={reduce ? { duration: 0 } : { duration: 1.3, ease: [0.6, 0, 0.3, 1] }}
      >
        <Frame shot={DEMO_AFTER} />
      </motion.div>
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-full"
          initial={false}
          animate={{ x: faked ? '100%' : '0%', opacity: active === 1 ? [1, 1, 0] : 0 }}
          transition={{ duration: 1.3, ease: [0.6, 0, 0.3, 1] }}
        >
          <span className="absolute inset-y-0 left-0 w-[3px] bg-neon-purple shadow-scan" />
        </motion.div>
      )}
      {/* beat 1: the real-looking data, flagged */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[2.5%] top-[24%] h-[45%] w-[44.5%] rounded-lg border-2 border-rose-400"
        initial={false}
        animate={{ opacity: active === 0 ? 1 : 0, scale: active === 0 || reduce ? 1 : 1.04 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  )
}

/** Beat 3's stamp. It slams in; the ring bursts once. */
function Stamp({ on, reduce }: { on: boolean; reduce: boolean }) {
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          className="pointer-events-none absolute -bottom-3 right-1 z-20 h-24 w-24 md:-bottom-10 md:right-6 md:h-36 md:w-36"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 2.2, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: -8 }}
          exit={{ opacity: 0 }}
          transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 420, damping: 15, delay: 0.15 }}
        >
          {!reduce && (
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full border-[3px] border-emerald-300"
              initial={{ opacity: 0.9, scale: 1 }}
              animate={{ opacity: 0, scale: 1.9 }}
              transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
            />
          )}
          <span className="absolute inset-0 flex flex-col items-center justify-center rounded-full border-[3px] border-emerald-300 bg-background/95 text-center text-sm font-bold leading-tight text-emerald-300 md:text-base">
            <Check className="mb-1 h-6 w-6" strokeWidth={3} aria-hidden />
            Checked
            <br />
            twice
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Beat 4: what you get, on the real apps (after only). */
function OutputsStage({ on, reduce }: { on: boolean; reduce: boolean }) {
  const t = reduce ? { duration: 0.25 } : SPRING
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 80 }
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden={!on}>
      <motion.div
        className="w-[88%] overflow-hidden rounded-xl border border-white/15 bg-white shadow-shot"
        initial={false}
        animate={on ? { opacity: 1, scale: 1, y: 0, rotate: reduce ? 0 : -2 } : hidden}
        transition={t}
      >
        <Frame shot={CRM_HOME} />
      </motion.div>
      {[FIELD_TODAY, FIELD_MY_CARD].map((s, j) => (
        <motion.div
          key={s.src}
          className={`absolute bottom-0 h-[58%] md:bottom-[-4%] md:h-[70%] ${j === 0 ? 'right-[16%]' : 'right-[1%]'}`}
          style={{ zIndex: j + 2 }}
          initial={false}
          animate={on ? { opacity: 1, scale: 1, y: 0, rotate: reduce ? 0 : j === 0 ? -4 : 5 } : hidden}
          transition={reduce ? t : { ...SPRING, delay: on ? 0.12 + j * 0.14 : 0 }}
        >
          <div className="aspect-[9/17] h-full overflow-hidden rounded-[1.4rem] border border-white/15 bg-white shadow-shot">
            <Image src={s.src} width={s.width} height={s.height} alt={s.alt} sizes="220px" className="h-full w-full object-cover object-top" />
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function Chip({ active, reduce }: { active: number; reduce: boolean }) {
  const warn = active === 0
  const good = active === 2
  return (
    <div className="pointer-events-none absolute left-1/2 top-0 z-30 -translate-x-1/2 md:left-auto md:right-2 md:translate-x-0">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={active}
          className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold shadow-shot md:text-base ${
            warn
              ? 'border-rose-300 bg-rose-500 text-white'
              : good
                ? 'border-emerald-300 bg-emerald-500 text-white'
                : 'border-neon-purple/60 bg-background/90 text-white'
          }`}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, rotate: -14, y: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 10 }}
          transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 420, damping: 16, delay: 0.2 }}
        >
          {!warn && <Check className="h-4 w-4" aria-hidden />}
          {BEATS[active].chip}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export function UnredactStory() {
  const track = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const reduce = mounted && !!prefersReduced

  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: track, offset: [`start ${NAV}px`, 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = Math.min(N - 1, Math.max(0, Math.floor(p * N)))
    setActive((cur) => (cur === next ? cur : next))
  })
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1])

  const jump = (i: number) => {
    const el = track.current
    if (!el) return
    const travel = el.offsetHeight - (window.innerHeight - NAV)
    const top = window.scrollY + el.getBoundingClientRect().top - NAV + ((i + 0.5) / N) * travel
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }

  const beat = BEATS[active]
  const demo = active < 3

  return (
    <section id="how-it-works" aria-label="How JAK Showcase works" className="relative scroll-mt-20">
      <div ref={track} data-showcase-track className="relative h-[calc(4*50*var(--svh)+100*var(--svh)-80px)] md:h-[calc(4*65vh+100vh-80px)]">
        <div className="sticky overflow-clip" style={{ top: NAV, height: `calc(100 * var(--svh) - ${NAV}px)` }}>
          <div
            aria-hidden
            className={`absolute right-[8%] top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-20 blur-[120px] transition-colors duration-700 ${
              active === 0 ? 'bg-rose-500' : active === 2 ? 'bg-emerald-500' : 'bg-neon-purple'
            }`}
          />

          <div className="container-custom relative z-10 flex h-full flex-col gap-3 py-4 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:py-8">
            <div className="flex min-w-0 flex-col gap-3 lg:gap-6">
              <h2 className="text-[28px] font-bold leading-[1.1] tracking-tight md:text-5xl">From can’t-show to ready-to-post</h2>

              <div className="flex gap-1 lg:hidden" aria-hidden>
                {BEATS.map((b, i) => (
                  <span key={b.title} className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${i <= active ? 'bg-neon-purple' : 'bg-white/10'}`} />
                ))}
              </div>

              <ol className="relative mt-2 hidden lg:block">
                <span aria-hidden className="absolute bottom-5 left-[1.1rem] top-5 w-px bg-white/10" />
                <motion.span
                  aria-hidden
                  className="absolute left-[1.1rem] top-5 w-px origin-top bg-neon-purple"
                  style={{ height: 'calc(100% - 2.5rem)', scaleY: reduce ? active / (N - 1) : fill }}
                />
                {BEATS.map((b, i) => {
                  const on = i === active
                  const done = i < active
                  return (
                    <li key={b.title}>
                      <button
                        type="button"
                        onClick={() => jump(i)}
                        aria-current={on ? 'step' : undefined}
                        className="group flex w-full items-start gap-4 rounded-lg py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple active:opacity-80"
                      >
                        <motion.span
                          className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-colors duration-300 ${
                            on
                              ? 'border-neon-purple bg-neon-purple text-white shadow-glow-step'
                              : done
                                ? 'border-neon-purple/70 bg-background text-neon-purple'
                                : 'border-white/20 bg-background text-white/45 group-hover:border-white/40'
                          }`}
                          animate={on && !reduce ? { scale: [1, 1.35, 0.95, 1] } : { scale: 1 }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                        >
                          {done ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
                        </motion.span>
                        <span className="min-w-0 pt-1.5">
                          <span className={`block text-lg font-semibold transition-colors duration-300 ${on ? 'text-white' : 'text-white/55'}`}>{b.title}</span>
                          <span className={`block text-[15px] leading-relaxed text-white/60 ${on ? 'mt-1' : 'sr-only'}`}>{b.line}</span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </div>

            {/* the stage */}
            <div className="relative min-h-0 flex-1 lg:aspect-[16/11] lg:flex-none">
              <Chip active={active} reduce={reduce} />
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 pt-10"
                initial={false}
                animate={demo ? { opacity: 1, scale: 1 } : reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                aria-hidden={!demo}
              >
                <div className="relative w-full">
                  <DemoStage active={active} reduce={reduce} />
                  <Stamp on={active === 2} reduce={reduce} />
                </div>
                <p className="text-center text-xs text-white/50 md:text-sm">A made-up demo app, so the before can be shown.</p>
              </motion.div>
              <OutputsStage on={active === 3} reduce={reduce} />
            </div>

            <div className="min-h-[124px] text-center lg:hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-lg font-semibold">
                    <span className="mr-2 text-sm text-neon-purple">{active + 1}</span>
                    {beat.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/60">{beat.line}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <ol className="sr-only">
        {BEATS.map((b, i) => (
          <li key={b.title}>
            {i + 1}. {b.title}: {b.line}
          </li>
        ))}
      </ol>
    </section>
  )
}
