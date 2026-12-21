'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView, useReducedMotion } from 'framer-motion'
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
 * desktop list and the phone carousel both read whole. Motion only changes
 * which already-rendered step is emphasised. Reduced motion: no auto-advance,
 * no scrolling screen, crossfades only.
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

const ADVANCE_MS = 5600

/** The stage for one step: a desktop screen fitted to the frame, or two phone
 *  screens fanned, the second one lower and in front. */
function StepStage({ step, on, reduce, first }: { step: Step; on: boolean; reduce: boolean; first: boolean }) {
  const phones = step.screens.filter((k) => SCREENS[k].kind === 'phone')
  const desktop = step.screens.find((k) => SCREENS[k].kind === 'desktop')
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      aria-hidden={!on}
      initial={false}
      animate={{ opacity: on ? 1 : 0 }}
      transition={{ duration: reduce ? 0.2 : 0.5, ease }}
    >
      {desktop && (
        <motion.div
          className="max-h-full"
          initial={false}
          animate={{ y: on || reduce ? 0 : 18, scale: on || reduce ? 1 : 0.97 }}
          transition={{ duration: 0.6, ease }}
        >
          <Image
            src={SCREENS[desktop].src}
            width={SCREENS[desktop].width}
            height={SCREENS[desktop].height}
            alt={SCREENS[desktop].alt}
            priority={first}
            sizes="(min-width: 1024px) 640px, 92vw"
            className="block h-auto max-h-full w-auto max-w-full rounded-xl border border-white/15 bg-white shadow-shot"
          />
        </motion.div>
      )}
      {phones.length > 0 && (
        <div className="relative flex h-full items-center justify-center gap-0">
          {phones.map((k, i) => (
            <motion.div
              key={k}
              className={`relative h-[92%] ${i === 1 ? '-ml-10 mt-16' : ''}`}
              style={{ zIndex: i + 1 }}
              initial={false}
              animate={{
                y: on || reduce ? 0 : 30 + i * 20,
                rotate: reduce ? 0 : on ? (phones.length > 1 ? (i === 0 ? -3 : 3) : 0) : 0,
              }}
              transition={{ duration: 0.7, delay: on && !reduce ? 0.08 + i * 0.12 : 0, ease }}
            >
              <PhoneScreen screen={k} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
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

function FlowDesktop() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion() ?? false
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-20% 0px -20% 0px' })
  const running = !reduce && !paused && inView

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setActive((a) => (a + 1) % STEPS.length), ADVANCE_MS)
    return () => clearInterval(t)
  }, [running])

  return (
    <div
      ref={ref}
      className="hidden items-center gap-12 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ol className="relative">
        {/* The rail: how far along the flow this step is. Scale, never height. */}
        <span aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-white/10" />
        <motion.span
          aria-hidden
          className="absolute left-[1.35rem] top-6 w-px origin-top bg-neon-purple/70"
          style={{ height: 'calc(100% - 3rem)' }}
          initial={false}
          animate={{ scaleY: active / (STEPS.length - 1) }}
          transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        {STEPS.map((s, i) => {
          const on = i === active
          const done = i < active
          return (
            <li key={s.title} className="relative">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={`group relative flex w-full gap-5 rounded-xl px-2 py-3 text-left transition-colors duration-300 active:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple ${
                  on ? 'bg-white/[0.04]' : 'hover:bg-white/[0.03]'
                }`}
              >
                <span
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300 ${
                    on
                      ? 'border-neon-purple bg-neon-purple text-white'
                      : done
                        ? 'border-neon-purple/60 bg-background text-neon-purple'
                        : 'border-white/20 bg-background text-white/50'
                  }`}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 pt-0.5">
                  <span className={`block text-lg font-semibold ${on ? 'text-white' : 'text-white/70'}`}>{s.title}</span>
                  <span
                    className={`block overflow-hidden text-[15px] leading-relaxed text-white/60 transition-opacity duration-300 ${
                      on ? 'mt-1 opacity-100' : 'sr-only opacity-0'
                    }`}
                  >
                    {s.line}
                  </span>
                </span>
                {on && running && (
                  <motion.span
                    key={`bar-${active}`}
                    aria-hidden
                    className="absolute bottom-0 left-14 right-2 h-[2px] origin-left bg-neon-purple/60"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: ADVANCE_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ol>

      <div className="relative aspect-[16/10]">
        {STEPS.map((s, i) => (
          <StepStage key={s.title} step={s} on={i === active} reduce={reduce} first={i === 0} />
        ))}
      </div>
    </div>
  )
}

/** On a phone: swipe through the flow, one card per step, the next card
 *  peeking so it reads as a row. Native scroll-snap, so it works with no JS. */
function FlowPhone() {
  return (
    <ol className="-mx-4 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] lg:hidden">
      {STEPS.map((s, i) => {
        const k = s.screens[0]
        const phone = SCREENS[k].kind === 'phone'
        return (
          <li key={s.title} className="w-[78%] shrink-0 snap-start">
            <div className="flex h-[280px] items-end justify-center overflow-hidden rounded-2xl bg-white/[0.04] px-4 pt-5">
              {phone ? (
                <div className="h-[262px] w-[60%] overflow-hidden rounded-t-[1.4rem] border border-b-0 border-white/15 bg-white shadow-shot">
                  <Image src={SCREENS[k].src} width={SCREENS[k].width} height={SCREENS[k].height} alt={SCREENS[k].alt} sizes="220px" className="block h-auto w-full" />
                </div>
              ) : (
                // A desktop screen at phone size is unreadable whole, so it is shown
                // at a legible scale from its top-left corner, where the point is.
                <div className="-mr-4 h-[262px] w-full overflow-hidden rounded-tl-xl border border-b-0 border-r-0 border-white/15 bg-white shadow-shot">
                  <Image src={SCREENS[k].src} width={SCREENS[k].width} height={SCREENS[k].height} alt={SCREENS[k].alt} sizes="600px" className="block h-full w-auto max-w-none" />
                </div>
              )}
            </div>
            <p className="mt-4 flex items-baseline gap-3">
              <span className="text-sm font-semibold text-neon-purple">{i + 1}</span>
              <span className="text-lg font-semibold text-white">{s.title}</span>
            </p>
            <p className="mt-1 text-[15px] leading-relaxed text-white/60">{s.line}</p>
          </li>
        )
      })}
    </ol>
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
    <section id="signed-to-paid" className="overflow-x-clip py-10 md:py-24">
      <div className="container-custom">
        <div className="mb-6 max-w-2xl md:mb-14">
          <h2 className="text-3xl font-bold md:text-5xl">Signed to Paid</h2>
          <p className="mt-3 text-base leading-relaxed text-white/70 md:mt-4 md:text-xl">
            One signature starts the invoice, the job and the crew’s day, and nobody types anything twice. It is
            how my own handyman company runs: 439 jobs through software I wrote.
          </p>
        </div>

        <FlowDesktop />
        <FlowPhone />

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
