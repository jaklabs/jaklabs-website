#!/usr/bin/env node
//  The mobile homepage has a height budget, and it is MEASURED, not estimated.
//
//  WHY THIS EXISTS
//
//  On 2026-10-15 the homepage was 9,204px at 393x852 — 10.8 phone screens — and
//  nobody knew. The estimate written down at the time, derived carefully from
//  padding classes and card heights in the source, was 5.7 screens. It was wrong
//  by nearly half, in the reassuring direction, and it was wrong because a page
//  height is an emergent property of wrapped text, stacked grids and collapsed
//  breakpoints. You cannot read it off the source. Every number this file prints
//  comes out of a real browser at a real viewport.
//
//  THE BUG CLASS IT GUARDS, which is the reusable part:
//
//  `sm:` is 640px and `md:` is 768px, so at 393px EVERY `sm:grid-cols-*` and
//  `md:grid-cols-*` on the page silently collapses to one column. Five separate
//  grids — the hero stats, the why-items, the why-stats, the footer and the
//  industries row — were each laid out for the desktop they were designed on and
//  each quietly stacked on the device most visitors use. Nothing errors. Nothing
//  looks broken in a desktop browser. The page just gets twice as tall.
//
//  WHY IT IS NOT IN amplify.yml
//
//  It needs a real Chrome, and the Amplify build container has none. Wiring it
//  into the build would fail every deploy. It is a local gate — `npm run
//  check:mobile` — in the same family as check:og and check:images.
//
//  ⚠️ IT FAILS WHEN IT CANNOT MEASURE. It never skips. A height checker that
//  exits 0 because Chrome was missing, or because the server was not up, reports
//  exactly what a healthy page reports, and the only thing it would then be
//  guarding is its own reputation.
//
//  Usage:  npm run build && npx next start -p 3999 &   then  npm run check:mobile
//          npm run check:mobile -- https://jaklabs.io

import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pricesFromSource, spellings } from './lib/prices.mjs'
import puppeteer from 'puppeteer-core'

// NOT `new URL('..', import.meta.url)` — the URL to measure is a module-level
// `const URL` below, which shadows the global and makes that line throw
// "Cannot access 'URL' before initialization" at import time.
const ROOT = join(import.meta.dirname, '..')

// iPhone 14 Pro logical viewport. Narrower than most, which is the point: the
// budget should hold for the small end, not the comfortable middle.
const VW = 393
const VH = 852

// NOT 3000 — trading-hub occupies it on the dev machine, and pointing this at
// it produced a full set of plausible numbers that passed three checks out of
// four. See the identity assertion below.
const URL = process.argv[2] || 'http://localhost:3999'

// Budgets sit just above what was last MEASURED, so a little drift is allowed
// and a real regression is not. Raising one is a decision somebody should have
// to make on purpose, in a diff, with a reason.
//
// ⚠️ RATCHET THEM DOWN AFTER A CUT. This sat at 8,200 while the page measured
// 6,399 for about ten minutes, which is 1,800px of slack — room for two whole
// stacked sections to creep back in without a single check going red. A budget
// far above the real figure reports success for exactly as long as it takes
// someone to undo the work.
const BUDGET = {
    // Raised 6800 -> 7200 on 2026-10-15, on purpose. The four "why me" lines
    // came back above the CTA as a 697px block, having cost 1,312px as a full
    // section. The check caught the increase and failed the build, which is
    // what it is for — this is a deliberate spend of 697px on the most
    // differentiated copy on the site, not drift.
    //
    // ⚠️ RAISED 7200 -> 7350 ON 9 Dec 2026, AND NOT BECAUSE THE PAGE GOT SLOPPY.
    // JD reverted the 7-8 Dec restyle: every page except this one's hero went
    // back to its 26 Nov design. That restyle had TRIMMED those sections, so
    // undoing it re-added 106px that was never drift in the first place. The
    // centred hero with the bigger badge is the other 29px.
    //
    // Decomposed, so the next person can tell a deliberate spend from a leak:
    //   7,139px  the 8 Dec restyle, all pages new
    //   +106px   reverting the sections below the hero to their 26 Nov versions
    //   +29px    centring the hero and enlarging the badge (JD, 9 Dec)
    //   =7,274px measured now, against 7,350
    //
    // 76px of headroom, which is about one line of body copy at mobile width.
    //
    // 13 Dec 2026: 7,245px. Taking the prices off the service cards and the
    // hero stat gave back 29px. Left at 7,350 rather than ratcheted — 29px is
    // inside the noise of a reworded line, and the budget was set 11 days ago
    // against a page that measures the same to within half a percent.
    //
    // ⚠️ RAISED 7350 -> 9300 ON 19 Dec 2026, JD's call: the industries section
    // became a PINNED scroll ("Watch the software run a plumber"), nine moments
    // that hold the page still while a phone plays each one. The pin is scroll
    // distance, not stacked content: on a phone the track is 9 x 24svh plus one
    // pinned screen, about 2,860px, where the card grid it replaced was 948px.
    // Measured 9,237px with it. If the pin ever goes, this goes back to 7,350.
    totalPx: 9300,        // measured 9,237 (7,327 before the pinned section)

    // ⚠️ RAISED 1.0 -> 1.15 ON 8 Dec 2026. JD's call, made with the trade stated.
    //
    // This read 1.0 with the reason "the hero must not exceed ONE viewport — the
    // first scroll has to land on the offers, not on more hero", and that is no
    // longer what the page does: the draggable ID badge is back on phones below
    // the stats, and the hero measures 949px. The first scroll now lands on the
    // badge.
    //
    // What was bought: the one interactive object on the site reaches the device
    // most visitors use. It was cut to desktop-only on 7 Dec after failing three
    // checks at once, and a touch visitor got a page with nothing on it they
    // could touch — which is the whole argument the hero is making.
    //
    // What it cost, stated honestly rather than buried:
    //   - the hero is 1.11 screens, so a phone visitor scrolls once before the
    //     offers instead of landing on them
    //   - `firstPricePx` margin fell from 343px to 201px. That is now the
    //     load-bearing guard on this page and it has less room than it had
    //   - the per-industry detail lines are hidden below sm: to pay for it
    //
    // 1.15, not 1.5. It allows the badge and nothing else; the next thing added
    // to the hero still fails this. Do not raise it again without a reason
    // written here, and if the badge is ever removed, put it back to 1.0.
    heroScreens: 1.15,

    // ⚠️ THIS WAS `firstPricePx` UNTIL 13 Dec 2026 AND IT MEASURED THE OPPOSITE
    // THING. It asserted that a dollar figure appeared within 2,000px, because
    // "how far a visitor scrolls before seeing what anything costs" was the
    // metric while the price ladder was on the homepage. JD took the prices off
    // this page that day: the first conversation is the free Operations Audit,
    // and the number comes after he has seen the job.
    //
    // ⚠️ IT WOULD HAVE GONE ON PASSING. The hero's third stat slot is now the
    // registered $285K invoiced figure, which matches `\$[\d,]+` exactly as a
    // price did — so the old check would have found it, printed "first price
    // reachable 966px" and reported success while guarding nothing. A guard
    // that keeps passing after the thing it guarded was deliberately removed is
    // not a surviving guard; it is a decorative one. Fleet rule 5.
    //
    // What replaces it is the same question asked about the thing the page now
    // leads with: how far does a visitor scroll before the free audit is on
    // screen. Plus the new invariant, checked directly — no published price
    // appears on this page at all.
    firstOfferPx: 2000,   // measured 1,184

    // ⚠️ ADDED 8 Dec 2026, BECAUSE heroScreens WAS RELAXED ABOVE AND IT WAS A
    // PROXY. What that check actually protected was "a visitor can act without
    // scrolling" — it just measured the whole hero to get at it, which is why
    // adding a badge BELOW the call to action broke it even though the call to
    // action had not moved. This measures the thing itself: the primary CTA must
    // be reachable on the first screen. It is stricter in spirit than the rule it
    // replaces and it does not care how tall the hero is.
    ctaPx: 852,
}

const CHROMES = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
].filter(Boolean)

// An explicitly-set CHROME_PATH is authoritative. Falling back to a different
// browser when the one you NAMED is missing means you measure something you did
// not choose and are never told — and it made this branch untestable, which is
// how the gap was noticed.
if (process.env.CHROME_PATH && !existsSync(process.env.CHROME_PATH)) {
    console.error(`  FAILED: CHROME_PATH is set to "${process.env.CHROME_PATH}" but nothing is there.`)
    process.exit(1)
}

const chrome = CHROMES.find((p) => existsSync(p))
if (!chrome) {
    console.error('  FAILED: no Chrome found. Set CHROME_PATH.')
    console.error('  Looked in:\n' + CHROMES.map((p) => `    ${p}`).join('\n'))
    process.exit(1)
}

let browser
try {
    browser = await puppeteer.launch({
        executablePath: chrome,
        headless: 'new',
        args: ['--no-sandbox', '--hide-scrollbars'],
    })
} catch (err) {
    console.error(`  FAILED: could not launch Chrome — ${err.message}`)
    process.exit(1)
}

let m
try {
    const page = await browser.newPage()
    await page.setViewport({ width: VW, height: VH, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
    await page.goto(URL, { waitUntil: 'networkidle2', timeout: 60000 })

    // Scroll the length of the page first. Sections animate in on view and some
    // only take their final height once they have, so measuring a page that was
    // never scrolled reads short — in the flattering direction, again.
    await page.evaluate(async () => {
        await new Promise((res) => {
            let y = 0
            const step = () => {
                y += 400
                window.scrollTo(0, y)
                if (y < document.body.scrollHeight) setTimeout(step, 40)
                else { window.scrollTo(0, 0); setTimeout(res, 600) }
            }
            step()
        })
    })

    // ⚠️ IS THIS EVEN THE RIGHT SITE? The first run of this script pointed at
    // localhost:3000, which on this machine is trading-hub, not jaklabs.io. It
    // measured that app's homepage, printed 6,601px and "+$28.70" as the first
    // price, and PASSED three of its four checks. A height budget verified
    // against the wrong application is worse than no budget, because it reports
    // success. Everything below is meaningless unless this holds.
    const title = await page.title()
    if (!/JAK ?Labs/i.test(title)) {
        console.error(`  FAILED: ${URL} is not the JAK Labs site.`)
        console.error(`  <title> was "${title}"`)
        console.error('  Start the right server: npm run build && npx next start -p 3999')
        await browser.close()
        process.exit(1)
    }

    m = await page.evaluate(() => {
        const doc = document.documentElement
        const hero = document.querySelector('section')
        // The first element offering the free audit, whatever section it is in.
        // Deliberately NOT "the second section" — that encodes today's page order
        // and would pass silently if the order regressed.
        const offerEl = [...document.querySelectorAll('p,span,h3,a,li')]
            .find((e) => /free Operations Audit/i.test(e.textContent) && e.children.length === 0)
        return {
            total: doc.scrollHeight,
            hero: hero ? Math.round(hero.getBoundingClientRect().height) : null,
            scrollW: doc.scrollWidth,
            clientW: doc.clientWidth,
            firstOffer: offerEl ? Math.round(offerEl.getBoundingClientRect().top + window.scrollY) : null,
            offerText: offerEl ? offerEl.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) : null,
            // innerText, not textContent: what a visitor can actually read.
            text: document.body.innerText.replace(/\s+/g, ' '),
            // The first link or button inside the hero that is a real call to
            // action. Matched on the destination, not on the words, so rewording
            // the button cannot silently switch this off.
            cta: (() => {
                const hero = document.querySelector('section')
                if (!hero) return null
                const el = [...hero.querySelectorAll('a[href]')]
                    .find((a) => /\/contact|\/website-audit/.test(a.getAttribute('href') || ''))
                if (!el) return null
                const r = el.getBoundingClientRect()
                return { bottom: Math.round(r.bottom + window.scrollY), text: el.textContent.trim().slice(0, 32) }
            })(),
            sections: [...document.querySelectorAll('section')].map((s) => ({
                h: Math.round(s.getBoundingClientRect().height),
                label: (s.querySelector('h1,h2')?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 38),
            })),
        }
    })
} catch (err) {
    console.error(`  FAILED: could not measure ${URL} — ${err.message}`)
    console.error('  Is the server running? `npm run build && npm start`')
    await browser.close()
    process.exit(1)
} finally {
    if (browser && browser.connected) await browser.close().catch(() => {})
}

console.log(`${URL} @ ${VW}x${VH}\n`)
for (const s of m.sections) {
    console.log(`  ${String(s.h).padStart(5)}px  ${(s.h / VH).toFixed(2)} scr  ${s.label}`)
}
console.log()

const fails = []
const line = (ok, label, got, limit) => {
    console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${label.padEnd(30)} ${got}  (budget ${limit})`)
    if (!ok) fails.push(label)
}

line(m.total <= BUDGET.totalPx, 'total height',
    `${m.total}px / ${(m.total / VH).toFixed(2)} screens`, `${BUDGET.totalPx}px`)

if (m.hero === null) {
    line(false, 'hero height', 'NO <section> FOUND', 'one viewport')
} else {
    line(m.hero <= VH * BUDGET.heroScreens + 1, 'hero within budget',
        `${m.hero}px / ${(m.hero / VH).toFixed(2)} screens`,
        `${Math.round(VH * BUDGET.heroScreens)}px / ${BUDGET.heroScreens} screens`)
}

if (m.cta === null) {
    // A hero with no route to contact or the free audit is itself the regression.
    line(false, 'CTA on the first screen', 'NO CTA FOUND IN HERO', `within ${BUDGET.ctaPx}px`)
} else {
    line(m.cta.bottom <= BUDGET.ctaPx, 'CTA on the first screen',
        `${m.cta.bottom}px — "${m.cta.text}"`, `${BUDGET.ctaPx}px`)
}

line(m.scrollW <= m.clientW, 'no horizontal overflow',
    m.scrollW > m.clientW ? `${m.scrollW}px vs ${m.clientW}px` : 'none', `${m.clientW}px`)

if (m.firstOffer === null) {
    // A homepage that does not offer the free audit is itself the regression
    // this guards — the audit is the only entry point to the work now.
    line(false, 'the free audit is on the page', 'NOT OFFERED ANYWHERE', `within ${BUDGET.firstOfferPx}px`)
} else {
    line(m.firstOffer <= BUDGET.firstOfferPx, 'free audit reachable',
        `${m.firstOffer}px / ${(m.firstOffer / VH).toFixed(2)} screens — "${m.offerText}"`,
        `${BUDGET.firstOfferPx}px`)
}

// ⚠️ READ FROM src/lib/pricing.ts, not from a list kept here. check-pricing.mjs
// reads the same file the same way; a guard carrying its own copy of the prices
// is a second place for them to live, and the next reprice updates one of them.
const published = pricesFromSource(ROOT)
const onPage = published.filter((price) => spellings(price).some((sp) => m.text.includes(sp)))
line(onPage.length === 0, 'no published price on the page',
    onPage.length ? onPage.join(', ') : `none of ${published.length} checked`, 'none')

console.log()
if (fails.length) {
    console.error(`  ${fails.length} check(s) failed: ${fails.join(', ')}`)
    console.error('  Most likely cause: a grid using sm:/md: columns, which collapse')
    console.error('  to ONE column below 640/768px. Check new sections at 393px wide.')
    process.exit(1)
}
console.log('  All mobile height checks passed.')
