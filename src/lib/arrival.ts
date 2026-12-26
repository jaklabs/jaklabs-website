// Where a jaklabs.io visitor came from, for the AI-Bookable test (row 11, 2026-12-25).
//
// Three values ride along with a contact-form submission and land on the lead in
// jaklabs-crm, SPARSE: a key is sent only when there is a value, never "" and
// never "direct". The contract is jaklabs-crm's (backend/src/shared/aiSource.js):
//
//   heardFrom     the visitor's own answer, one of HEARD_FROM_CODES
//   referrerHost  the first EXTERNAL site this tab arrived from, hostname only
//   utmSource     ?utm_source= on the landing URL, lower-case (ChatGPT tags its
//                 links utm_source=chatgpt.com)
//
// ⚠️ NO BUCKETING HERE, AND NO ASSISTANT HOST LIST. jaklabs-crm decides what
// counts as "AI assistant" when it READS, so adding a host to its list re-files
// every lead already captured. A list copied into this repo would freeze each
// lead at whatever it said the day it arrived.
//
// ⚠️ A HOSTNAME, NEVER A URL. The CRM matches hosts by equality, so a full URL
// would fall silently into OTHER, and a referrer's path can carry a ChatGPT
// conversation id or a search phrase that has no business in a CRM.
//
// ⚠️ FIRST TOUCH, per tab (sessionStorage, the same as lib/campaign.ts), and our
// own pages never count as where somebody came from.
//
// No imports, so src/lib/arrival.test.ts runs it without a browser. Mirrored in
// infrastructure/lambda/contact/index.mjs, which re-checks everything server side;
// the test asserts the two copies match.

export const HEARD_FROM_OPTIONS = [
  { value: 'google_search', label: 'Google search' },
  { value: 'google_maps', label: 'Google Maps' },
  { value: 'ai_assistant', label: 'AI assistant (ChatGPT, Gemini, Claude…)' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'referral', label: 'Someone recommended you' },
  { value: 'returning', label: 'Worked with you before' },
  { value: 'email', label: 'An email from JAK Labs' },
  { value: 'other', label: 'Somewhere else' },
] as const

export const HEARD_FROM_CODES = HEARD_FROM_OPTIONS.map((o) => o.value)

export const HOST_RE = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?)+$/
export const UTM_RE = /^[a-z0-9][a-z0-9._-]{0,63}$/
const HOST_MAX = 100

const REF_KEY = 'jl_ref'
const UTM_KEY = 'jl_utm_source'

export interface ArrivalStore {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

/** The host of a referrer URL, or '' when it is ours, malformed or absent. */
export function referrerHost(referrer: string, ownHost: string): string {
  if (typeof referrer !== 'string' || !referrer) return ''
  const m = /^https?:\/\/([^/?#:]+)/i.exec(referrer)
  if (!m) return ''
  const host = m[1].toLowerCase()
  if (host.length > HOST_MAX || !HOST_RE.test(host)) return ''
  const own = ownHost.toLowerCase().replace(/^www\./, '')
  if (host === 'jaklabs.io' || host.endsWith('.jaklabs.io') || (own && (host === own || host.endsWith(`.${own}`)))) return ''
  return host
}

/** `utm_source` off a query string, lower-cased, or '' when absent or not our shape. */
export function utmSource(search: string): string {
  const m = /[?&]utm_source=([^&#]*)/.exec(typeof search === 'string' ? search : '')
  if (!m) return ''
  let v = ''
  try { v = decodeURIComponent(m[1]).trim().toLowerCase() } catch { return '' }
  return UTM_RE.test(v) ? v : ''
}

function keep(store: ArrivalStore | null, key: string, value: string, valid: (v: string) => boolean): string {
  if (store) {
    try {
      const kept = store.getItem(key)
      if (kept && valid(kept)) return kept
    } catch { /* fall through to this page's value */ }
  }
  if (value && store) {
    try { store.setItem(key, value) } catch { /* still sent with this submission */ }
  }
  return value
}

/** Record this page load (first touch wins) and return what the tab arrived with. */
export function captureArrival(
  page: { referrer: string; search: string; host: string },
  store: ArrivalStore | null,
): { referrerHost: string; utmSource: string } {
  return {
    referrerHost: keep(store, REF_KEY, referrerHost(page.referrer, page.host), (v) => v.length <= HOST_MAX && HOST_RE.test(v)),
    utmSource: keep(store, UTM_KEY, utmSource(page.search), (v) => UTM_RE.test(v)),
  }
}

/** The three fields as the POST body carries them: a key only when it has a value. */
export function sourceFields(a: { heardFrom: string; referrerHost: string; utmSource: string }): Record<string, string> {
  const out: Record<string, string> = {}
  if ((HEARD_FROM_CODES as readonly string[]).includes(a.heardFrom)) out.heardFrom = a.heardFrom
  if (a.referrerHost && HOST_RE.test(a.referrerHost)) out.referrerHost = a.referrerHost
  if (a.utmSource && UTM_RE.test(a.utmSource)) out.utmSource = a.utmSource
  return out
}
