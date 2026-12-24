'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { PLATFORMS } from '@/lib/connect'

/**
 * The hero: pick a platform and watch an owner ask it something.
 *
 * The server renders the first conversation IN FULL, so a crawler, an answer
 * engine and a reader with scripting off all get the words. Typing starts only
 * after mount, and never under prefers-reduced-motion. It cycles on its own
 * until the reader picks a tab or hovers or focuses inside it, then stays put.
 */
const CHAR_MS = 16
const LINE_GAP_MS = 520
const HOLD_MS = 4200
const ALL = 99 // every line shown: the server-rendered state

/** `only` pins the demo to one platform: no tabs, no cycling (the per-platform pages). */
export function PlatformDemo({ only }: { only?: number } = {}) {
  const reduce = useReducedMotion()
  const [idx, setIdx] = useState(only ?? 0)
  const [line, setLine] = useState(ALL)
  const [chars, setChars] = useState(0)
  const [pinned, setPinned] = useState(false)
  const started = useRef(false)

  const p = PLATFORMS[idx]

  useEffect(() => {
    if (reduce || started.current) return
    started.current = true
    setLine(0)
    setChars(0)
  }, [reduce])

  useEffect(() => {
    if (reduce || line >= p.chat.length) return
    const text = p.chat[line].text
    if (chars < text.length) {
      const t = setTimeout(() => setChars((c) => Math.min(text.length, c + 2)), CHAR_MS)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => { setLine((l) => l + 1); setChars(0) }, LINE_GAP_MS)
    return () => clearTimeout(t)
  }, [line, chars, p, reduce])

  useEffect(() => {
    if (reduce || pinned || only !== undefined || line === ALL || line < p.chat.length) return
    const t = setTimeout(() => {
      setIdx((i) => (i + 1) % PLATFORMS.length)
      setLine(0)
      setChars(0)
    }, HOLD_MS)
    return () => clearTimeout(t)
  }, [line, pinned, p, reduce, only])

  function select(i: number) {
    setPinned(true)
    setIdx(i)
    if (reduce) { setLine(ALL); return }
    setLine(0)
    setChars(0)
  }

  return (
    <div
      className="w-full rounded-3xl border border-white/10 bg-secondary/60 p-5 shadow-glow-step md:p-7"
      onMouseEnter={() => setPinned(true)}
      onFocusCapture={() => setPinned(true)}
    >
      {only === undefined && (
      <div role="tablist" aria-label="Platform" className="flex flex-wrap gap-2">
        {PLATFORMS.map((pl, i) => (
          <button
            key={pl.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            aria-controls="platform-demo"
            onClick={() => select(i)}
            className={
              'rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 '
              + 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple '
              + (i === idx
                ? 'bg-primary-dark text-white'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white active:bg-white/15')
            }
          >
            {pl.name}
          </button>
        ))}
      </div>
      )}
      <p className={only === undefined ? 'mt-4 text-sm text-white/50' : 'text-sm text-white/50'}>{p.route}</p>

      <ol id="platform-demo" role={only === undefined ? 'tabpanel' : undefined} className="mt-5 min-h-[20rem] space-y-3">
        {p.chat.map((m, i) => {
          if (i > line) return null
          const typing = i === line
          return (
            <li key={`${p.id}-${i}`} className={m.who === 'owner' ? 'flex justify-end' : 'flex justify-start'}>
              <p
                className={
                  m.who === 'owner'
                    ? 'max-w-[88%] rounded-2xl rounded-br-sm bg-primary-dark/40 px-4 py-3 text-white'
                    : 'max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-white/85'
                }
              >
                {typing ? m.text.slice(0, chars) : m.text}
                {typing && (
                  <span aria-hidden className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-white/60" />
                )}
              </p>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-xs text-white/45">{p.demoNote}</p>
    </div>
  )
}
