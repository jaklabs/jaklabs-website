'use client'

import { motion, useReducedMotion } from 'framer-motion'

/**
 * An example conversation with an assistant connected to Jobber.
 *
 * Every question here is something Jobber's own connector can answer as of
 * 24 Dec 2026 (it reads clients, requests, quotes, jobs and invoices, and can
 * create a quote). Nothing shown needs a capability it does not have: it
 * cannot create jobs or invoices or change the schedule. The names are
 * invented and the caption says so.
 */
type Line = { who: 'owner' | 'assistant'; text: string }

const LINES: Line[] = [
  { who: 'owner', text: 'Which quotes have been sitting unapproved for more than a week?' },
  {
    who: 'assistant',
    text: 'Three. Deck repair for Dana Whitfield, sent 9 days ago. Gutter guards for the Okafor house, 12 days. '
      + 'Bathroom fan for Marcus Lee, 8 days.',
  },
  { who: 'owner', text: 'Draft a quote for the Okafor job like last spring’s, two more gutters.' },
  {
    who: 'assistant',
    text: 'Done. It is in Jobber as a new quote, with last spring’s line items and two more sections of '
      + 'guard. Review it before it goes out.',
  },
]

export function AskYourCrm() {
  const reduce = useReducedMotion()
  return (
    <figure className="mx-auto w-full max-w-xl">
      <ol className="space-y-4">
        {LINES.map((l, i) => (
          <motion.li
            key={i}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.5 }}
            className={l.who === 'owner' ? 'flex justify-end' : 'flex justify-start'}
          >
            <p
              className={
                l.who === 'owner'
                  ? 'max-w-[85%] rounded-2xl rounded-br-sm bg-neon-purple/25 px-4 py-3 text-white'
                  : 'max-w-[85%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-white/85'
              }
            >
              {l.text}
            </p>
          </motion.li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-white/45">
        An example of an assistant connected to Jobber. The names are invented.
      </figcaption>
    </figure>
  )
}
