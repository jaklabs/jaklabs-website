// The JAK Labs offer list: what each piece of work is called, how it is billed,
// and how long it takes. NO NUMBERS LIVE HERE — see lib/pricing.ts for those.
//
// ⚠️ THIS FILE EXISTS BECAUSE OF A LEAK, NOT FOR TIDINESS. When the prices came
// off the site on 2026-12-13 every page stopped RENDERING them, and
// `scripts/check-no-published-prices.mjs` still failed: `app/services/page.tsx`
// is a client component, so importing the offer table shipped the whole object
// — all five figures — into `.next/static/chunks/app/services/page-*.js`. The
// pages looked clean and the rate card was one view-source away.
//
// A price that is not displayed but IS delivered to the browser has not been
// withdrawn; it has been hidden, which is the weaker of the two things and the
// one that looks like the stronger. So the split is along the line that
// actually matters: this half is safe to send to a browser, the other half is
// not, and the import graph enforces it rather than a comment asking nicely.
//
// ⚠️ DO NOT ADD A PRICE FIELD HERE. Two guards will catch it — check-pricing
// (a figure outside the source of truth) and check-no-published-prices (a
// figure in the build output) — but the reason is this paragraph, not them.

export type Cadence = 'one-time' | 'monthly' | 'enquire' // spelling-ok: the offers cadence value

export interface Offer {

  id: string
  title: string
  cadence: Cadence
  /** Lead time for one-time work; billing terms for monthly. */
  terms: string
  /** The matching `id` in jak-labs/content-engine/facts.toml, so the two cannot drift. */
  fact: string
}

export const OFFERS: Record<string, Offer> = {
  aiReliability: {
    id: 'ai-reliability', title: 'AI Reliability Audit', cadence: 'one-time', terms: 'delivered in about a week',
    fact: 'price-audit',
  },
  localSeo: {
    id: 'local-seo', title: 'Local SEO Audit', cadence: 'one-time', terms: 'delivered in about a week',
    fact: 'price-seo-audit',
  },
  llmSprint: {
    id: 'llm-sprint', title: 'LLM Integration Sprint', cadence: 'one-time', terms: 'delivered in 2–4 weeks',
    fact: 'price-sprint',
  },
  opsAutomation: {
    id: 'ops-automation', title: 'Ops-Automation Build', cadence: 'one-time', terms: 'delivered in 2–4 weeks',
    fact: 'price-ops',
  },
  support: {
    id: 'support', title: 'Support after a build', cadence: 'monthly', terms: 'optional, cancel with notice',
    fact: 'price-support',
  },
  frontOffice: {
    id: 'front-office', title: 'Front Office',
    // Never had a number, and now none of them do — see lib/pricing.ts.
    cadence: 'enquire', terms: 'priced per business after the free Operations Audit', // spelling-ok: the offers cadence value
    fact: 'frontoffice-terms',
  },
}

/** The published price line for an offer. The only place these words are assembled.
 *
 * ⚠️ `enquire` renders "Monthly · <terms>" and never an empty price followed by a
 * middot. An offer with no number must not produce a line that LOOKS like a price
 * was meant to be there and is missing — that reads as a bug to a prospect, and a
 * page that looks broken where the price goes is worse than one that says
 * plainly how it is priced.
 */
export function subtitle(o: Offer): string {
  if (o.cadence === 'enquire') return `Monthly · ${o.terms}` // spelling-ok: the offers cadence value
  if (o.cadence === 'monthly') return `Per month · ${o.terms}`
  return `One-time · ${o.terms}`
}

/** ⚠️ THE CADENCE WORDS SURVIVE THE PRICES, AND THAT IS DELIBERATE.
 *
 * The October incident was a price and a duration read as a rate. Taking the
 * number away removes that particular misreading, but it introduces the other
 * half of the same problem: with no figure to anchor on, "delivered in 2–4
 * weeks" next to "optional, cancel with notice" gives a reader nothing to tell
 * a one-off build from a monthly commitment. So every line still opens with
 * `One-time` or `Per month`. It is the same disambiguation doing the same job,
 * now carrying it alone.
 */
