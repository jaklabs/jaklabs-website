/**
 * Tests for the contact constants — written from the measurement, not for coverage.
 *
 *   npm test
 *
 * THE MEASUREMENT (2026-10-31). Swapping the published contact address from a
 * personal Gmail to contact@jaklabs.io was logged in an earlier session as "a
 * three-line change", on the strength of three call sites somebody had written
 * down. It was ELEVEN, across NINE files: the root layout's JSON-LD, the contact
 * page (display text and href, separately), the footer (both again), the CTA
 * section (both again), and five MAILTO constants in telehealth, ballast,
 * ops-platform, quarry and EngagementScoper. Nothing connected them, so the only
 * way to get the count right was to already suspect it was wrong.
 *
 * ⚠️ WHAT check-contact.mjs ALREADY COVERS, and what it cannot. It fails the
 * build on a hard-coded copy of the address or the phone anywhere in src/, which
 * is the twelfth-call-site problem and is the important half. It has its own
 * --self-test. This file deliberately does NOT repeat any of that.
 *
 * What it cannot see is whether the constants in this module are consistent with
 * EACH OTHER. They are four representations of two facts, written out
 * separately: a display phone, a tel: href, an E.164 string, and a mailto. A
 * guard that bans copies elsewhere is perfectly happy with a tel: href that
 * dials a different number from the one printed beside it — and that failure
 * mode is a customer calling a stranger, from a link, with the right number
 * visible on screen the whole time.
 */
import assert from 'node:assert/strict'
import test from 'node:test'

import { readFileSync } from 'node:fs'
import path from 'node:path'
import {
  NAME, LEGAL_NAME, EMAIL, MAILTO, PHONE_DISPLAY, PHONE_HREF, PHONE_E164, AUDIT_BOOKING_URL,
} from './business'

const digitsOf = (s: string) => s.replace(/\D/g, '')

test('the mailto is built from the address, not written out beside it', () => {
  assert.equal(MAILTO, `mailto:${EMAIL}`,
    'MAILTO and EMAIL have drifted — which is the eleven-call-sites bug, in one file')
})

test('all three phone forms are the same telephone number', () => {
  /**
   * The failure being prevented is not untidiness. A `tel:` href one digit
   * different from the printed number sends a customer to a stranger, from a
   * link, with the correct number on screen beside it — so nobody reports it as
   * a wrong number, they report it as "the form is broken".
   */
  const display = digitsOf(PHONE_DISPLAY)   // (517) 505-7135 -> 5175057135
  const href = digitsOf(PHONE_HREF)         // tel:+15175057135 -> 15175057135
  const e164 = digitsOf(PHONE_E164)         // +1-517-505-7135 -> 15175057135
  assert.equal(display.length, 10, `PHONE_DISPLAY has ${display.length} digits, expected 10`)
  assert.equal(href, `1${display}`, 'PHONE_HREF dials a different number from PHONE_DISPLAY')
  assert.equal(e164, `1${display}`, 'PHONE_E164 names a different number from PHONE_DISPLAY')
})

test('the tel: href carries no punctuation a dialer can choke on', () => {
  // "Phone for a `tel:` href — no punctuation, so dialers do not choke."
  assert.match(PHONE_HREF, /^tel:\+1\d{10}$/,
    `PHONE_HREF = "${PHONE_HREF}" — a tel: href must be + followed by digits only`)
})

test('the E.164 string is the hyphenated form schema.org expects', () => {
  // JSON-LD `telephone`. The plain-digit form and the hyphenated form are both
  // called E.164 in different places, and schema consumers want this one.
  assert.match(PHONE_E164, /^\+1-\d{3}-\d{3}-\d{4}$/,
    `PHONE_E164 = "${PHONE_E164}" — JSON-LD telephone expects +1-NNN-NNN-NNNN`)
})

test('the published address is one that can actually receive mail', () => {
  /**
   * ⚠️ NOT jdakemp@jaklabs.io. business.ts records why, and it is the kind of
   * thing a later tidy-up reverses: that address IS a verified SES identity, so
   * it can SEND, but it is not an alias on either WorkMail user, and the
   * WorkMail receipt rule claims the whole jaklabs.io domain. Mail to it reaches
   * WorkMail, finds no mailbox and bounces. Verified-for-sending and
   * able-to-receive are different facts, and the SES identity list shows only
   * the first — so "it is in SES, it is fine" is the exact wrong inference.
   *
   * ⚠️ THE ADDRESS IS DELIBERATELY NOT SPELLED OUT IN THIS FILE, and finding
   * that out is its own small lesson: the first version of this test asserted
   * equality against the literal, and `scripts/check-contact.mjs` flagged the
   * test as a twelfth hard-coded call site. It was right to. So the assertions
   * below are about the PROPERTIES that the incident was about — which domain,
   * and which local part is the one that bounces — and they say more than an
   * equality check would anyway.
   */
  assert.match(EMAIL, /@jaklabs\.io$/,
    `EMAIL = "${EMAIL}" — JAK Labs client mail goes out from the jaklabs.io domain and ` +
    'nowhere else (a quote sent from a personal Gmail is a thread the CRM cannot see).')
  assert.doesNotMatch(EMAIL, /^jdakemp@/,
    'EMAIL is now the send-only identity. It can send and it CANNOT receive: it is not ' +
    'an alias on either WorkMail user, and the WorkMail receipt rule claims the whole ' +
    'domain, so mail to it bounces. Publishing it means every reply is lost.')
  assert.ok(EMAIL.startsWith('contact@'),
    `EMAIL = "${EMAIL}" — if the published address moved, confirm the new one RECEIVES ` +
    'mail (send to it and watch it arrive, as was done on 2026-10-31) rather than that a ' +
    'deploy succeeded, then update this test.')
})

test('the trading name and the registered entity stay separate', () => {
  // JSON-LD uses `legalName` for one and `name` for the other; a contract uses
  // the registered entity. Collapsing them is a one-line "cleanup" that puts a
  // trading name on a contract.
  assert.notEqual(NAME, LEGAL_NAME, 'NAME and LEGAL_NAME have been collapsed into one value')
  assert.match(LEGAL_NAME, /LLC$/, `LEGAL_NAME = "${LEGAL_NAME}" — the registered entity, not the brand`)
})

test('llms.txt gives assistants the audit booking link from AUDIT_BOOKING_URL', () => {
  /**
   * public/llms.txt is a static file, so it cannot import the constant. This is
   * what makes the constant swappable: change it to a real booking page and
   * this fails until llms.txt says the same thing.
   */
  const llms = readFileSync(path.join(__dirname, '../../public/llms.txt'), 'utf8')
  const line = llms.split('\n').find((l) => /Book the free 30-minute Operations Audit/.test(l))
  assert.ok(line, 'llms.txt has no "Book the free 30-minute Operations Audit" line')
  assert.ok(line.includes(`(${AUDIT_BOOKING_URL})`),
    `llms.txt books the audit at a different URL from AUDIT_BOOKING_URL (${AUDIT_BOOKING_URL})`)
})
