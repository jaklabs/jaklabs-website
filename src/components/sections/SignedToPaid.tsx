'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { SCREENS, PRIVACY_NOTE, type ScreenKey } from '@/lib/screens'

/**
 * "Signed to Paid": the home page's showcase of the two things prospects ask
 * about most (JD, 21 Dec 2026). The first is the flow from a signed contract
 * to a paid invoice. The second is the crew app that dispatches the work.
 *
 * ⚠️ EVERY STEP IS SOMETHING THE HASLETT SYSTEM ACTUALLY DOES, checked against
 * the code before it was written here:
 *   - signing raises ONE invoice for the whole contract
 *     (angi_capture/contract_invoice.py; a deposit is a payment against it);
 *   - the job is created only after the three-day cancellation window
 *     (16 CFR 429), and the system asks the owner for a date;
 *   - a close-out the crew misses is stamped after 12 hours and lands in the
 *     owner's approval queue, never straight on an invoice (auto_closeout.py);
 *   - crew pay is built from the work orders a client has PAID
 *     (crew_payout_on_payment.py), with a human reviewing it.
 * Do not add a step the code does not do, and do not drop the human from
 * the steps that have one: "I approve it" is the selling point for an owner,
 * not a weakness to hide.
 *
 * ⚠️ NO NUMBERS FROM THE SCREENSHOTS. Their figures are changed for privacy,
 * so the only figures here come from the facts register (haslett-jobs).
 *
 * Every word is in the HTML on first render, and with scripting off the
 * sr-only list after the pin reads whole. Motion only changes which
 * already-rendered step is emphasised. Reduced motion: no pops, no sparks, no
 * scrolling screen, crossfades only.
 */

type Step = { title: string; line: string; screens: ScreenKey[] }

const STEPS: Step[] = [
  {
    title: 'Signed',
    line: 'The customer signs the quote on their phone. That signature raises the invoice for the whole job, once.',
    screens: ['crmLeadDetail'],
  },
  {
    title: 'Booked',
    line: 'When the three-day cancellation window closes, the job is created and the system asks me for a date.',
    screens: ['crewTeamDay'],
  },
  {
    title: 'Dispatched',
    line: 'The crew’s phone shows their day: the address, the scope and what the office said about it.',
    screens: ['crewDailyBrief', 'crewWorkOrder'],
  },
  {
    title: 'Closed out',
    line: 'On site, the crew logs the work, scans the receipt and adds photos. That becomes the bill. Miss it and it lands in my queue after 12 hours.',
    screens: ['crewCloseout', 'crewJobPhotos'],
  },
  {
    title: 'Paid',
    line: 'Payment comes back from QuickBooks, and each crew member’s pay is built from the jobs that were paid.',
    screens: ['crmInvoices'],
  },
]

const NAV = 80 // the fixed navbar, h-20 (same as IndustriesShowcase)
const N = STEPS.length

/** What each step does, said as a label that pops onto the stage. A caption
 *  of the step, never a record: no name, no amount, no date. */
const CHIP: string[] = ['Invoice raised', 'Job created', 'On the crew’s phone', 'Close-out becomes the bill', 'Paid']

// Opacity is tweened, never sprung: a bouncy spring overshoots past 0 and leaves
// a ghost of the last step's screen hanging over the stage.
const SPRING = { type: 'spring', stiffness: 260, damping: 20, mass: 0.9, opacity: { duration: 0.3, ease: 'easeOut' } } as const

/** One step's stage. Every stage is always mounted (so every image and alt is in
 *  the HTML); the active one springs in, the rest sit small, low and invisible,
 *  so coming back to a step replays its pop. */
function StepStage({ step, i, on, reduce, first }: { step: Step; i: number; on: boolean; reduce: boolean; first: boolean }) {
  const phones = step.screens.filter((k) => SCREENS[k].kind === 'phone')
  const desktop = step.screens.find((k) => SCREENS[k].kind === 'desktop')
  const t = reduce ? { duration: 0.25 } : SPRING

  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden={!on}>
      {desktop && (
        <motion.div
          className="max-h-full"
          initial={false}
          animate={on ? { opacity: 1, scale: 1, y: 0, rotate: 0 } : reduce ? { opacity: 0 } : { opacity: 0, scale: 0.82, y: 60, rotate: -2 }}
          transition={t}
        >
          <Image
            src={SCREENS[desktop].src}
            width={SCREENS[desktop].width}
            height={SCREENS[desktop].height}
            alt={SCREENS[desktop].alt}
            priority={first}
            sizes="(min-width: 1024px) 680px, 92vw"
            className="block h-auto max-h-full w-auto max-w-full rounded-xl border border-white/15 bg-white shadow-shot"
          />
        </motion.div>
      )}
      {phones.length > 0 && (
        <div className="relative flex h-full items-center justify-center">
          {phones.map((k, j) => {
            const tilt = phones.length > 1 ? (j === 0 ? -5 : 4) : 0
            return (
              <motion.div
                key={k}
                className={`relative ${phones.length > 1 ? 'h-[62%] md:h-[86%]' : 'h-[86%]'} ${j === 1 ? '-ml-10 mt-14 md:-ml-14 md:mt-20' : ''}`}
                style={{ zIndex: j + 1 }}
                initial={false}
                animate={
                  on
                    ? { opacity: 1, scale: 1, y: 0, rotate: reduce ? 0 : tilt }
                    : reduce
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.75, y: 120, rotate: tilt * 3 }
                }
                transition={reduce ? t : { ...SPRING, delay: on ? 0.06 + j * 0.14 : 0 }}
              >
                <PhoneScreen screen={k} sizes="(min-width: 1024px) 280px, 200px" />
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/** The label that slams onto the stage for the active step. On the last step it
 *  throws off a ring of sparks: the moment the money lands. Transform only. */
function StepChip({ active, reduce }: { active: number; reduce: boolean }) {
  const paid = active === N - 1
  return (
    <div className="pointer-events-none absolute left-1/2 top-2 z-20 -translate-x-1/2 md:left-auto md:right-4 md:top-4 md:translate-x-0">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          className="relative"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, rotate: -14, y: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: paid && !reduce ? -6 : 0, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 10 }}
          transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 420, damping: 16, delay: 0.25 }}
        >
          <span
            className={`relative z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold shadow-shot md:text-base ${
              paid ? 'border-emerald-300 bg-emerald-500 text-white' : 'border-neon-purple/60 bg-background/90 text-white'
            }`}
          >
            <Check className="h-4 w-4" aria-hidden />
            {CHIP[active]}
          </span>
          {!reduce && (
            <motion.span
              aria-hidden
              className={`absolute inset-0 rounded-full border-2 ${paid ? 'border-emerald-300' : 'border-neon-purple'}`}
              initial={{ opacity: 0.9, scale: 1 }}
              animate={{ opacity: 0, scale: 1.7 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            />
          )}
          {paid && !reduce &&
            Array.from({ length: 12 }, (_, k) => {
              const a = (k / 12) * Math.PI * 2
              return (
                <motion.span
                  key={k}
                  aria-hidden
                  className={`absolute left-1/2 top-1/2 h-2 w-2 rounded-full ${k % 2 ? 'bg-emerald-300' : 'bg-neon-purple'}`}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{ x: Math.cos(a) * 110, y: Math.sin(a) * 70, opacity: 0, scale: 0.4 }}
                  transition={{ duration: 0.9, ease: 'easeOut', delay: 0.32 }}
                />
              )
            })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/** A phone screenshot cut to a phone's proportions, top first. No drawn bezel:
 *  it is a real screen, so it gets a phone's rounded corners and nothing else. */
function PhoneScreen({ screen, sizes = '260px' }: { screen: ScreenKey; sizes?: string }) {
  const s = SCREENS[screen]
  return (
    <div className="aspect-[9/17] h-full overflow-hidden rounded-[1.6rem] border border-white/15 bg-white shadow-shot">
      <Image src={s.src} width={s.width} height={s.height} alt={s.alt} sizes={sizes} className="block h-full w-full object-cover object-top" />
    </div>
  )
}

/**
 * THE PIN (JD, 21 Dec 2026: "stop and be fixed like the phone screen section and
 * pop"). Same mechanics as IndustriesShowcase: a tall track, a sticky screen
 * inside it, and the scroll position only CHOOSES which of the five steps is lit.
 * Nothing slides with the scroll. Each step button jumps to its own slice.
 *
 * ⚠️ NO overflow other than `clip` on any ancestor of the sticky element:
 * `overflow: hidden` turns position: sticky into position: relative, silently.
 */
function FlowPinned() {
  const track = useRef<HTMLDivElement>(null)
  // Hydration: read reduced motion only once mounted (React #425, 19 Dec).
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

  const step = STEPS[active]

  return (
    <div ref={track} data-stp-track className="relative h-[calc(5*46*var(--svh)+100*var(--svh)-80px)] md:h-[calc(5*60vh+100vh-80px)]">
      <div className="sticky overflow-clip" style={{ top: NAV, height: `calc(100 * var(--svh) - ${NAV}px)` }}>
        {/* the glow follows the step: purple until the money lands, then green */}
        <div
          aria-hidden
          className={`absolute right-[10%] top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-20 blur-[120px] transition-colors duration-700 ${
            active === N - 1 ? 'bg-emerald-500' : 'bg-neon-purple'
          }`}
        />

        <div className="container-custom relative z-10 flex h-full flex-col gap-3 py-4 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:py-8">
          {/* words */}
          <div className="flex min-w-0 flex-col gap-3 lg:gap-6">
            <h2 className="text-[28px] font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">Signed to Paid</h2>
            <p className="hidden max-w-md text-lg leading-relaxed text-white/65 lg:block">
              One signature starts the invoice, the job and the crew’s day, and nobody types anything twice. It is
              how my own handyman company runs: 439 jobs through software I wrote.
            </p>

            {/* phones: five segments, the lit one is where you are */}
            <div className="flex gap-1 lg:hidden" aria-hidden>
              {STEPS.map((s, i) => (
                <span key={s.title} className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${i <= active ? 'bg-neon-purple' : 'bg-white/10'}`} />
              ))}
            </div>

            {/* desktop: the rail, filled continuously by the scroll */}
            <ol className="relative mt-2 hidden lg:block">
              <span aria-hidden className="absolute bottom-5 left-[1.1rem] top-5 w-px bg-white/10" />
              <motion.span
                aria-hidden
                className="absolute left-[1.1rem] top-5 w-px origin-top bg-neon-purple"
                style={{ height: 'calc(100% - 2.5rem)', scaleY: reduce ? active / (N - 1) : fill }}
              />
              {STEPS.map((s, i) => {
                const on = i === active
                const done = i < active
                return (
                  <li key={s.title}>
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
                        <span className={`block text-lg font-semibold transition-colors duration-300 ${on ? 'text-white' : 'text-white/55'}`}>
                          {s.title}
                        </span>
                        <span className={`block text-[15px] leading-relaxed text-white/60 ${on ? 'mt-1' : 'sr-only'}`}>{s.line}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* the stage */}
          <div className="relative min-h-0 flex-1 lg:aspect-[16/11] lg:flex-none">
            {STEPS.map((s, i) => (
              <StepStage key={s.title} step={s} i={i} on={i === active} reduce={reduce} first={i === 0} />
            ))}
            <StepChip active={active} reduce={reduce} />
          </div>

          {/* phones: the active step, said under the stage */}
          <div className="min-h-[104px] text-center lg:hidden">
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
                  {step.title}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-white/60">{step.line}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

/** The crew app band. The middle phone scrolls through one whole work order on
 *  its own, the way a technician would read it; the two beside it hold still. */
function CrewApp() {
  const order = SCREENS.crewWorkOrder
  return (
    <div className="mt-10 grid items-center gap-6 md:mt-20 lg:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
      <div>
        <h3 className="text-2xl font-bold md:text-3xl">The crew app does the dispatching</h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-white/65 md:text-lg">
          No morning phone calls. Every technician opens their own day, every work order arrives with permission to
          enter and the tenant’s number, and the whole team’s schedule is one screen.
        </p>
      </div>

      <div className="-mx-4 flex snap-x snap-mandatory scroll-pl-4 items-center gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:justify-center md:overflow-visible md:px-0">
        <div className="h-[320px] shrink-0 snap-start md:h-[380px]">
          <PhoneScreen screen="crewHome" sizes="240px" />
        </div>
        <div className="relative h-[350px] shrink-0 snap-start md:h-[440px]">
          <div className="aspect-[9/14] h-full overflow-hidden rounded-[1.6rem] border border-neon-purple/40 bg-white shadow-shot">
            <Image
              src={order.src}
              width={order.width}
              height={order.height}
              alt={order.alt}
              sizes="270px"
              className="block h-auto w-full motion-safe:animate-readorder"
            />
          </div>
        </div>
        <div className="h-[320px] shrink-0 snap-start md:h-[380px]">
          <PhoneScreen screen="crewPartnerWorkOrders" sizes="240px" />
        </div>
      </div>
    </div>
  )
}

export function SignedToPaid() {
  return (
    <section id="signed-to-paid" aria-label="Signed to Paid" className="relative">
      <FlowPinned />

      {/* After the pin: every step's words in the markup (the pin shows one at
          a time on a phone), the sentence the phone layout has no room for,
          then the crew app. */}
      <div className="container-custom overflow-x-clip pb-10 pt-8 md:pb-24 md:pt-12">
        <ol className="sr-only">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              {i + 1}. {s.title}: {s.line}
            </li>
          ))}
        </ol>
        <p className="max-w-2xl text-base leading-relaxed text-white/70 lg:hidden">
          One signature starts the invoice, the job and the crew’s day, and nobody types anything twice. It is how my
          own handyman company runs: 439 jobs through software I wrote.
        </p>

        <CrewApp />

        <div className="mt-6 flex flex-col gap-4 md:mt-14 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-white/45">
            Real screens from the system I built for my own handyman company. {PRIVACY_NOTE}
          </p>
          <Link href="/contact" className="btn-primary shrink-0">
            Show me this on my business
          </Link>
        </div>
      </div>
    </section>
  )
}
