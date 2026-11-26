/**
 * Campaign attribution — the smallest thing that makes "scale what works" answerable.
 *
 * An ad links to a page with `?c=VIBE_RESCUE`. The visitor reads, maybe runs the free
 * audit, and only later hits /contact — by which point the query string is long gone.
 * So the code is captured on first sight and carried in sessionStorage until the form
 * is actually submitted.
 *
 * ⚠️ WHY THIS EXISTS AT ALL. The brief was "target everyone and scale what works",
 * which is only a strategy if something can say which one worked. The outreach cron
 * already demonstrates the alternative: it once sent 100 emails across three campaigns
 * and two templates in one run, and the reply rate from that run means nothing, because
 * no reply can be traced to the thing that caused it. Running ads without this would
 * reproduce that at ad spend.
 *
 * ⚠️ IT DOES NOT GATE ANYTHING. The audit tool deliberately has no email gate — the
 * reasoning is in AuditTool.tsx and it is right. This reads a query parameter the
 * visitor already arrived with and asks for nothing.
 *
 * sessionStorage, not localStorage: attribution should last a visit, not follow someone
 * around for weeks and then credit an ad they saw in March.
 */

import { cityCampaigns } from './cities'

const KEY = 'jl_campaign'

// Codes are ours, from ads/scripts/*.md. Anything else is ignored rather than stored —
// a querystring is attacker-controlled text, and it ends up in a CRM record a human
// reads. An unrecognised code is far more likely to be junk than a campaign nobody
// told this file about.
const ADS = ['VIBE_RESCUE', 'OPERATOR', 'BROKEN_SITE'] as const
export type Campaign = (typeof ADS)[number]

// The city pages under /ai-for-small-business each hand over their own code, so an
// enquiry records which city produced it. DERIVED from the slug list rather than
// written out again here — see lib/cities.ts for why the codes are computed and why
// this file imports that tiny module and not the city copy.
//
// A Set, because this is now 3 ad codes plus one per city and `includes` on a
// growing array inside a page load is the kind of thing that is fine until it isn't.
const KNOWN: ReadonlySet<string> = new Set<string>([...ADS, ...cityCampaigns()])

function safe<T>(fn: () => T, fallback: T): T {
  // Private windows and blocked site data throw on access rather than returning null.
  try { return fn() } catch { return fallback }
}

/** Call once on mount. Captures `?c=` if present and recognised; never overwrites. */
export function captureCampaign(): void {
  if (typeof window === 'undefined') return
  const raw = new URLSearchParams(window.location.search).get('c')
  if (!raw) return
  const code = raw.toUpperCase()
  if (!KNOWN.has(code)) return
  // First touch wins. If someone arrives on BROKEN_SITE and later clicks an OPERATOR
  // ad, the first ad is the one that did the work of getting them here.
  if (safe(() => sessionStorage.getItem(KEY), null)) return
  safe(() => sessionStorage.setItem(KEY, code), undefined)
}

/** The captured code, or null. Null means direct/organic — a real answer, not a gap. */
export function getCampaign(): string | null {
  if (typeof window === 'undefined') return null
  return safe(() => sessionStorage.getItem(KEY), null)
}

/**
 * Record a city page as the first touch, with no query string involved.
 *
 * ⚠️ WHY THIS IS NEEDED AT ALL, AND IT IS NOT OBVIOUS. The city pages link to
 * /contact with `?c=AI_DETROIT` on the href, so a visitor who clicks that button
 * is attributed correctly by `captureCampaign()` on arrival. But the visitor who
 * reads the Detroit page, wanders off to /services to look at prices, and only
 * then goes to /contact arrives with no query string and lands as organic — and
 * that is the more common path, because the page deliberately links to /services.
 *
 * So the page marks itself on mount. Same key, same first-touch rule, same
 * allowlist: this cannot store anything `captureCampaign` would have refused.
 *
 * ⚠️ IT MUST NOT OVERWRITE. Somebody arriving on a real ad and later browsing a
 * city page was brought here by the ad; the city page is where they went next,
 * not what did the work of getting them here.
 */
export function markCampaign(code: string): void {
  if (typeof window === 'undefined') return
  if (!KNOWN.has(code)) return
  if (safe(() => sessionStorage.getItem(KEY), null)) return
  safe(() => sessionStorage.setItem(KEY, code), undefined)
}
