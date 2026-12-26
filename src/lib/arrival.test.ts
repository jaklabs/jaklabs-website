/**
 * Tests for lib/arrival.ts and its server-side mirror in the contact Lambda,
 * written from the contract jaklabs-crm set for row 11 of the AI-Bookable test.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import path from 'node:path'
import {
  HEARD_FROM_CODES, HOST_RE, UTM_RE, captureArrival, referrerHost, sourceFields, utmSource,
} from './arrival'

const LAMBDA = fs.readFileSync(path.join(__dirname, '../../infrastructure/lambda/contact/index.mjs'), 'utf8')

function store(init: Record<string, string> = {}) {
  const m = new Map(Object.entries(init))
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v) } }
}

test('the referrer is kept as a hostname only, never a URL with a conversation id in it', () => {
  assert.equal(referrerHost('https://chatgpt.com/c/abc-123?q=x', 'jaklabs.io'), 'chatgpt.com')
  assert.equal(referrerHost('https://Gemini.Google.com/app', 'jaklabs.io'), 'gemini.google.com')
  assert.equal(referrerHost('', 'jaklabs.io'), '')
  assert.equal(referrerHost('javascript:alert(1)', 'jaklabs.io'), '')
})

test('our own pages are never where somebody came from', () => {
  for (const r of ['https://jaklabs.io/services', 'https://www.jaklabs.io/', 'https://crm.jaklabs.io/book']) {
    assert.equal(referrerHost(r, 'jaklabs.io'), '', r)
  }
})

test('utm_source is read lower-case and only in a safe shape', () => {
  assert.equal(utmSource('?utm_source=ChatGPT.com&x=1'), 'chatgpt.com')
  assert.equal(utmSource('?a=1&utm_source=perplexity'), 'perplexity')
  assert.equal(utmSource('?utm_source=%3Cscript%3E'), '')
  assert.equal(utmSource(''), '')
})

test('first touch wins for the tab, and a private window still sends this page\'s values', () => {
  const s = store()
  assert.deepEqual(captureArrival({ referrer: 'https://claude.ai/chat/1', search: '?utm_source=claude', host: 'jaklabs.io' }, s),
    { referrerHost: 'claude.ai', utmSource: 'claude' })
  assert.deepEqual(captureArrival({ referrer: 'https://jaklabs.io/managed-ai', search: '', host: 'jaklabs.io' }, s),
    { referrerHost: 'claude.ai', utmSource: 'claude' })
  const blocked = { getItem(): string | null { throw new Error('blocked') }, setItem() { throw new Error('blocked') } }
  assert.deepEqual(captureArrival({ referrer: 'https://chatgpt.com/', search: '', host: 'jaklabs.io' }, blocked),
    { referrerHost: 'chatgpt.com', utmSource: '' })
})

test('the body is sparse: no key for an unknown value, never "" and never "direct"', () => {
  assert.deepEqual(sourceFields({ heardFrom: '', referrerHost: '', utmSource: '' }), {})
  assert.deepEqual(sourceFields({ heardFrom: 'direct', referrerHost: 'https://x.com/a', utmSource: 'BAD VALUE' }), {})
  assert.deepEqual(sourceFields({ heardFrom: 'ai_assistant', referrerHost: 'chatgpt.com', utmSource: 'chatgpt.com' }),
    { heardFrom: 'ai_assistant', referrerHost: 'chatgpt.com', utmSource: 'chatgpt.com' })
})

test('the nine heard-from codes are exactly jaklabs-crm\'s, including email', () => {
  assert.deepEqual([...HEARD_FROM_CODES],
    ['google_search', 'google_maps', 'ai_assistant', 'linkedin', 'facebook', 'referral', 'returning', 'email', 'other'])
})

test('the contact Lambda re-checks with the same list and patterns, and writes the fields sparse', () => {
  const codes = /const HEARD_FROM_CODES = (\[[^\]]+\]);/.exec(LAMBDA)?.[1]
  assert.ok(codes, 'the Lambda lost HEARD_FROM_CODES')
  assert.deepEqual(JSON.parse(codes!.replace(/'/g, '"')), [...HEARD_FROM_CODES])
  assert.equal(/const HOST_RE = (\/.*\/);/.exec(LAMBDA)?.[1], String(HOST_RE))
  assert.equal(/const UTM_RE = (\/.*\/);/.exec(LAMBDA)?.[1], String(UTM_RE))
  // Run the Lambda's own sourceFromBody, extracted, against the cases above.
  const fn = /export function sourceFromBody\(body\) \{[\s\S]*?\n\}/.exec(LAMBDA)?.[0]
  assert.ok(fn, 'the Lambda lost sourceFromBody')
  const pre = LAMBDA.slice(LAMBDA.indexOf('const HEARD_FROM_CODES'), LAMBDA.indexOf('export function sourceFromBody'))
  const sourceFromBody = new Function(`${pre}\n${fn!.replace('export ', '')}\nreturn sourceFromBody`)()
  assert.deepEqual(sourceFromBody({}), {})
  assert.deepEqual(sourceFromBody({ heardFrom: '', referrerHost: 'https://chatgpt.com/c/1', utmSource: '' }), {})
  assert.deepEqual(sourceFromBody({ heardFrom: 'email', referrerHost: 'chatgpt.com', utmSource: 'ChatGPT.com' }),
    { heardFrom: 'email', referrerHost: 'chatgpt.com', utmSource: 'chatgpt.com' })
  // A direct POST with a capitalised host is lower-cased, not dropped (found by jaklabs-crm
  // running this function against its classifier): dropping it undercounts the AI bucket.
  assert.deepEqual(sourceFromBody({ referrerHost: ' ChatGPT.com ' }), { referrerHost: 'chatgpt.com' })
  assert.match(LAMBDA, /\.\.\.source,/, 'the item no longer spreads the sparse source fields')
  const code = LAMBDA.split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join('\n')
  assert.ok(!/aiSource|AI_ASSISTANT|'chatgpt\.com'/.test(code), 'bucketing crept into the Lambda — jaklabs-crm buckets on read')
})
