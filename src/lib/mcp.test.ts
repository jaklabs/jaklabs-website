/**
 * The JAK Labs MCP server (lib/mcp.ts), run against the real services and
 * published plans, with the one side effect (sending the enquiry) faked. Each
 * test is a mistake this server could make in public.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import path from 'node:path'
import * as mcp from './mcp'
import { MCP_SERVICES } from './mcp-catalog'
import { MANAGED_AI_PLANS, MANAGED_AI_PUBLISHED_ON, MANAGED_AI_SETUP } from './published-prices'
import { AUDIT_BOOKING_URL, EMAIL, NAME, PHONE_DISPLAY } from './business'
import { allowRequest, seenRecently, forget, clientIp, _reset, PLATFORM_LIMITS, TOTAL_LIMITS, WINDOW_MS, DAY_MS } from './mcp-limits'

const ROOT = path.join(__dirname, '../..')
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8')

function deps(over: Partial<mcp.Deps> = {}) {
  const sent: Record<string, string>[] = []
  const seen = new Set<string>()
  const d: mcp.Deps = {
    business: { name: NAME, url: 'https://jaklabs.io', email: EMAIL, phone: PHONE_DISPLAY, bookingUrl: AUDIT_BOOKING_URL },
    services: MCP_SERVICES,
    setup: MANAGED_AI_SETUP,
    monthly: MANAGED_AI_PLANS,
    publishedOn: MANAGED_AI_PUBLISHED_ON,
    isRetry: (p) => { const k = JSON.stringify(p); if (seen.has(k)) return true; seen.add(k); return false },
    forget: (p) => { seen.delete(JSON.stringify(p)) },
    allowed: () => true,
    submit: async (p) => { sent.push(p); return { status: 200 } },
    ...over,
  }
  return { d, sent }
}

const call = async (d: mcp.Deps, name: string, args: Record<string, unknown> = {}) =>
  ((await mcp.handleRpc({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }, d)).body as any).result

const GOOD = {
  name: 'TEST AI-Bookable MCP', email: 'test.mcp@example.com',
  description: 'TEST SUBMISSION, please ignore. Checking the JAK Labs MCP connector.',
}

const keysOf = (o: object) => Object.keys(o).sort()
const within = (o: object, allowed: readonly string[], where: string) =>
  assert.deepEqual(keysOf(o).filter((k) => !allowed.includes(k)), [], `${where} carries a key outside OUTPUT_KEYS`)

/* ---- the protocol ------------------------------------------------- */

test('initialize answers with tools, our name, and a version the client asked for', async () => {
  const { d } = deps()
  const r = ((await mcp.handleRpc({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } }, d)).body as any).result
  assert.equal(r.protocolVersion, '2025-03-26')
  assert.ok(r.capabilities.tools)
  assert.equal(r.serverInfo.name, 'jak-labs')
  assert.equal(r.serverInfo.title, NAME)
  const odd = ((await mcp.handleRpc({ jsonrpc: '2.0', id: 2, method: 'initialize', params: { protocolVersion: '1999-01-01' } }, d)).body as any).result
  assert.equal(odd.protocolVersion, mcp.PROTOCOL_VERSIONS[0])
})

test('a notification gets 202 and no body; a batch and junk are refused', async () => {
  const { d } = deps()
  assert.deepEqual(await mcp.handleRpc({ jsonrpc: '2.0', method: 'notifications/initialized' }, d), { status: 202, body: null })
  assert.equal((await mcp.handleRpc([{ jsonrpc: '2.0', id: 1, method: 'ping' }], d)).status, 400)
  assert.equal((await mcp.handleRpc('hello', d)).status, 400)
  assert.equal(((await mcp.handleRpc({ jsonrpc: '2.0', id: 1, method: 'nope' }, d)).body as any).error.code, -32601)
  assert.equal(((await mcp.handleRpc({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'book_now' } }, d)).body as any).error.code, -32602)
})

test('every tool has a title twice and the read-only / destructive hints the directory requires', () => {
  assert.deepEqual(mcp.TOOLS.map((t) => t.name), ['list_services', 'request_audit'])
  for (const t of mcp.TOOLS) {
    assert.ok(t.title && t.annotations.title === t.title, `${t.name} title`)
    assert.equal(typeof t.annotations.readOnlyHint, 'boolean', `${t.name} readOnlyHint`)
  }
  const req = mcp.TOOLS[1].annotations as { readOnlyHint: boolean; destructiveHint?: boolean }
  assert.equal(req.readOnlyHint, false)
  assert.equal(req.destructiveHint, false)
})

/* ---- list_services ------------------------------------------------ */

test('list_services returns only allowlisted keys, even when the data carries an extra field', async () => {
  const leaky = MANAGED_AI_SETUP.map((p) => ({ ...p, cost: 900, internalNote: 'margin' })) as any
  const { d } = deps({ setup: leaky, services: MCP_SERVICES.map((s) => ({ ...s, secret: 'x' })) as any })
  const r = (await call(d, 'list_services')).structuredContent
  const K = mcp.OUTPUT_KEYS.list_services
  within(r, K.top, 'list_services')
  for (const s of r.services) within(s, K.service, 'a service')
  within(r.managedAi, K.managedAi, 'managedAi')
  for (const p of [...r.managedAi.setup, ...r.managedAi.monthly]) within(p, K.plan, 'a plan')
  assert.ok(!JSON.stringify(r).includes('margin'))
})

test('list_services shows exactly the six published plans, at their published amounts', async () => {
  const { d } = deps()
  const r = (await call(d, 'list_services')).structuredContent
  assert.deepEqual(r.managedAi.setup.map((p: any) => p.amount), MANAGED_AI_SETUP.map((p) => p.amount))
  assert.deepEqual(r.managedAi.monthly.map((p: any) => p.amount), MANAGED_AI_PLANS.map((p) => p.amount))
  assert.equal(r.managedAi.monthly[0].label, `$${MANAGED_AI_PLANS[0].amount.toLocaleString('en-US')} a month`)
  for (const s of r.services) assert.equal(s.price, 'Scoped and priced after the free audit')
  assert.equal(r.bookingUrl, AUDIT_BOOKING_URL)
})

test('a plan without a real amount is dropped, never shown as $0', async () => {
  const { d } = deps({ setup: [{ ...MANAGED_AI_SETUP[0], amount: 0 }, { ...MANAGED_AI_SETUP[1], amount: NaN }] })
  const r = (await call(d, 'list_services')).structuredContent
  assert.deepEqual(r.managedAi.setup, [])
})

test('no unpublished price can reach the connector: the route never imports pricing.ts or offers.ts', () => {
  // pricing.ts holds the figures JD quotes on the call (banned from every page,
  // 2026-12-13); offers.ts carries them too. Every file the route pulls in is checked.
  const files = ['src/app/mcp/route.ts', 'src/lib/mcp.ts', 'src/lib/mcp-catalog.ts', 'src/lib/mcp-limits.ts']
  for (const f of files) {
    const imports = [...read(f).matchAll(/from\s+'([^']+)'/g)].map((m) => m[1])
    // The route certainly imports; reading none there means the scan is broken.
    if (f.endsWith('route.ts')) assert.ok(imports.length >= 5, `read only ${imports.length} imports from ${f}`)
    for (const i of imports) assert.ok(!/pricing|offers/.test(i), `${f} imports ${i}`)
  }
  // Paired positive: the same scan does see a planted import.
  const planted = `import { X } from '@/lib/pricing'`
  assert.ok([...planted.matchAll(/from\s+'([^']+)'/g)].some((m) => /pricing/.test(m[1])))
})

test('every service page the connector names is one llms.txt links to', () => {
  const llms = read('public/llms.txt')
  for (const s of MCP_SERVICES) assert.ok(llms.includes(`(https://jaklabs.io${s.path})`), `llms.txt does not link ${s.path}`)
})

/* ---- request_audit ------------------------------------------------ */

test('request_audit sends one inquiry with the AI-assistant source codes and returns no input back', async () => {
  const { d, sent } = deps()
  const r = await call(d, 'request_audit', { ...GOOD, business: 'TEST Plumbing', software: 'Jobber' })
  assert.equal(r.isError, false)
  within(r.structuredContent, mcp.OUTPUT_KEYS.request_audit.top, 'request_audit')
  assert.match(r.structuredContent.nextStep, /Nothing is booked/)
  assert.equal(sent.length, 1)
  assert.deepEqual(keysOf(sent[0]), ['email', 'heardFrom', 'message', 'name', 'phone', 'subject', 'utmSource'])
  assert.equal(sent[0].heardFrom, 'ai_assistant')
  assert.equal(sent[0].utmSource, 'mcp')
  assert.match(sent[0].message, /Business: TEST Plumbing/)
  assert.ok(!JSON.stringify(r).includes(GOOD.name), 'the caller\'s name came back out')
})

test('the source codes are ones the contact Lambda actually keeps', () => {
  const lambda = read('infrastructure/lambda/contact/index.mjs')
  assert.match(lambda, /HEARD_FROM_CODES = \[[^\]]*'ai_assistant'/)
  const UTM_RE = /^[a-z0-9][a-z0-9._-]{0,63}$/
  assert.ok(UTM_RE.test(mcp.auditSubmission(GOOD).utmSource))
  assert.ok(lambda.includes(String(UTM_RE)), 'the Lambda UTM pattern changed; re-check utmSource "mcp"')
})

test('request_audit refuses bad arguments by field name, never echoing a value, and sends nothing', async () => {
  const { d, sent } = deps()
  for (const bad of [
    {}, { ...GOOD, email: 'not-an-email' }, { ...GOOD, description: 'short' },
    { ...GOOD, name: 'x'.repeat(81) }, { ...GOOD, startsAt: '2027-01-05T15:00:00Z' }, { ...GOOD, phone: 5175550100 },
  ]) {
    const r = await call(d, 'request_audit', bad)
    assert.equal(r.isError, true, JSON.stringify(Object.keys(bad)))
    assert.ok(!r.content[0].text.includes('not-an-email'))
  }
  assert.equal(sent.length, 0)
})

test('it never books: there is no time field, and nothing posts to the booking endpoint', () => {
  const props = Object.keys(mcp.TOOLS[1].inputSchema.properties)
  assert.ok(!props.some((p) => /start|time|slot|date/i.test(p)), props.join())
  // Code only: the comments explain why the booking endpoint is NOT called.
  const code = (f: string) => read(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  for (const f of ['src/lib/mcp.ts', 'src/app/mcp/route.ts', 'src/lib/business.ts']) {
    assert.ok(!code(f).includes('public/booking'), `${f} names the booking endpoint`)
  }
  assert.ok(code(`src/lib/mcp.ts`).includes('request_audit'), 'comment stripping ate the code')
})

test('an identical retry is answered as received and sent once', async () => {
  const { d, sent } = deps()
  await call(d, 'request_audit', GOOD)
  const again = await call(d, 'request_audit', GOOD)
  assert.equal(again.isError, false)
  assert.equal(sent.length, 1)
})

test('a failed send is reported as not sent, and its retry really sends', async () => {
  let status = 500
  const { d, sent } = deps({ submit: async (p) => { sent.push(p); return { status } } })
  const first = await call(d, 'request_audit', GOOD)
  assert.equal(first.isError, true)
  assert.match(first.content[0].text, /Not sent/)
  status = 200
  const second = await call(d, 'request_audit', GOOD)
  assert.equal(second.isError, false)
  assert.equal(sent.length, 2)
  const never = deps({ submit: async () => ({ status: 0 }) })
  assert.equal((await call(never.d, 'request_audit', GOOD)).isError, true)
})

test('rate limited: refused, nothing sent, and the retry is not remembered as sent', async () => {
  let ok = false
  const { d, sent } = deps({ allowed: () => ok })
  assert.match((await call(d, 'request_audit', GOOD)).content[0].text, /too many/)
  ok = true
  assert.equal((await call(d, 'request_audit', GOOD)).isError, false)
  assert.equal(sent.length, 1)
})

test('logs carry codes only, never a field value', async () => {
  const lines: string[] = []
  const { d } = deps({ log: (e) => lines.push(JSON.stringify(e)) })
  await call(d, 'request_audit', GOOD)
  await call(d, 'request_audit', { ...GOOD, email: 'bad' })
  assert.equal(lines.length, 2)
  for (const l of lines) for (const v of Object.values(GOOD)) assert.ok(!l.includes(v), l)
})

/* ---- the limiter -------------------------------------------------- */

test('the per-platform limit holds, and the total caps every platform together', () => {
  _reset()
  const t = 1_000_000
  for (let i = 0; i < PLATFORM_LIMITS.windowMax; i++) assert.ok(allowRequest('1.1.1.1', t + i))
  assert.equal(allowRequest('1.1.1.1', t + 100), false)
  assert.ok(allowRequest('1.1.1.1', t + WINDOW_MS + 100), 'the window should have moved on')
  _reset()
  let n = 0
  for (let i = 0; i < TOTAL_LIMITS.windowMax + 5; i++) if (allowRequest(`10.0.0.${i}`, t)) n++
  assert.equal(n, TOTAL_LIMITS.windowMax)
  _reset()
  for (let i = 0; i < PLATFORM_LIMITS.dayMax; i++) allowRequest('2.2.2.2', t + i * (WINDOW_MS / PLATFORM_LIMITS.windowMax + 1))
  assert.equal(allowRequest('2.2.2.2', t + DAY_MS - 1000), false, 'the daily cap')
})

test('retry memory lasts ten minutes and forget clears it', () => {
  _reset()
  assert.equal(seenRecently('k', 0), false)
  assert.equal(seenRecently('k', 1000), true)
  assert.equal(seenRecently('k', WINDOW_MS + 1), false)
  forget('k')
  assert.equal(seenRecently('k', WINDOW_MS + 2), false)
})

test('the client IP is the first forwarded address, never CloudFront\'s, never invented', () => {
  assert.equal(clientIp(new Headers({ 'x-forwarded-for': '203.0.113.9, 130.176.1.1' })), '203.0.113.9')
  assert.equal(clientIp(new Headers({ 'x-real-ip': '198.51.100.2' })), '198.51.100.2')
  assert.equal(clientIp(new Headers()), null)
})
