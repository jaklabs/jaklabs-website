// Rate limit and retry memory for the MCP server's request_audit.
//
// ⚠️ THIS IS THE ONLY LIMIT ON THIS PATH. The contact Lambda has none of its
// own (it is a public endpoint the /contact page posts to), so nothing else
// stops a loop in an assistant from sending JD fifty identical enquiries.
//
// ⚠️ PER PLATFORM, NOT PER PERSON. A connector call arrives from the
// assistant's servers, so every Claude or ChatGPT user shares that platform's
// addresses. The limits are sized for that, with a total across all callers on
// top, the same numbers haslett-website has run since 2026-12-25.
//
// In memory, per server instance: a cold start forgets, which lets a real
// person through rather than locking them out. Takes `now` as an argument
// (fleet rule 4), so the test never sleeps.

export const WINDOW_MS = 10 * 60 * 1000
export const DAY_MS = 24 * 60 * 60 * 1000
export interface Limits { windowMax: number; dayMax: number }
export const PLATFORM_LIMITS: Limits = { windowMax: 30, dayMax: 150 }
export const TOTAL_LIMITS: Limits = { windowMax: 60, dayMax: 300 }
/** Bound on tracked keys: the key is an address a caller controls. */
const MAX_TRACKED = 5000

const hits = new Map<string, number[]>()
const sent = new Map<string, number>()

function take(key: string, now: number, limits: Limits): boolean {
  const all = (hits.get(key) ?? []).filter((t) => now - t < DAY_MS)
  const recent = all.filter((t) => now - t < WINDOW_MS)
  if (recent.length >= limits.windowMax || all.length >= limits.dayMax) {
    hits.set(key, all)
    return false
  }
  all.push(now)
  hits.set(key, all)
  return true
}

function prune(now: number): void {
  if (hits.size >= MAX_TRACKED) {
    // forEach, not for-of: tsconfig.json has no target, so tsc reads ES5.
    hits.forEach((v, k) => { if (v.every((t) => now - t >= DAY_MS)) hits.delete(k) })
  }
  if (sent.size >= MAX_TRACKED) {
    sent.forEach((t, k) => { if (now - t >= WINDOW_MS) sent.delete(k) })
  }
}

/**
 * One more request from this address: its platform bucket AND the total must
 * both have room. The total only counts calls that passed the platform check,
 * so one noisy platform cannot spend the others' share by being refused.
 */
export function allowRequest(ip: string | null, now: number): boolean {
  prune(now)
  if (!take(`ip:${ip ?? 'none'}`, now, PLATFORM_LIMITS)) return false
  return take('all', now, TOTAL_LIMITS)
}

/**
 * Was this exact payload, from this address, already sent in the last ten
 * minutes? Records it when not. NOT an identity match: it never compares one
 * person's details with another's (fleet rule 1), only a byte-identical retry
 * with itself.
 */
export function seenRecently(key: string, now: number): boolean {
  prune(now)
  const t = sent.get(key)
  if (t !== undefined && now - t < WINDOW_MS) return true
  sent.set(key, now)
  return false
}

/** Forget a send that failed, so the retry is really sent. */
export function forget(key: string): void {
  sent.delete(key)
}

/** Test hook. Never called from the route. */
export function _reset(): void {
  hits.clear()
  sent.clear()
}

/**
 * The client IP. `x-forwarded-for` is a comma-separated chain and the client is
 * the FIRST entry; the last is CloudFront's own address, shared by everyone.
 * Returns null rather than inventing one.
 */
export function clientIp(headers: Headers): string | null {
  const first = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  if (first) return first
  return headers.get('x-real-ip')?.trim() || null
}
