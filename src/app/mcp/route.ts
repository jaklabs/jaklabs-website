import 'server-only'
import { createHash } from 'node:crypto'
import { AUDIT_BOOKING_URL, CONTACT_API_URL, EMAIL, NAME, PHONE_DISPLAY } from '@/lib/business'
import { MANAGED_AI_PLANS, MANAGED_AI_PUBLISHED_ON, MANAGED_AI_SETUP } from '@/lib/published-prices'
import { MCP_SERVICES } from '@/lib/mcp-catalog'
import { handleRpc, type Deps } from '@/lib/mcp'
import { allowRequest, clientIp, forget, seenRecently, WINDOW_MS } from '@/lib/mcp-limits'

/**
 * `/mcp`: the JAK Labs MCP server. The tools, and the reasons for every limit
 * on them, are in src/lib/mcp.ts.
 *
 * ⚠️ ONE WRITE PATH. request_audit posts to the same contact Lambda as the
 * /contact form, so the enquiry reaches JD's inbox and the CRM exactly as a
 * form enquiry does. It never calls the CRM's booking endpoint (request only,
 * JD 2026-12-26).
 *
 * ⚠️ PRICES: published ones only. This route imports lib/published-prices.ts
 * and never lib/pricing.ts or lib/offers.ts; mcp.test.ts fails if it does.
 *
 * Stateless: no session, no stream, nothing always-on. GET (the optional SSE
 * stream) and DELETE (session end) answer 405, as the spec allows.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const SITE = 'https://jaklabs.io'

/** Only our own pages may call from a browser; a connector sends no Origin at all. */
function originAllowed(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return true
  try {
    const host = new URL(origin).hostname
    return host === 'localhost' || host === 'jaklabs.io' || host.endsWith('.jaklabs.io')
  } catch {
    return false
  }
}

const json = (status: number, body: object | null) =>
  body === null
    ? new Response(null, { status })
    : Response.json(body, { status, headers: { 'cache-control': 'no-store' } })

export async function POST(request: Request): Promise<Response> {
  if (!originAllowed(request)) return json(403, { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Origin not allowed' } })

  let msg: unknown
  try {
    const text = await request.text()
    // The largest legitimate call is an audit request well under this.
    if (text.length > 16_000) return json(413, { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request too large' } })
    msg = JSON.parse(text)
  } catch {
    return json(400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })
  }

  const ip = clientIp(request.headers)
  // A byte-identical request from the same address in the same window is a retry.
  const retryKey = (p: Record<string, string>) => createHash('sha256')
    .update(`${ip ?? 'no-ip'}\n${Math.floor(Date.now() / WINDOW_MS)}\n${JSON.stringify(p)}`)
    .digest('hex')

  const deps: Deps = {
    business: { name: NAME, url: SITE, email: EMAIL, phone: PHONE_DISPLAY, bookingUrl: AUDIT_BOOKING_URL },
    services: MCP_SERVICES,
    setup: MANAGED_AI_SETUP,
    monthly: MANAGED_AI_PLANS,
    publishedOn: MANAGED_AI_PUBLISHED_ON,
    isRetry: (p) => seenRecently(retryKey(p), Date.now()),
    forget: (p) => forget(retryKey(p)),
    allowed: () => allowRequest(ip, Date.now()),
    // CloudWatch: filter evt="mcp". Codes only.
    log: (e) => console.log(JSON.stringify({ evt: 'mcp', at: new Date().toISOString(), ...e })),
    async submit(payload) {
      try {
        const res = await fetch(CONTACT_API_URL, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10_000),
        })
        return { status: res.status }
      } catch {
        // Never answered (timeout, DNS): not a status the Lambda gave.
        return { status: 0 }
      }
    },
  }

  const out = await handleRpc(msg, deps)
  return json(out.status, out.body)
}

const notHere = () => new Response(null, { status: 405, headers: { allow: 'POST' } })
export const GET = notHere
export const DELETE = notHere
