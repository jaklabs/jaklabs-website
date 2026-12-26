'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { FileDown } from 'lucide-react'
import { CRM_CALENDAR, FIELD_JOB, AFTER_ONLY_NOTE } from '@/lib/showcase'

/**
 * The real example: the Haslett office CRM and the crew's Field App, AFTER JAK
 * Showcase ran on them. A job card flies from the office calendar to the crew's
 * phone; the close-out flies back. That is the "how they work together" story
 * from the breakdown, told without a word about how it was captured.
 *
 * The flight is measured from the two devices' real positions, so it lands on
 * the phone at any width. It runs only while the section is on screen, and not
 * at all under reduced motion: the two sentences below say the same thing.
 */
type Pt = { x: number; y: number }

export function TwoApps() {
  const box = useRef<HTMLDivElement>(null)
  const lap = useRef<HTMLDivElement>(null)
  const ph = useRef<HTMLDivElement>(null)
  const inView = useInView(box, { amount: 0.4 })
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const reduce = mounted && !!prefersReduced

  const [pts, setPts] = useState<{ a: Pt; b: Pt } | null>(null)
  useEffect(() => {
    const measure = () => {
      const c = box.current?.getBoundingClientRect()
      const l = lap.current?.getBoundingClientRect()
      const p = ph.current?.getBoundingClientRect()
      if (!c || !l || !p) return
      setPts({
        a: { x: l.left - c.left + l.width * 0.42, y: l.top - c.top + l.height * 0.55 },
        b: { x: p.left - c.left + p.width * 0.5, y: p.top - c.top + p.height * 0.35 },
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  const run = inView && !reduce && pts
  const loop = { duration: 7, repeat: Infinity, ease: [0.5, 0, 0.25, 1] as const }

  return (
    <section aria-labelledby="two-apps-title" className="relative isolate overflow-x-clip py-20 md:py-28">
      <div aria-hidden className="absolute left-1/3 top-1/2 -z-10 h-[460px] w-[620px] -translate-y-1/2 rounded-full bg-sky-400/10 blur-[130px]" />
      <div className="container-custom">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <h2 id="two-apps-title" className="text-3xl font-bold leading-[1.08] tracking-tight md:text-5xl">
            Two production apps working as one system.
          </h2>
          <p className="text-lg leading-relaxed text-white/70">
            The office CRM and the crew’s phone app I built for Haslett Handyman, my own company. Every customer on all 32
            screens is a fake, and each one keeps the same fake name across both apps, so the story still holds together.
          </p>
        </div>

        <div ref={box} className="relative mt-12 flex flex-col items-center gap-8 md:mt-16 md:flex-row md:items-center md:justify-center md:gap-12">
          <motion.div
            ref={lap}
            className="w-full max-w-[760px] rounded-2xl border border-white/10 bg-device p-2 shadow-shot md:p-2.5"
            animate={run ? { boxShadow: ['0 0 0 0 rgba(52,211,153,0)', '0 0 0 0 rgba(52,211,153,0)', '0 0 0 6px rgba(52,211,153,0.55)', '0 0 0 0 rgba(52,211,153,0)'] } : {}}
            transition={{ ...loop, times: [0, 0.84, 0.88, 1], ease: 'easeOut' }}
          >
            <div className="overflow-hidden rounded-lg bg-white">
              <Image src={CRM_CALENDAR.src} width={CRM_CALENDAR.width} height={CRM_CALENDAR.height} alt={CRM_CALENDAR.alt} sizes="(min-width: 768px) 760px, 92vw" className="block h-auto w-full" />
            </div>
          </motion.div>

          <motion.div
            ref={ph}
            className="h-[440px] shrink-0 origin-bottom rounded-[2.2rem] border border-white/15 bg-device p-2 shadow-shot md:h-[500px]"
            animate={run ? { rotate: [0, 0, -2.5, 2.5, -1.5, 0, 0] } : { rotate: 0 }}
            transition={{ ...loop, times: [0, 0.46, 0.48, 0.5, 0.52, 0.54, 1], ease: 'easeInOut' }}
          >
            <div className="aspect-[9/19] h-full overflow-hidden rounded-[1.8rem] bg-white">
              <Image src={FIELD_JOB.src} width={FIELD_JOB.width} height={FIELD_JOB.height} alt={FIELD_JOB.alt} sizes="240px" className="h-full w-full object-cover object-top" />
            </div>
          </motion.div>

          {run && (
            <>
              <motion.span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 z-20"
                initial={{ x: pts.a.x, y: pts.a.y, opacity: 0, scale: 1 }}
                animate={{
                  x: [pts.a.x, pts.a.x, pts.a.x, pts.b.x, pts.b.x, pts.b.x],
                  y: [pts.a.y, pts.a.y, pts.a.y, pts.b.y, pts.b.y, pts.b.y],
                  opacity: [0, 1, 1, 1, 0, 0],
                  scale: [0.9, 1, 1.12, 1, 0.9, 0.9],
                }}
                transition={{ ...loop, times: [0, 0.12, 0.2, 0.46, 0.56, 1] }}
              >
                <span className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-neon-purple px-4 py-2.5 text-sm font-bold text-background shadow-chip-purple md:text-base">
                  Job dragged on the office calendar
                </span>
              </motion.span>
              <motion.span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 z-20"
                initial={{ x: pts.b.x, y: pts.b.y + 80, opacity: 0 }}
                animate={{
                  x: [pts.b.x, pts.b.x, pts.b.x, pts.a.x, pts.a.x],
                  y: [pts.b.y + 80, pts.b.y + 80, pts.b.y + 80, pts.a.y - 40, pts.a.y - 40],
                  opacity: [0, 0, 1, 1, 0],
                }}
                transition={{ ...loop, times: [0, 0.56, 0.62, 0.84, 0.96] }}
              >
                <span className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-bold text-background shadow-chip-green md:text-base">
                  Close-out lands back in the office
                </span>
              </motion.span>
            </>
          )}
        </div>

        <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-12">
          <li className="border-l-0 text-base leading-relaxed text-white/70 md:text-lg">
            <span className="font-semibold text-white">Office to crew.</span> A job booked or moved on the team calendar shows
            on the crew member’s phone.
          </li>
          <li className="text-base leading-relaxed text-white/70 md:text-lg">
            <span className="font-semibold text-white">Crew to office.</span> The crew’s check-ins, photos and close-outs land
            back on the office side, ready to invoice.
          </li>
        </ul>
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-sm text-white/50">{AFTER_ONLY_NOTE}</p>
          {/* The three-page case study built from these screens (JD, 21 Dec
              2026). Guarded screens only; figures from the facts register. */}
          <a
            href="/JD-Kemp-Case-Study-Haslett.pdf"
            download="JD-Kemp-Case-Study-Haslett.pdf"
            className="btn-secondary shrink-0 gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple"
          >
            <FileDown className="h-4 w-4" aria-hidden />
            Read the case study (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}
