'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * The /jakstack signature: what a check said, then what was true.
 *
 * ⚠️ EVERY ROW IS A REAL INCIDENT FROM MY OWN FLEET, and every one is recorded in
 * ~/claude-server/CLAUDE.md with its date. Nothing here is illustrative. If a row
 * is added, it comes from that record (or the incident list in
 * Claude Files/JAK Labs/JAKstack), never written for the page. The billing row
 * names no customer, address or amount, and must not: the rest of this site
 * holds the same line for screenshots.
 *
 * ⚠️ VISIBLE WITHOUT JAVASCRIPT. The server renders every row with its truth
 * showing. Only after mount does a row that has not scrolled into view yet
 * fold its truth away, so it can turn over when it arrives. Reduced motion
 * skips the fold: everything is simply there.
 */

export type Incident = {
  check: string
  said: string
  truth: string
  lesson: string
  when: string
}

export function CheckLedger({ incidents }: { incidents: Incident[] }) {
  const [armed, setArmed] = useState(false)
  const [seen, setSeen] = useState<Set<number>>(new Set())
  const rows = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setArmed(true)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const i = Number((e.target as HTMLElement).dataset.i)
          // A beat after arriving, so the green line is read before it turns.
          window.setTimeout(() => setSeen((s) => new Set(s).add(i)), 650)
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -30% 0px' },
    )
    rows.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <ol className="divide-y divide-white/10 border-y border-white/10">
      {incidents.map((inc, i) => {
        const turned = !armed || seen.has(i)
        return (
          <li
            key={inc.check}
            data-i={i}
            ref={(el) => { rows.current[i] = el }}
            className="grid gap-x-10 gap-y-4 py-8 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_minmax(0,1fr)]"
          >
            <div>
              <p className="font-semibold text-white">{inc.check}</p>
              <p className="mt-1 text-sm text-white/45">{inc.when}</p>
            </div>

            <div>
              <p className="mb-2 text-sm text-white/45">What it said</p>
              <p
                className={`inline-block rounded-md border px-3 py-1.5 font-mono text-[15px] transition-[opacity,transform] duration-500 ${
                  turned
                    ? 'border-white/10 text-white/45 line-through decoration-white/40'
                    : 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                }`}
              >
                {inc.said}
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm text-white/45">What was true</p>
              <div
                className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                  turned ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                <p className="text-[16px] leading-relaxed text-white/85">{inc.truth}</p>
                <p className="mt-3 text-sm leading-relaxed text-amber-200/80">{inc.lesson}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
