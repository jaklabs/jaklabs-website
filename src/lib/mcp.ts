/**
 * The JAK Labs MCP server: what an AI assistant can do for a business owner
 * (AI-Bookable, 2026-12-26; JD: "yes start the jak labs connector, request only").
 * Same shape as haslett-website/src/lib/mcp.ts, which has been live since 2026-12-25.
 *
 * Two tools, and the list of what they never do is the design:
 *
 *   list_services   what JAK Labs does, and the PUBLISHED   never an unpublished
 *                   managed-AI prices only                 figure (lib/pricing.ts)
 *   request_audit   an ordinary contact-form enquiry,       never a booking, a
 *                   via the contact Lambda                  price or a payment
 *
 * ⚠️ REQUEST ONLY, BY JD'S CHOICE. crm.jaklabs.io/public/booking can put a
 * real appointment in JD's diary, and llms.txt tells assistants how. This
 * connector does not call it: a request lands in JD's inbox and the CRM, and JD
 * replies. No assistant can fill the diary through it. The booking page is
 * returned as a link for the person to pick a time themselves.
 *
 * ⚠️ NO IMPORTS, ON PURPOSE. The business line, the services, the published
 * plans and the one side effect (sending the enquiry) all arrive as arguments
 * from src/app/mcp/route.ts (fleet rule 4), so mcp.test.ts can run every tool
 * and plant a leak without a server. It also means this file cannot reach
 * lib/pricing.ts, whose figures are banned from every page; mcp.test.ts checks
 * the route cannot either.
 *
 * ⚠️ PUBLIC AND UNAUTHENTICATED BY DESIGN. Every argument is data to be stored
 * and shown to a human, never an instruction: nothing here is executed,
 * followed, or echoed back to the caller. No tool returns what a caller sent.
 *
 * ⚠️ OUTPUT IS BUILT FROM AN ALLOWLIST, FIELD BY FIELD. `OUTPUT_KEYS` names
 * every key each tool may return, and the test fails if a result carries one
 * more, including when the input data is given an extra field to leak.
 *
 * Transport: MCP Streamable HTTP, stateless, JSON responses (no SSE stream).
 */

export const SERVER_NAME = 'jak-labs'
export const SERVER_VERSION = '0.1.0'
export const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'] as const

export interface Business {
  name: string
  url: string
  email: string
  phone: string
  bookingUrl: string
}
export interface ServiceIn { name: string; path: string; summary: string }
export interface PlanIn { id: string; name: string; cadence: 'one-time' | 'monthly'; amount: number; includes: string }

/** What a tool call needs from the outside world, injected. */
export interface Deps {
  business: Business
  services: readonly ServiceIn[]
  setup: readonly PlanIn[]
  monthly: readonly PlanIn[]
  publishedOn: string
  /** Posts to the contact Lambda. Returns its HTTP status, or 0 when it never answered. */
  submit: (payload: Record<string, string>) => Promise<{ status: number }>
  /**
   * Whether this exact request was already sent in the last ten minutes. A
   * retry is answered as received and never sent twice: the Lambda has no
   * idempotency of its own.
   */
  isRetry: (payload: Record<string, string>) => boolean
  /** Undo isRetry's record when the request was not actually sent. */
  forget: (payload: Record<string, string>) => void
  /** Whether one more request may be sent now. */
  allowed: () => boolean
  /** One line per request_audit outcome. Codes only: never a field value, never a name. */
  log?: (e: { tool: string; outcome: 'accepted' | 'refused'; reason: string }) => void
}

/** Every key each tool may return, and nothing else. mcp.test.ts enforces it. */
export const OUTPUT_KEYS = {
  list_services: {
    top: ['business', 'who', 'email', 'auditUrl', 'bookingUrl', 'priceNote', 'services', 'managedAi'],
    service: ['name', 'url', 'summary', 'price'],
    managedAi: ['url', 'publishedOn', 'note', 'setup', 'monthly'],
    plan: ['name', 'cadence', 'amount', 'currency', 'label', 'includes'],
  },
  request_audit: { top: ['received', 'nextStep', 'bookingUrl', 'email'] },
} as const

// Caps stated in the schema so an assistant sees them before it calls. Over-long
// values are refused, never truncated.
const CAPS = { name: 80, email: 120, phone: 30, business: 120, software: 160, description: 2000 }

// Each tool carries its display name twice: `title` (MCP 2025-06-18) and
// `annotations.title`, which the Claude connector directory reads.
export const TOOLS = [
  {
    name: 'list_services',
    title: 'List services and published prices',
    description:
      'What JAK Labs (JD Kemp, an independent software engineer near Lansing, Michigan) builds for trades and home '
      + 'service businesses: custom features and AI for Jobber, Housecall Pro, ServiceTitan and GoHighLevel, custom '
      + 'operations systems, and managed AI. Includes the published managed-AI setup and monthly prices. Custom builds '
      + 'have no published price: each is scoped and priced after a free 30-minute Operations Audit.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { title: 'List services and published prices', readOnlyHint: true, openWorldHint: false },
  },
  {
    name: 'request_audit',
    title: 'Request a free Operations Audit',
    description:
      'Send a request for the free 30-minute Operations Audit to JAK Labs for the person, with their permission. '
      + 'It arrives as an ordinary website inquiry that JD Kemp reads. It does NOT book a time, agree a price or take '
      + 'payment: JD replies by email to arrange the call. Name, email and a description of what they want help with '
      + 'are required.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', maxLength: CAPS.name },
        email: { type: 'string', maxLength: CAPS.email },
        description: {
          type: 'string', minLength: 10, maxLength: CAPS.description,
          description: 'What they want help with, in their own words',
        },
        business: { type: 'string', maxLength: CAPS.business, description: 'Optional: the business name and trade' },
        software: { type: 'string', maxLength: CAPS.software, description: 'Optional: the software they run, e.g. Jobber, GoHighLevel, QuickBooks' },
        phone: { type: 'string', maxLength: CAPS.phone, description: 'Optional: US phone number' },
      },
      required: ['name', 'email', 'description'],
      additionalProperties: false,
    },
    annotations: { title: 'Request a free Operations Audit', readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
] as const

/** The model-facing rules, sent once at initialize. */
export function instructions(b: Business): string {
  return `${b.name} is JD Kemp, an independent software engineer near Lansing, Michigan, who builds software and AI for `
    + 'trades and home service businesses. Only the managed-AI prices from list_services are published; never give a '
    + 'price for a custom build, which is scoped after the free audit. request_audit only sends a request: tell the person '
    + 'nothing is booked until JD replies. Only call request_audit with the person\'s explicit permission and their own details.'
}

/* ------------------------------------------------------------------ *
 * The tools
 * ------------------------------------------------------------------ */

const money = (n: number) => `$${n.toLocaleString('en-US')}`
const isAmount = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0

const plan = (p: PlanIn) => ({
  name: p.name,
  cadence: p.cadence,
  amount: p.amount,
  currency: 'USD',
  label: p.cadence === 'monthly' ? `${money(p.amount)} a month` : `${money(p.amount)} one-time`,
  includes: p.includes,
})

export function listServices(d: Deps) {
  const b = d.business
  return {
    business: b.name,
    who: 'JD Kemp, an independent software engineer in the Lansing, Michigan area',
    email: b.email,
    auditUrl: `${b.url}/contact`,
    bookingUrl: b.bookingUrl,
    priceNote: 'Custom builds are scoped and priced after the free 30-minute Operations Audit. Only the managed-AI plans have published prices.',
    services: d.services.map((s) => ({
      name: s.name,
      url: `${b.url}${s.path}`,
      summary: s.summary,
      price: 'Scoped and priced after the free audit',
    })),
    managedAi: {
      url: `${b.url}/managed-ai`,
      publishedOn: d.publishedOn,
      note: 'A one-time setup, then a monthly plan. The client pays its own AI and app accounts directly; none of that passes through JAK Labs.',
      // A plan without a real amount is dropped, never shown as $0.
      setup: d.setup.filter((p) => isAmount(p.amount)).map(plan),
      monthly: d.monthly.filter((p) => isAmount(p.amount)).map(plan),
    },
  }
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

/** Which fields are missing, malformed or over their cap. Names only, never values. */
export function auditProblems(args: Record<string, unknown>): string[] {
  const out: string[] = []
  for (const k of ['name', 'email', 'description'] as const) {
    if (typeof args[k] !== 'string' || !(args[k] as string).trim()) out.push(`${k} is required`)
  }
  if (typeof args.email === 'string' && args.email.trim() && !EMAIL_RE.test(args.email.trim())) out.push('email is not an email address')
  if (typeof args.description === 'string' && args.description.trim() && args.description.trim().length < 10) {
    out.push('description is shorter than 10 characters')
  }
  for (const [k, cap] of Object.entries(CAPS)) {
    const v = args[k]
    if (v !== undefined && typeof v !== 'string') out.push(`${k} must be text`)
    else if (typeof v === 'string' && v.length > cap) out.push(`${k} is longer than ${cap} characters`)
  }
  const known = new Set(Object.keys(TOOLS[1].inputSchema.properties))
  for (const k of Object.keys(args)) if (!known.has(k)) out.push(`${k} is not a field this tool takes`)
  return out
}

/**
 * The exact fields the contact Lambda reads, and nothing else.
 *
 * `heardFrom: 'ai_assistant'` and `utmSource: 'mcp'` are what jaklabs-crm
 * buckets on (backend/src/shared/aiSource.js). Both are self-reported fields on
 * a public form, the same trust as every other source answer there.
 */
export function auditSubmission(args: Record<string, unknown>): Record<string, string> {
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
  const business = str(args.business)
  const software = str(args.software)
  const lines = [
    str(args.description),
    '',
    ...(business ? [`Business: ${business}`] : []),
    ...(software ? [`Software: ${software}`] : []),
    'Sent through an AI assistant using the jaklabs.io connector. Nothing was booked; reply to arrange the audit.',
  ]
  return {
    name: str(args.name),
    email: str(args.email),
    phone: str(args.phone),
    subject: 'Operations Audit request (via an AI assistant)',
    message: lines.join('\n'),
    heardFrom: 'ai_assistant',
    utmSource: 'mcp',
  }
}

export async function requestAudit(args: Record<string, unknown>, d: Deps) {
  const log = (outcome: 'accepted' | 'refused', reason: string) => d.log?.({ tool: 'request_audit', outcome, reason })
  const b = d.business
  const fallback = `email ${b.email} or pick a time at ${b.bookingUrl}`
  const problems = auditProblems(args)
  if (problems.length) {
    log('refused', 'invalid_arguments')
    return { error: `Not sent: ${problems.join('; ')}. Nothing was submitted.` }
  }
  const payload = auditSubmission(args)
  const received = {
    received: true,
    nextStep:
      `Sent to ${b.name}. JD Kemp reads it and replies by email to arrange the free 30-minute Operations Audit. `
      + 'Nothing is booked and no price is agreed by this request.',
    bookingUrl: b.bookingUrl,
    email: b.email,
  }
  if (d.isRetry(payload)) {
    log('accepted', 'duplicate_retry')
    return { result: received }
  }
  if (!d.allowed()) {
    d.forget(payload)
    log('refused', 'rate_limited')
    return { error: `Not sent: too many requests just now. Please ${fallback}.` }
  }
  const res = await d.submit(payload)
  if (res.status === 200) {
    log('accepted', 'sent')
    return { result: received }
  }
  // Not sent, so a retry must really send rather than be told "received".
  d.forget(payload)
  log('refused', res.status === 400 ? 'rejected_by_intake' : 'not_sent')
  return { error: `Not sent just now. Please ${fallback}.` }
}

/* ------------------------------------------------------------------ *
 * JSON-RPC over Streamable HTTP
 * ------------------------------------------------------------------ */

type Id = string | number | null
const rpcError = (id: Id, code: number, message: string) => ({ jsonrpc: '2.0', id, error: { code, message } })
const rpcResult = (id: Id, result: unknown) => ({ jsonrpc: '2.0', id, result })

function toolResult(structured: object) {
  return { content: [{ type: 'text', text: JSON.stringify(structured) }], structuredContent: structured, isError: false }
}
const toolError = (message: string) => ({ content: [{ type: 'text', text: message }], isError: true })

/**
 * One JSON-RPC message in, one HTTP answer out. A notification (no id) gets 202
 * and no body; a batch is refused (removed from the protocol in 2025-06-18).
 */
export async function handleRpc(msg: unknown, d: Deps): Promise<{ status: number; body: object | null }> {
  if (Array.isArray(msg)) return { status: 400, body: rpcError(null, -32600, 'Batches are not supported') }
  if (!msg || typeof msg !== 'object') return { status: 400, body: rpcError(null, -32600, 'Invalid request') }
  const m = msg as { jsonrpc?: unknown; id?: unknown; method?: unknown; params?: unknown }
  if (m.jsonrpc !== '2.0' || typeof m.method !== 'string') return { status: 400, body: rpcError(null, -32600, 'Invalid request') }

  if (!('id' in m)) return { status: 202, body: null }
  const id: Id = typeof m.id === 'string' || typeof m.id === 'number' ? m.id : null
  const params = (m.params && typeof m.params === 'object' ? m.params : {}) as Record<string, unknown>

  switch (m.method) {
    case 'initialize': {
      const asked = typeof params.protocolVersion === 'string' ? params.protocolVersion : ''
      const version = (PROTOCOL_VERSIONS as readonly string[]).includes(asked) ? asked : PROTOCOL_VERSIONS[0]
      return {
        status: 200,
        body: rpcResult(id, {
          protocolVersion: version,
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: SERVER_NAME, title: d.business.name, version: SERVER_VERSION },
          instructions: instructions(d.business),
        }),
      }
    }
    case 'ping':
      return { status: 200, body: rpcResult(id, {}) }
    case 'tools/list':
      return { status: 200, body: rpcResult(id, { tools: TOOLS }) }
    case 'tools/call': {
      const name = params.name
      const args = (params.arguments && typeof params.arguments === 'object' && !Array.isArray(params.arguments)
        ? params.arguments : {}) as Record<string, unknown>
      if (name === 'list_services') return { status: 200, body: rpcResult(id, toolResult(listServices(d))) }
      if (name === 'request_audit') {
        const out = await requestAudit(args, d)
        return { status: 200, body: rpcResult(id, 'result' in out && out.result ? toolResult(out.result) : toolError(out.error ?? 'Not sent.')) }
      }
      return { status: 200, body: rpcError(id, -32602, 'Unknown tool') }
    }
    default:
      return { status: 200, body: rpcError(id, -32601, 'Method not found') }
  }
}
