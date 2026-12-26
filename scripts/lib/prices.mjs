// The published-price list, read from src/lib/pricing.ts. ONE extractor, three
// callers: check-pricing.mjs, check-no-published-prices.mjs and
// check-mobile-height.mjs.
//
// ⚠️ THIS FILE EXISTS BECAUSE THE SAME BUG HAPPENED TWICE IN ONE AFTERNOON.
//
// Each of those three guards had its own copy of a seven-line regex that read
// the prices out of pricing.ts. The rule they were honouring is a good one —
// a guard must not carry its own copy of the LIST, or it goes stale at the next
// reprice and then checks for figures nobody publishes. But the copies were of
// the EXTRACTION, and when pricing.ts was split on 2026-12-13 (numbers moved
// into a PRICES map, the rest to lib/offers.ts) every copy went on matching the
// two BUILD_RANGE constants and silently stopped seeing the other five.
//
// check-pricing printed "✓ 2 price(s) live only in src/lib/pricing.ts".
// check-no-published-prices printed "PASS no published price reaches a
// visitor". Both were green over a ban list missing the figures anyone would
// actually publish by accident, and neither had been touched — the edit was in
// a different file. The third copy was found only because its output happened
// to print the count.
//
// A guard that derives its subject from somewhere else inherits that place's
// shape, so the shape-reading belongs in one place with one floor under it.

import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const SOURCE_OF_TRUTH = join('src', 'lib', 'pricing.ts')

// ⚠️ A FLOOR, NOT "MORE THAN ZERO". "Found some" is not evidence of having
// found them all, and the failure above was a partial match, not an empty one.
// Measured 2026-12-13: 7 (five offer prices, two build-range spellings).
// Lower it only on purpose, in a diff, with a reason.
export const PRICE_FLOOR = 7

/** Every published price string, with "From " stripped. Exits non-zero rather
 *  than returning a short list: a price guard with nothing to look for reports
 *  exactly what a clean site reports. */
export function pricesFromSource(root = '.') {
    const src = readFileSync(join(root, SOURCE_OF_TRUTH), 'utf8')
    const out = new Set()
    // `price: '...'` was the shape until the 2026-12-13 split; the PRICES map
    // is the shape after it. Both are read — the old one costs one line, and
    // dropping it is what caused the failure this file documents.
    for (const m of src.matchAll(/price:\s*'([^']+)'/g)) out.add(m[1].replace(/^From\s+/i, ''))
    for (const m of src.matchAll(/^\s*'[a-z-]+':\s*'([^']+)',/gm)) out.add(m[1].replace(/^From\s+/i, ''))
    for (const m of src.matchAll(/^export const BUILD_RANGE\w*\s*=\s*'([^']+)'/gm)) out.add(m[1])
    out.delete('')

    if (out.size < PRICE_FLOOR) {
        console.error(`\n  FAILED: found ${out.size} price(s) in ${SOURCE_OF_TRUTH}, expected at least ${PRICE_FLOOR}.`)
        console.error('  The source of truth changed shape and this check stopped seeing most of it.')
        console.error('  That is a silent pass, which is worse than a failure. Fix the extractor')
        console.error('  in scripts/lib/prices.mjs — every price guard reads it.\n')
        process.exit(1)
    }
    return [...out]
}

/** An en dash survives the build as itself or as an entity, and a check that
 *  knows only one spelling passes on the other. */
export const spellings = (price) =>
    [price, price.replace(/–/g, '&#x2013;'), price.replace(/–/g, '&ndash;')]

// ── THE PUBLISHED SIX (JD, 2026-12-25) ─────────────────────────────────────
// The managed-AI plans are the one exception to "no price reaches a visitor".
// They live in their own file so nothing that imports them can reach
// pricing.ts. Read with the same no-silent-pass rule as above: fewer than the
// floor means the file changed shape, and that is a failure, not a pass.
export const PUBLISHED_SOURCE = join('src', 'lib', 'published-prices.ts')
export const PUBLISHED_FLOOR = 6

/** Every published amount, as "$2,500". */
export function publishedFromSource(root = '.') {
    const src = readFileSync(join(root, PUBLISHED_SOURCE), 'utf8')
    const out = new Set()
    for (const m of src.matchAll(/\bamount:\s*(\d+)\b/g)) out.add(`$${Number(m[1]).toLocaleString('en-US')}`)
    if (out.size < PUBLISHED_FLOOR) {
        console.error(`\n  FAILED: found ${out.size} published amount(s) in ${PUBLISHED_SOURCE}, expected at least ${PUBLISHED_FLOOR}.`)
        console.error('  The file changed shape; fix publishedFromSource() in scripts/lib/prices.mjs.\n')
        process.exit(1)
    }
    return [...out]
}
