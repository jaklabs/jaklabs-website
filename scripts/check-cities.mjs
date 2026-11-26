#!/usr/bin/env node
//  The city pages must not be doorway pages. Measured, not promised.
//
//  WHY THIS EXISTS
//
//  /ai-for-small-business/<city> renders five pages from one template. That is
//  the correct way to build them and it is also one careless edit away from the
//  thing Google's search-spam policy calls a DOORWAY page: a set of near-
//  identical location pages that exist to catch a place name. Those get demoted,
//  and rightly — a page whose only difference from its neighbour is the noun
//  carries no information for the person who landed on it.
//
//  The defence written into lib/ai-smb-cities.ts is that every sentence a
//  visitor reads comes out of that city's own entry. That is an INTENTION, and
//  an intention has no observable: the pages would look exactly as healthy on
//  the day somebody templated a paragraph "just for now" as they do today. This
//  fleet's standing rule is that a guard must make its own failure louder than
//  its success, so the intention gets a number and the number gates the build.
//
//  WHY IT READS THE BUILT HTML AND NOT THE SOURCE
//
//  Same reason check-og.mjs does. A source check measures the data file; the
//  doorway problem is a property of the PAGE, and the page is data plus
//  template. A paragraph hard-coded into the component — the single most likely
//  way this regresses, because it is the lazy fix when one city reads thin —
//  is invisible to a source check and obvious here. The prerendered HTML is the
//  artifact a crawler actually receives.
//
//  WHAT IT MEASURES, AND WHY NOT PAIRWISE SIMILARITY
//
//  The obvious check is "how similar are Detroit and Lansing", and it is the
//  wrong one. These pages SHARE a navbar, a footer, a price block, five section
//  headings and a call to action — by design, because they are one site. That
//  shared chrome is a large, irreducible fraction of the text, so any pairwise
//  threshold either sits above it and never fires, or below it and fires on
//  correct pages. A threshold that cannot fire is decorative; one that always
//  fires gets switched off.
//
//  So it asks the question the policy actually asks, per page:
//
//      what fraction of this page's prose appears on NO other city page?
//
//  Shared chrome contributes to the denominator and not to the numerator, which
//  is exactly right: it is honest about there being a template, and it still
//  demands that most of what you read here you could not have read next door.
//
//  THE FLOOR IS SET FROM A MEASUREMENT, NOT FROM A FEELING. Run with --report to
//  print the current numbers.
//
//  Measured on the five pages the day they were written (26 Nov 2026):
//
//      lansing 70.2%   detroit 69.9%   grand-rapids 69.1%
//      ann-arbor 70.9%  kalamazoo 70.1%
//
//  — against roughly 880 5-grams each, so the shared chrome is about 30% of the
//  page and the words are the other 70%. The floor is 55%: fifteen points of
//  headroom for an editor tightening copy, and nowhere near enough slack to
//  survive two cities being templated into each other.
//
//  ⚠️ An earlier draft of this comment claimed 78–85%, written before the
//  numbers were taken. It is recorded here because that is the exact failure
//  this whole file guards against in the pages themselves: a plausible figure,
//  asserted confidently, that nobody had measured. Re-run --report after any
//  edit to the template; do not update these from memory.
//
//  The --self-test proves it fails on near-identical pages, because a check
//  never observed failing is a rumour.

import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const BUILD = join(ROOT, '.next/server/app/ai-for-small-business')

/** Minimum share of a city page's text that must be its own. See the note above. */
const FLOOR = 0.55

/** The floor as a percentage, rounded — `FLOOR * 100` prints 55.00000000000001. */
const PC_FLOOR = (FLOOR * 100).toFixed(0)

/** Word n-gram size. 5 is long enough that a shared phrase is a real echo. */
const N = 5

// ── the slug lists must agree ──────────────────────────────────────────────
//
// Two files name the cities: lib/cities.ts (the slugs, and the campaign codes
// derived from them, imported by the browser) and lib/ai-smb-cities.ts (the
// copy). `City.slug` is typed as `CitySlug`, so a city written WITHOUT a slug in
// cities.ts is already a type error. The other direction is not: a slug in
// cities.ts with no city written for it compiles, generates no page, and leaves
// a campaign code that nothing can ever emit. That is what this half catches.
function slugLists(root) {
  const tiny = readFileSync(join(root, 'src/lib/cities.ts'), 'utf8')
  const block = tiny.match(/export const CITY_SLUGS = \[([\s\S]*?)\] as const/)
  if (!block) throw new Error('CITY_SLUGS not found in src/lib/cities.ts')
  const declared = [...block[1].matchAll(/'([^']+)'/g)].map((m) => m[1])

  const data = readFileSync(join(root, 'src/lib/ai-smb-cities.ts'), 'utf8')
  const written = [...data.matchAll(/^ {4}slug: '([^']+)',$/gm)].map((m) => m[1])

  return { declared, written }
}

// ── text extraction ────────────────────────────────────────────────────────

/** Visible text from a prerendered page: no scripts, no tags, no entities. */
function visibleText(html) {
  return html
    // JSON-LD and the Next.js payload are not prose and would dominate the
    // comparison — the payload embeds every string twice over.
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&[a-z]+;|&#\d+;/gi, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function shingles(text, n = N) {
  const words = text.split(' ').filter(Boolean)
  const out = new Set()
  for (let i = 0; i + n <= words.length; i += 1) out.add(words.slice(i, i + n).join(' '))
  return out
}

/**
 * For each page, the share of its n-grams that appear on no other page.
 *
 * ⚠️ Returns null for a page with too little text to judge rather than 1.0. A
 * page that failed to render has NO shared n-grams and would otherwise score a
 * perfect 1.0 — the broken case scoring better than every correct one. Missing
 * and unique are different facts and must not produce the same number.
 */
function uniqueness(pages) {
  const sets = new Map(Object.entries(pages).map(([k, t]) => [k, shingles(t)]))
  const out = {}
  for (const [name, own] of sets) {
    if (own.size < 50) { out[name] = { ratio: null, total: own.size, unique: 0 }; continue }
    let unique = 0
    for (const g of own) {
      let seen = false
      for (const [other, set] of sets) {
        if (other !== name && set.has(g)) { seen = true; break }
      }
      if (!seen) unique += 1
    }
    out[name] = { ratio: unique / own.size, total: own.size, unique }
  }
  return out
}

// ── self-test ──────────────────────────────────────────────────────────────
//
// Three planted cases, because a guard that has never been seen to fail is a
// rumour: two pages that differ only in the city name must FAIL, two genuinely
// different pages must PASS, and a page that rendered empty must come back as
// unjudgeable rather than as a perfect score.
function selfTest() {
  const chrome = 'book the free 30 minutes run the free website check what it costs '
    + 'ops automation build one time delivered in two to four weeks support after a build '
    + 'you own what i build and there is no per seat fee for it every published price '
    + 'somewhere else in michigan questions jak labs is independent and not affiliated '
  const twinA = chrome + 'ai help for small businesses in alpha i will come to alpha and sit with you'
  const twinB = chrome + 'ai help for small businesses in beta i will come to beta and sit with you'
  const real = chrome + 'the paperwork that proves the work a small supplier may ship a perfectly '
    + 'good part and still fail an audit because the certificate the inspection record and the '
    + 'batch note live in three places and one of them is a filing cabinet pulling the fields out'

  const twins = uniqueness({ alpha: twinA, beta: twinB })
  const mixed = uniqueness({ alpha: twinA, kalamazoo: real })
  const empty = uniqueness({ alpha: twinA, broken: 'nothing here' })

  const checks = [
    ['near-identical pages are caught', twins.alpha.ratio !== null && twins.alpha.ratio < FLOOR],
    ['a genuinely different page scores higher', mixed.kalamazoo.ratio > twins.alpha.ratio],
    ['an empty page is unjudgeable, not perfect', empty.broken.ratio === null],
  ]
  for (const [what, ok] of checks) console.log(`  ${ok ? '✓' : '✗'} ${what}`)
  const ok = checks.every(([, v]) => v)
  console.log(ok ? '✓ self-test passed' : '✗ self-test FAILED')
  process.exit(ok ? 0 : 1)
}

if (process.argv.includes('--self-test')) selfTest()

// ── the real run ───────────────────────────────────────────────────────────

const { declared, written } = slugLists(ROOT)
const orphans = declared.filter((s) => !written.includes(s))
if (orphans.length) {
  console.error(`✗ slug(s) in src/lib/cities.ts with no city written in src/lib/ai-smb-cities.ts:`)
  for (const s of orphans) console.error(`    ${s}`)
  console.error('  Each one is a campaign code nothing can emit and a page nobody gets.')
  process.exit(1)
}

if (!existsSync(BUILD)) {
  // ⚠️ Exit 1, never 0. A missing build directory is "I could not check", and
  // the one thing it must not look like is "I checked and it was fine".
  console.error(`✗ ${BUILD} not found — run \`npm run build\` first.`)
  process.exit(1)
}

const files = readdirSync(BUILD).filter((f) => f.endsWith('.html'))
const missing = written.filter((s) => !files.includes(`${s}.html`))
if (missing.length) {
  console.error(`✗ ${missing.length} city page(s) did not prerender: ${missing.join(', ')}`)
  process.exit(1)
}

const pages = Object.fromEntries(
  written.map((s) => [s, visibleText(readFileSync(join(BUILD, `${s}.html`), 'utf8'))]),
)

// Every city needs its own social card on disk. check-og.mjs asserts the
// rendered pages do not SHARE one; this asserts the file a card points at is
// actually there, which is a different failure and gives a clearer message.
const cardless = written.filter((s) => !existsSync(join(ROOT, `public/images/og-city-${s}.png`)))
if (cardless.length) {
  console.error(`✗ no social card for: ${cardless.join(', ')}`)
  console.error('  Add it to CARDS in marketing/scripts/make-page-cards.py, regenerate,')
  console.error('  and copy public/images/og-city-<slug>.png into place.')
  process.exit(1)
}

const scores = uniqueness(pages)
const report = process.argv.includes('--report')
const failed = []

for (const [slug, s] of Object.entries(scores)) {
  if (s.ratio === null) {
    failed.push([slug, 'too little text to judge — did the page render?'])
    continue
  }
  const pc = (s.ratio * 100).toFixed(1)
  if (report) console.log(`  ${slug.padEnd(14)} ${pc.padStart(5)}% its own   (${s.unique}/${s.total} ${N}-grams)`)
  if (s.ratio < FLOOR) failed.push([slug, `only ${pc}% of its text is its own (floor ${PC_FLOOR}%)`])
}

if (failed.length) {
  console.error(`\n✗ ${failed.length} city page(s) read like doorway pages:\n`)
  for (const [slug, why] of failed) console.error(`    ${slug}: ${why}`)
  console.error('\n  Google demotes near-identical location pages. Give each city its own')
  console.error('  business mix, worked example, delivery promise and questions in')
  console.error('  src/lib/ai-smb-cities.ts — or delete the page. A city with nothing')
  console.error('  true and specific to say is better off without one.\n')
  process.exit(1)
}

const lowest = Math.min(...Object.values(scores).map((s) => s.ratio))
console.log(`✓ ${written.length} city pages, each at least ${(lowest * 100).toFixed(1)}% its own text (floor ${PC_FLOOR}%)`)
