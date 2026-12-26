import type { ReactNode } from 'react'

// Shared layout for /privacy and /terms: the approved text, plainly set.

/** "December 26, 2026" from "2026-12-26", fixed to UTC so the build machine's zone never moves the day. */
export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="fx-page">
      <section className="pt-28 pb-24 md:pt-32">
        <article className="container-custom max-w-3xl leading-relaxed text-white/75">
          <h1 className="heading-xl mb-4">{title}</h1>
          <p className="text-sm text-white/45">Last updated: {longDate(updated)}</p>
          {children}
        </article>
      </section>
    </div>
  )
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-12 text-2xl font-semibold text-white">{children}</h2>
}
export function H3({ children }: { children: ReactNode }) {
  return <p className="mt-6 font-semibold text-white">{children}</p>
}
export function P({ children }: { children: ReactNode }) {
  return <p className="mt-4">{children}</p>
}
export function UL({ children }: { children: ReactNode }) {
  return <ul className="mt-4 list-disc space-y-2 pl-6">{children}</ul>
}
export function B({ children }: { children: ReactNode }) {
  return <strong className="text-white">{children}</strong>
}
