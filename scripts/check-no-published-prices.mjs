#!/usr/bin/env node
//  NO PRICE REACHES A VISITOR. Checked against the BUILD OUTPUT, not the source.
//
//  WHY THIS EXISTS
//
//  JD stopped publishing prices on 2026-12-13: "I would rather them consult
//  with me and meet and then we can talk about pricing." Taking them off was
//  twenty-odd call sites across twelve files — the service cards, the hero
//  stat, the why-me grid, the root meta description, the /services snippet and
//  its stats strip, /payments, both industries pages, two FAQ answers inside
//  lib/industries.ts, /ai-for-small-business and its city pages, a Quarry
//  add-on that borrowed the audit's number, and the /services social card.
//
//  That is the same shape as the incident `check-pricing.mjs` was written for
//  (five files estimated, eleven found) and it is why a policy stated in a
//  comment is not a policy. The next page that quotes money will not be added
//  by someone who read lib/pricing.ts.
//
//  WHY IT IS NOT check-pricing.mjs
//
//  That guard answers "is this price written anywhere but the source of truth",
//  which is about DUPLICATION. It passes perfectly on a page that imports the
//  price correctly and renders it to a prospect — which is now the failure we
//  care about. Two different questions; the second one needs the artifact a
//  visitor actually receives, after every template, helper and interpolation
//  has run.
//
//  ⚠️ IT READS THE PRICES FROM src/lib/pricing.ts, exactly as check-pricing
//  does, and carries no list of its own. A guard holding its own copy of the
//  numbers goes stale at the next reprice and then checks for figures nobody
//  publishes any more, which is worse than not checking: it is green forever.
//
//  ⚠️ IT ALSO SCANS THE CLIENT CHUNKS, and that is not pedantry. /services is a
//  client component that imports OFFERS, so the whole object — prices included
//  — is bundled and shipped whether or not anything renders it. The page looks
//  clean and the number is a view-source away. If this fails on a chunk, the
//  fix is to stop importing the price data into client code, not to loosen it.
//
//  ⚠️ IT FAILS WHEN IT CANNOT MEASURE. No build output is a failure, never a
//  skip. Run after `next build`.

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { pricesFromSource, publishedFromSource, spellings, SOURCE_OF_TRUTH, PUBLISHED_SOURCE } from './lib/prices.mjs'

const APP = '.next/server/app'
const CHUNKS = '.next/static/chunks'

if (!existsSync(APP)) {
    console.error(`  FAILED: ${APP} not found — run \`npm run build\` first.`)
    process.exit(1)
}


function walk(dir, exts, out = []) {
    if (!existsSync(dir)) return out
    for (const name of readdirSync(dir)) {
        const p = join(dir, name)
        if (statSync(p).isDirectory()) walk(p, exts, out)
        else if (exts.some((e) => name.endsWith(e))) out.push(p)
    }
    return out
}

const PUBLISHED = publishedFromSource()
// ⚠️ THE ONE CARVE-OUT, AND HOW NARROW IT IS (JD, 2026-12-25: "publish the
// prices, option 1"). The managed-AI figures may appear on /managed-ai and
// nowhere else. A published figure is ALSO searched for everywhere, because
// three of them ($2,500, $5,000 is not, $7,500) collide with unpublished
// quotes in pricing.ts, and "$2,500" on /services would be the unpublished
// AI Reliability Audit price whatever the author meant. A chunk is never
// allowed: the page is a server component, so a figure in client JS means
// price data reached the browser bundle.
const isManagedAi = (f) => /[/\\]managed-ai(\.(html|rsc|body)|[/\\]|$)/.test(f)
const PRICES = [...new Set([...pricesFromSource(), ...PUBLISHED])]
const allowed = (h) => h.label === 'page' && isManagedAi(h.file) && PUBLISHED.includes(h.price)

const hits = []
let scanned = 0

for (const [label, dir, exts] of [
    ['page', APP, ['.html', '.rsc', '.body']],
    ['chunk', CHUNKS, ['.js']],
]) {
    for (const file of walk(dir, exts).sort()) {
        const text = readFileSync(file, 'utf8')
        scanned++
        for (const price of PRICES) {
            if (spellings(price).some((s) => text.includes(s))) {
                hits.push({ label, file, price })
            }
        }
    }
}

console.log(`\n  ${PRICES.length} price(s) from ${SOURCE_OF_TRUTH} + ${PUBLISHED_SOURCE}, ${scanned} build artifact(s) scanned\n`)

// ⚠️ THE BLOG IS SPLIT OUT, AND IT IS A CARVE-OUT, NOT AN EXEMPTION.
//
// A post's body comes from DynamoDB (`jaklabs-blogs`) at build time, so a price
// inside one is CONTENT, not code: no edit in this repo can remove it, and a
// guard that fails the build on something the repo cannot fix is a guard that
// gets commented out within the week.
//
// ⚠️ THIS COUNT IS ROUTES, NOT POSTS, AND THE DIFFERENCE MISLED ME ONCE.
// It read 58 on 2026-12-13 and I reported "58 posts quote a price" to JD. The
// real number was 19. Every blog page's RSC payload carries the FULL CONTENT
// of the posts it links to, so one post's price lands in the HTML of dozens
// that never mentioned it — the guard was counting the leak, correctly, while
// nothing in its output said that was what it measured. Clearing the 19 took
// the 58 to 2.
//
// What remains is one post and the index that excerpts it:
// `a-fact-register-stopping-an-llm-inventing-your-statistics` carries "$2,500"
// inside a fenced code block, as a comment in a regex that matches numbers,
// beside "$155K" and "$1.5M" as examples of the shapes it catches. It is not an
// offer, and editing it would break the code sample the post exists to show.
//
// What is NOT exempted is growth. The count is a ratchet: a new post quoting a
// figure fails this check. Clearing one needs the CMS and JD's token — see
// jak-labs/content-engine/remove-published-prices.py, which did the 19. A
// direct write to that table is a route that has been refused, and rightly.
const isCms = (f) => /[/\\]blog([/\\.]|$)/.test(f)

const allowedHits = hits.filter(allowed)
const covered = hits.filter((h) => !allowed(h) && (h.label === 'chunk' || !isCms(h.file)))
const cms = hits.filter((h) => h.label !== 'chunk' && isCms(h.file))

const BLOG_BASELINE = 2   // measured 2026-12-13 after the CMS pass: the code-sample
                          // post and the /blog index that excerpts it. Was 58 before it.

const cmsRoutes = new Set(cms.map((h) => h.file.replace(/\.(html|rsc|body)$/, '')))
if (cmsRoutes.size) {
    const verdict = cmsRoutes.size > BLOG_BASELINE ? 'FAIL' : 'KNOWN'
    console.log(`  ${verdict}  ${cmsRoutes.size} blog post(s) quote a price in CMS content  (baseline ${BLOG_BASELINE})`)
    const sample = [...cmsRoutes].slice(0, 3).map((f) => '/' + f.split('/app/')[1])
    console.log(`        e.g. ${sample.join(', ')}`)
    console.log('        Content, not code — needs a CMS pass, not an edit here.\n')
}

if (covered.length) {
    const byFile = new Map()
    for (const h of covered) {
        if (!byFile.has(h.file)) byFile.set(h.file, { label: h.label, prices: [] })
        byFile.get(h.file).prices.push(h.price)
    }
    console.error(`  FAIL  ${byFile.size} build artifact(s) ship a published price:\n`)
    for (const [file, { label, prices }] of byFile) {
        console.error(`    ${label.padEnd(5)} ${file}`)
        console.error(`          ${[...new Set(prices)].join(', ')}`)
    }
    console.error('\n  Prices are not published (JD, 2026-12-13). The number comes after')
    console.error('  the free Operations Audit. See src/lib/pricing.ts for the policy;')
    console.error('  `subtitle()` renders the cadence and the terms and never a figure.')
    console.error('  A hit in a CHUNK means price data is being imported into client')
    console.error('  code — move the read to a server component rather than hiding it.\n')
}

if (cmsRoutes.size > BLOG_BASELINE) {
    console.error(`  FAIL  blog posts quoting a price grew from ${BLOG_BASELINE} to ${cmsRoutes.size}.`)
    console.error('  The existing ones are recorded debt; a NEW one is a new publication')
    console.error('  of a price JD stopped publishing. Take the figure out of the post,')
    console.error('  or move the baseline down — never up — once the debt is paid.\n')
}

// The carve-out must be seen to be USED: if /managed-ai stops carrying its
// prices (route renamed, figures moved into a client chunk), a pass here would
// say nothing about the page JD asked to publish. Fleet rule 5.
const shown = new Set(allowedHits.map((h) => h.price))
const notShown = PUBLISHED.filter((p) => !shown.has(p))
if (notShown.length) {
    console.error(`  FAIL  /managed-ai does not show ${notShown.join(', ')} from ${PUBLISHED_SOURCE}.`)
    console.error('  JD chose to publish these (2026-12-25). Either the page stopped rendering')
    console.error('  them or the route moved; the carve-out is keyed on /managed-ai.\n')
}

if (covered.length || cmsRoutes.size > BLOG_BASELINE || notShown.length) process.exit(1)

console.log('  PASS  no published price reaches a visitor from this repo\n')
