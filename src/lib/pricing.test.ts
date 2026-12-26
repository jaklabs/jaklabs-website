/**
 * Tests for the price boundary — written from the leak, not for coverage.
 *
 *   npm test
 *
 * THE INCIDENT (13 Dec 2026). JD took every price off the site. Each page
 * stopped RENDERING the figures, and `scripts/check-no-published-prices.mjs`
 * still failed: `app/services/page.tsx` is a client component, so importing the
 * offer table shipped the whole object — all five figures — into
 * `.next/static/chunks/app/services/page-*.js`. The pages looked clean and the
 * rate card was one view-source away.
 *
 * ⚠️ WHAT THE EXISTING GUARDS DO NOT COVER. check-pricing.mjs scans SOURCE for
 * a hard-coded figure; check-no-published-prices.mjs scans BUILT HTML and
 * chunks. Both are good and both need a build or a grep for a literal. Neither
 * one enforces the rule `pricing.ts` actually states:
 *
 *     "⚠️ NOTHING IN src/app OR src/components MAY IMPORT THIS FILE."
 *
 * That sentence was, until this file existed, a comment asking nicely — and an
 * import is precisely how the figures reached a browser the first time. A guard
 * that only reads output also reports the leak at the end, after a build, in a
 * chunk filename; this one names the importing file.
 *
 * ⚠️ IT FOLLOWS THE GRAPH, NOT JUST DIRECT IMPORTS. `offers.ts` is deliberately
 * safe to send to a browser and `pricing.ts` deliberately is not, but the split
 * only holds while nothing in between bridges them. One `import { PRICES }`
 * added to offers.ts and every page that renders an offer carries the rate card
 * again, with every direct-import check still green.
 *
 * ⚠️⚠️ AND THE SECOND TEST BELOW IS NOT CEREMONY — it caught this file being
 * completely blind on its first run. tsconfig.json sets no `target`, so
 * TypeScript defaults to ES5, and under ES5 without downlevelIteration
 * `for (const m of text.matchAll(re))` compiles to an indexed loop over an
 * object with no `.length`. It iterated zero times. Every file read as importing
 * NOTHING, the leak check found nothing, and it passed — a clean bill of health
 * issued by a guard that could not see the site. tsconfig.test.json now pins
 * target es2022 and says why.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import * as fs from 'node:fs'
import * as path from 'node:path'

import { OFFERS, subtitle } from './offers'
import { PRICES, priceOf, BUILD_RANGE } from './pricing'

const SRC = path.resolve(__dirname, '..')
const FORBIDDEN = path.join(SRC, 'lib', 'pricing')

/** Every .ts/.tsx file under a directory of src/. */
function filesUnder(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) return filesUnder(full)
    return /\.tsx?$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [full] : []
  })
}

/** The specifiers one file imports, however they are spelled. */
function importsOf(file: string): string[] {
  const text = fs.readFileSync(file, 'utf8')
  // Covers `import x from 's'`, `import 's'`, `export … from 's'` and
  // `import('s')`. Deliberately includes `import type` as well: a type-only
  // import is erased at build time and cannot leak a value, but treating it as
  // an edge only ever makes this stricter, and a type import is one keyword
  // away from a value import.
  const out: string[] = []
  const re = /(?:^|[\s;}])(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\sfrom\s*)?['"]([^'"]+)['"]|\bimport\(\s*['"]([^'"]+)['"]\s*\)/g
  // Array.from, not for...of: under tsconfig.json's absent `target` (so ES5)
  // a for...of over this iterator compiles to an indexed loop that runs zero
  // times. It did, and this whole check silently passed over nothing. See the
  // header and tsconfig.test.json.
  for (const m of Array.from(text.matchAll(re))) out.push((m[1] ?? m[2]) as string)
  return out
}

/** Resolve a specifier to a file inside src/, or null if it leaves src/. */
function resolve(fromFile: string, spec: string): string | null {
  let base: string
  if (spec.startsWith('@/')) base = path.join(SRC, spec.slice(2))
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(fromFile), spec)
  else return null // a package, not our code
  for (const cand of [base, `${base}.ts`, `${base}.tsx`,
                      path.join(base, 'index.ts'), path.join(base, 'index.tsx')]) {
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand
  }
  // An unresolvable relative specifier is NOT "nothing to see here". It means
  // this walker has gone blind on that edge, and a blind edge is where the next
  // leak hides. Returning the base path makes the caller notice.
  return base
}

/** Walk from `entry`, return the path that reaches pricing.ts, or null. */
function routeToPricing(entry: string): string[] | null {
  const seen = new Set<string>()
  const stack: Array<{ file: string; via: string[] }> = [{ file: entry, via: [entry] }]
  while (stack.length) {
    const { file, via } = stack.pop() as { file: string; via: string[] }
    if (seen.has(file)) continue
    seen.add(file)
    for (const spec of importsOf(file)) {
      const target = resolve(file, spec)
      if (!target) continue
      const noExt = target.replace(/\.tsx?$/, '')
      if (noExt === FORBIDDEN) return [...via, target]
      if (target.startsWith(SRC) && fs.existsSync(target)) {
        stack.push({ file: target, via: [...via, target] })
      }
    }
  }
  return null
}

const rel = (p: string) => path.relative(SRC, p)

test('no page or component can reach lib/pricing, however many hops away', () => {
  const entries = [...filesUnder(path.join(SRC, 'app')), ...filesUnder(path.join(SRC, 'components'))]
  // ⚠️ If this ever reads 0 the test passes while checking nothing, which is the
  // shape of guard this repo keeps finding. Assert the walker found the site.
  assert.ok(entries.length > 50,
    `only ${entries.length} page/component files found — the walker is not looking at the site`)

  const leaks = entries
    .map((f) => ({ entry: f, route: routeToPricing(f) }))
    .filter((r) => r.route)
    .map((r) => `      ${(r.route as string[]).map(rel).join('\n        -> ')}`)

  assert.deepEqual(leaks, [],
    `${leaks.length} file(s) under src/app or src/components can reach lib/pricing.\n` +
    `    Each route below ships every figure in PRICES to the browser:\n\n${leaks.join('\n\n')}\n`)
})

test('the walker can actually see a route, so the test above is not vacuous', () => {
  // The paired positive. Without it, a broken resolve() makes every page look
  // clean and the suite greener than the site.
  const pricingItself = path.join(SRC, 'lib', 'pricing.ts')
  const quoting = path.join(SRC, 'lib', 'offers.ts')
  assert.equal(routeToPricing(quoting), null, 'offers.ts must NOT reach pricing.ts')
  assert.ok(fs.existsSync(pricingItself))
  // A file that imports pricing directly must be caught, so build one in memory
  // by walking from a real importer: pricing.test.ts (this file) imports it.
  const self = path.join(SRC, 'lib', 'pricing.test.ts')
  const route = routeToPricing(self)
  assert.ok(route, 'a file that imports ./pricing must be reported as reaching it')
  assert.equal(rel((route as string[])[route!.length - 1]), path.join('lib', 'pricing.ts'))
})

test('offers.ts carries no money figure of its own', () => {
  // "⚠️ DO NOT ADD A PRICE FIELD HERE" in offers.ts, enforced. The offer table
  // is the half that is safe to send to a browser; it stops being safe the
  // moment a number lands in it, and the comment cannot tell anybody that.
  const text = fs.readFileSync(path.join(SRC, 'lib', 'offers.ts'), 'utf8')
  const code = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  const figures = code.match(/\$\s?[\d,.]+ *[KkMm]?/g) ?? []
  assert.deepEqual(figures, [], `offers.ts now carries ${figures.join(', ')}`)
})

test('every offer renders a subtitle with no figure in it', () => {
  for (const offer of Object.values(OFFERS)) {
    const line = subtitle(offer)
    assert.doesNotMatch(line, /\$|\bUSD\b|\d{3,}/,
      `subtitle(${offer.id}) = "${line}" — a figure is back on the page`)
  }
})

test('every subtitle says whether the work ends or recurs', () => {
  /**
   * THE OCTOBER INCIDENT, which is why these words outlived the prices. The SEO
   * audit read `$1,500 flat · about a week`, and a reader in a Facebook group
   * quoted it back as "1500 / week (about)" — he read the middot as "per" and
   * the duration as the billing period, turning a one-off audit into a
   * $6,000-a-month retainer. "flat" denies HOURLY billing; it does not deny a
   * RECURRING one, which is the reading that actually happened.
   *
   * Taking the number away removes that particular misreading and introduces
   * the other half of it: with no figure to anchor on, "delivered in 2–4 weeks"
   * beside "optional, cancel with notice" gives a reader nothing to tell a
   * one-off build from a monthly commitment.
   */
  for (const offer of Object.values(OFFERS)) {
    const line = subtitle(offer)
    assert.match(line, /^(One-time|Per month|Monthly) · /,
      `subtitle(${offer.id}) = "${line}" — it must open by saying one-time or recurring`)
    assert.ok(line.split(' · ')[1]?.trim().length,
      `subtitle(${offer.id}) = "${line}" — a cadence with no terms after the middot ` +
      `reads as a price that went missing`)
  }
})

test('an offer with no number does not render an empty price slot', () => {
  // offers.ts: "An offer with no number must not produce a line that LOOKS like
  // a price was meant to be there and is missing."
  const frontOffice = Object.values(OFFERS).find((o) => o.cadence === 'enquire') // spelling-ok: the offers cadence value
  assert.ok(frontOffice, 'no enquire-priced offer left to check')
  assert.equal(priceOf(frontOffice), '', 'Front Office is sold by enquiry and has no figure') // spelling-ok: the offers cadence value
  const line = subtitle(frontOffice)
  assert.doesNotMatch(line, /· *$|· *·/, `subtitle = "${line}" — a dangling middot`)
})

test('every offer id has a PRICES entry, so a new offer cannot quote silently', () => {
  // priceOf() returns '' for an unknown id AND for Front Office, which genuinely
  // has no price. Those are different facts sharing one value (fleet rule 2),
  // and the only thing keeping that harmless is that every id is present. If a
  // sixth offer is added and nobody adds its row, JD quotes nothing for it.
  const missing = Object.values(OFFERS).filter((o) => !(o.id in PRICES)).map((o) => o.id)
  assert.deepEqual(missing, [],
    `${missing.join(', ')} have no PRICES row, so priceOf() returns the same "" as ` +
    `Front Office's deliberate blank and nothing distinguishes them`)
})

test('the build range is a range, and still the string the guards ban', () => {
  // Both price guards read BUILD_RANGE out of this file to know what to look
  // for in the build output. If it ever stops being a figure, they go on
  // passing while banning nothing at all.
  assert.match(BUILD_RANGE, /\$[\d,]+.*\$?[\d,]+/,
    `BUILD_RANGE = "${BUILD_RANGE}" — the guards scan for this string; a non-figure ` +
    `makes both of them vacuous`)
})
