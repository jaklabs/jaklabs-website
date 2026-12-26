'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'

/**
 * The /operations-software hero picture: one job moving through the software I
 * build, from the request to the owner's own books. The point it makes at a
 * glance is the page's promise: everything above the line is mine, the books
 * below it stay in QuickBooks or Xero.
 *
 * ⚠️ EVERY STAGE IS SOMETHING THE HASLETT SYSTEM DOES (see SignedToPaid's
 * header for the code each one maps to). No amounts on purpose: a figure here
 * would be invented, and the facts register is the only source of numbers.
 *
 * Every word is in the HTML on first render. Motion only moves the highlight,
 * the filling track, the pulse on the active stage and the two book lines; it runs only while the card is on
 * screen, and under reduced motion the card renders finished and still.
 */

const STAGES = [
  { t: 'Request comes in', s: 'From your website, phone or lead service' },
  { t: 'Quote goes out', s: 'And follows up on its own' },
  { t: 'Customer signs', s: 'On their phone, in a minute' },
  { t: 'Job is scheduled', s: 'On the crew calendar' },
  { t: 'Crew closes it out', s: 'Photos and notes from the truck' },
  { t: 'Invoiced and paid', s: 'Sent straight to your books' },
]

const HOLD = 1500 // ms per stage

export function BooksFlow() {
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box, { amount: 0.35 })
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const still = !mounted || !!prefersReduced

  // 0..STAGES.length-1 = stage in progress; STAGES.length = synced to the books
  const [step, setStep] = useState(STAGES.length)
  useEffect(() => {
    if (still || !inView) return
    setStep(0)
    const id = setInterval(() => setStep((s) => (s >= STAGES.length + 1 ? 0 : s + 1)), HOLD)
    return () => clearInterval(id)
  }, [still, inView])

  const shown = still ? STAGES.length : Math.min(step, STAGES.length)
  const synced = shown >= STAGES.length

  return (
    <div
      ref={box}
      className="relative w-full max-w-md rounded-3xl border border-white/10 bg-secondary/70 p-6 shadow-[0_0_60px_-20px_rgba(191,90,242,0.45)]"
    >
      <p className="mb-4 text-sm text-white/55">One job, request to books</p>

      <div className="relative">
        {/* the track, and the purple line that fills it as the job moves */}
        <div aria-hidden className="absolute bottom-8 left-[15px] top-8 w-px bg-white/10" />
        <motion.div
          aria-hidden
          className="absolute bottom-8 left-[14px] top-8 w-[3px] origin-top rounded-full bg-gradient-to-b from-neon-purple to-neon-pink shadow-[0_0_10px_1px_rgba(191,90,242,0.6)]"
          initial={false}
          animate={{ scaleY: Math.min(shown, STAGES.length - 1) / (STAGES.length - 1) }}
          transition={still ? { duration: 0 } : { duration: 0.6, ease: 'easeInOut' }}
        />

        <ol className="relative">
          {STAGES.map((st, i) => {
            const done = i < shown
            const active = i === shown && !synced
            return (
              <li key={st.t} className="flex h-16 items-center gap-4">
                <span
                  className={`relative z-10 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                    done
                      ? 'border-neon-purple bg-[#2d1b45] text-white'
                      : active
                        ? 'border-neon-purple/70 bg-background text-white/80'
                        : 'border-white/15 bg-background text-white/30'
                  }`}
                >
                  {active && !still && (
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-neon-purple"
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ scale: 1.7, opacity: 0 }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                  {done ? <Check aria-hidden className="h-4 w-4" /> : <span className="text-xs">{i + 1}</span>}
                </span>
                <span className="min-w-0">
                  <span
                    className={`block font-semibold transition-colors duration-300 ${
                      done || active ? 'text-white' : 'text-white/45'
                    }`}
                  >
                    {st.t}
                  </span>
                  <span className="block truncate text-sm text-white/50">{st.s}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </div>

      {/* the line between what I build and what stays the owner's */}
      <div className="my-4 flex items-center gap-3 text-xs text-white/45">
        <span className="h-px flex-1 border-t border-dashed border-white/20" />
        <span>your books stay put</span>
        <span className="h-px flex-1 border-t border-dashed border-white/20" />
      </div>

      <div
        className={`rounded-2xl border p-4 transition-colors duration-500 ${
          synced ? 'border-accent-cyan/50 bg-accent-cyan/[0.06]' : 'border-white/10 bg-background/60'
        }`}
      >
        <p className="font-semibold text-white">QuickBooks or Xero</p>
        <div className="mt-2 min-h-[48px] space-y-1 text-sm">
          <AnimatePresence initial={false}>
            {synced && (
              <motion.p
                key="inv"
                className="text-white/75"
                initial={still ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                Invoice synced
              </motion.p>
            )}
            {synced && (
              <motion.p
                key="pay"
                className="text-white/75"
                initial={still ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: still ? 0 : 0.35 }}
              >
                Payment recorded
              </motion.p>
            )}
          </AnimatePresence>
          {!synced && <p className="text-white/40">Waiting for the job to finish</p>}
        </div>
        <p className="mt-2 text-xs text-white/45">Your accountant keeps working where they always have.</p>
      </div>
    </div>
  )
}
