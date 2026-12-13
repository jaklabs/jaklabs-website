// Every price for JAK Labs, in ONE place.
//
// ⚠️⚠️ NONE OF THESE ARE PUBLISHED ANY MORE (JD, 2026-12-13). The homepage, the
// services page, /payments, /industries and /ai-for-small-business quoted money
// to people who had never spoken to him. He wants the free Operations Audit
// first and the number after he has seen the job — "I would rather them consult
// with me and meet and then we can talk about pricing".
//
// So `subtitle()` renders the CADENCE and the TERMS and never the figure, and
// no page reads `.price` any more. `scripts/check-no-published-prices.mjs`
// scans the built HTML and fails the build if one reappears.
//
// THE NUMBERS STAY IN THIS FILE ON PURPOSE. They are what JD quotes on the
// call; deleting them would move them into his head and into old PDFs, which is
// how two clients get told two different figures. Keeping one definition also
// keeps the guard honest — both checks read this file to know what to look for,
// so a reprice updates the ban list by itself. This file is now INTERNAL: the
// rule below is unchanged in force and stronger in scope.
//
// WHY THIS EXISTS — the measurement, taken 2026-11-07
//
// The five service prices were written out as string literals in FIVE files:
// `app/services/page.tsx` (the ladder), `app/services/layout.tsx` (its meta
// description), `app/layout.tsx` (the root meta description, "Most builds
// $2,500–$10,000"), `app/payments/page.tsx` (a second, independent copy of the
// whole list), and the stats strip at the top of the services page
// ("$2.5–10K"). Nothing connected them.
//
// This is `business.ts`'s disease exactly: that file exists because swapping one
// contact address was logged as "a three-line change" and was eleven, across
// nine files. A price is worse than an address, because a stale one is not a
// broken link — it is a number a prospect reads, believes, and quotes back.
// `scripts/check-pricing.mjs` fails the build on a hard-coded copy.
//
// ⚠️ DO NOT WRITE A PRICE ANYWHERE ELSE. The failure being prevented is not
// untidiness: it is the sixth call site added later, which keeps the old number
// and is wrong on exactly one page nobody re-reads.
//
// ── THE ONE-TIME / RECURRING TRAP, WHICH IS LOAD-BEARING ────────────────────
//
// ⚠️⚠️ A PRICE AND A DURATION SIDE BY SIDE ARE READ AS A RATE unless something
// between them forbids it. `app/services/page.tsx` carries the incident in
// full: the SEO audit read `$1,500 flat · about a week` until 2026-10-15, and a
// reader in a Facebook group quoted it back as "1500 / week (about)" — he
// parsed the middot as "per" and the duration as the billing period, turning a
// one-off audit into a $6,000-a-month retainer, and concluded the pricing
// sounded "unsure and open to charging more".
//
// "flat" only denies HOURLY billing. It does not deny a RECURRING one, which is
// the reading that actually happened.
//
// So every entry here carries an explicit `cadence`, and `subtitle()` renders
// it as the words that survived that incident: "one-time · delivered in …" for
// work that ends, "per month · ongoing …" for work that does not. That matters
// more now than it did in October, because this file introduces a GENUINELY
// recurring product alongside the one-off ones — so "no price says per month"
// is no longer available as the thing that disambiguates them. It has to be
// said on every line, in both directions.

// ── WHY ONE OFFER DELIBERATELY CARRIES NO NUMBER (JD, 2026-11-07) ───────────
//
// Front Office is sold by enquiry: "let's not talk about pricing and get the
// client to inquire first." That cuts against this page's own argument that the
// positioning rests on published prices — and the argument was right, for the
// work it was written about. A fixed-scope audit or build has one deliverable,
// so it has one number, and withholding it only costs the reader time.
//
// Work that CONTINUES does not have one number. A handyman fielding forty
// enquiries a month and a med spa fielding four hundred are the same page and
// very different work, so any single published figure is wrong for one of them
// — and the usual fix, a tiered volume table, prices the thing by message count
// when what the buyer is actually purchasing is "nobody gets missed".
//
// ⚠️ AND THE OBJECTION THIS NORMALLY RAISES DOES NOT APPLY HERE. "A prospect who
// has to book a call to learn a number usually just leaves" assumes the only way
// in is a call. It is not: the 30-minute Operations Audit and the 7-check website
// review are free, need no signup, and are already the front door (`audit-free`).
// So the ask is not "call me to hear a price", it is "take the free audit, and
// the scope comes out of what it finds" — which is a better first step than a
// number the reader cannot yet apply to themselves.
//
// Embedded Engineering has published this way since it existed, so this is the
// existing pattern rather than a new exception.

import type { Offer } from './offers'
import { OFFERS } from './offers'

/** What JD quotes, keyed by the offer id in lib/offers.ts.
 *
 * ⚠️ NOTHING IN src/app OR src/components MAY IMPORT THIS FILE. It is read by
 * `scripts/check-pricing.mjs` and `scripts/check-no-published-prices.mjs`, and
 * by JD on the call. An import from a page is how the figures reached a browser
 * the first time — see the note at the top of lib/offers.ts.
 */
export const PRICES: Record<string, string> = {
  'ai-reliability': '$2,500',
  'local-seo': '$1,500',
  'llm-sprint': 'From $7,500',
  'ops-automation': 'From $6,000',
  'support': '$1–2K',
  // Front Office has never had one — see the Cadence note above.
  'front-office': '',
}

/** The price for an offer, for quoting. Never rendered. */
export const priceOf = (o: Offer): string => PRICES[o.id] ?? ''

/** Every offer that has a number, for the quote conversation. */
export const quotable = (): Array<[string, string]> =>
  Object.values(OFFERS).filter((o) => PRICES[o.id]).map((o) => [o.title, PRICES[o.id]])

/** The typical build range. Not published since 2026-12-13; kept as the figure
 * JD quotes and as the string both guards ban from the build output. */
export const BUILD_RANGE = '$2,500–$10,000'
export const BUILD_RANGE_SHORT = '$2.5–10K'
