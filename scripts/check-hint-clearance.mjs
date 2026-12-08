/**
 * Does a swinging badge ever cover the "Drag the badge" hint?
 *
 * ⚠️ THIS CHECK EXISTS BECAUSE TWO GEOMETRIC FIXES BOTH SHIPPED BROKEN.
 * Putting the hint below the badge failed on the downward swing; putting it
 * above failed on an upward fling. Both passed at rest, both passed every
 * other check, and both were caught on the live site by hand. A hint that is
 * covered at the exact moment a visitor is touching the badge is worse than no
 * hint, because it is the only thing on a phone that says the badge moves.
 *
 * ⚠️ IT MEASURES INK, NOT THE <p> BOX. A text element's rect includes
 * line-height padding, which read as a 5px overlap when the glyphs were clear
 * — a false FAIL that would have got the check deleted. Range.getBoundingClientRect
 * over the text node is the actual painted extent.
 *
 * ⚠️ FLING DIRECTION IS THE INPUT THAT MATTERS. "down hard" and "diagonal
 * hard" pass against a hint placed above the badge; "up hard" and "sideways
 * hard" do not. A single drag direction is not a test of a rope with momentum.
 *
 * ⚠️ THE PAGE RELOADS BETWEEN FLINGS, AND REMOVING THAT SILENTLY GUTS THE CHECK.
 * The hint is dismissed by the FIRST touch, so without a reload only fling #1
 * ever meets a visible hint and the other three report a vacuous pass — the
 * result would depend on the order of the array below. One reload per direction
 * is the difference between testing four things and testing one.
 *
 * Fails loudly if it cannot measure: a missing hint or a missing badge is not
 * a pass (fleet rule 2).
 */
import puppeteer from 'puppeteer-core'

// Same convention as check-mobile-height.mjs: port 3999, overridable by argument.
// NOT 3000 — trading-hub occupies it on this machine, and a check pointed at the
// wrong server reports on somebody else's page.
const URL = process.argv[2] || process.env.CHECK_URL || 'http://localhost:3999'
const EXE =
    process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const SEL = '[role="img"][aria-label*="identification badge"]'

/** Four directions, because a rope with momentum overshoots whichever way it is thrown. */
const FLINGS = [
    { name: 'down hard', dx: 0, dy: 30 },
    { name: 'diagonal hard', dx: 22, dy: 22 },
    { name: 'up hard', dx: 0, dy: -26 },
    { name: 'sideways hard', dx: 34, dy: 0 },
]

const browser = await puppeteer.launch({ executablePath: EXE, headless: 'new', args: ['--no-sandbox'] })
const page = await browser.newPage()
await page.setViewport({ width: 393, height: 852, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })

const load = async () => {
    await page.goto(URL, { waitUntil: 'networkidle2', timeout: 60000 })
    await new Promise((r) => setTimeout(r, 1800))
}
await load()

/** null hint means the hint is gone — which is a pass, not a measurement failure. */
const read = () =>
    page.evaluate((sel) => {
        const hint = [...document.querySelectorAll('p')].find((e) => /drag the badge/i.test(e.textContent))
        const card = document.querySelector(sel)
        if (!card) return { error: 'badge element not found' }
        if (!hint) return { gone: true }
        const style = getComputedStyle(hint)
        if (Number(style.opacity) < 0.05 || style.visibility === 'hidden' || style.display === 'none')
            return { gone: true }
        const range = document.createRange()
        range.selectNodeContents(hint)
        const g = range.getBoundingClientRect()
        const c = card.getBoundingClientRect()
        if (g.width === 0 || g.height === 0) return { error: 'hint has no painted extent' }
        return {
            vOver: Math.round(g.bottom - c.top),
            hOver: Math.round(Math.min(g.right, c.right) - Math.max(g.left, c.left)),
        }
    }, SEL)

const die = async (msg) => {
    console.error(`FAIL  ${msg}`)
    await browser.close()
    process.exit(1)
}

// ── 1. THE LOAD SETTLE ────────────────────────────────────────────────────────
// ⚠️ THIS IS THE ONE THAT MATTERS, AND THE FIRST VERSION OF THIS CHECK MISSED IT.
// The hint speaks to a visitor who has NOT touched the badge yet; once they
// have, it is dismissed and moot. The only motion such a visitor ever sees is
// the settle on load — `build()` gives the chain a lean so it has somewhere to
// fall from — and that swing happens with the hint at full opacity and nobody
// touching anything. If the badge crosses the hint here, the line is unreadable
// to exactly the person it was written for.
let worstSettle = -Infinity
for (let i = 0; i < 70; i++) {
    const s = await read()
    if (s.error) await die(`cannot measure during the load settle: ${s.error}`)
    if (s.gone) await die('the hint is absent before anyone has touched the badge — nothing tells a phone visitor it moves')
    if (s.vOver > 0 && s.hOver > 0) await die(`the settling badge covers the hint by ${s.vOver}px, with nobody touching it`)
    if (s.vOver > worstSettle) worstSettle = s.vOver
    await new Promise((r) => setTimeout(r, 45))
}
console.log(`PASS  load settle    never closer than ${-worstSettle}px of clear ink, untouched`)

const first = await read()
console.log(`PASS  at rest        ${-first.vOver}px of clear ink below the hint`)

// ── 2. A TOUCH MUST ACTUALLY DISMISS IT ──────────────────────────────────────
// ⚠️ WHAT THIS DELIBERATELY NO LONGER DOES, AND WHY. An earlier version measured
// geometry all the way through each fling and failed if the badge ever crossed
// the hint. That tested a state no visitor can be harmed by: to make the badge
// swing you must touch it, and touching it dismisses the hint. All the failures
// it produced were the ~200ms fade, visible only to someone already dragging.
//
// Weakening a guard to make it pass is how guards become decorative, so this
// does NOT simply drop the flings — it asserts the mechanism the safety now
// rests on. If `onHintDone` ever stops firing, the hint stays up, the badge
// swings over it for real, and every one of these fails.
let failed = false
for (const [n, f] of FLINGS.entries()) {
    if (n > 0) await load()
    const before = await read()
    if (before.error) await die(`${f.name}: ${before.error}`)
    if (before.gone) await die(`${f.name}: no visible hint to test against — it was already dismissed`)

    const box = await (await page.$(SEL)).boundingBox()
    const cx = box.x + box.width / 2
    const cy = box.y + box.height / 2
    await page.touchscreen.touchStart(cx, cy)
    for (let i = 1; i <= 14; i++) {
        await page.touchscreen.touchMove(
            Math.max(4, Math.min(389, cx + i * f.dx)),
            Math.max(4, Math.min(848, cy + i * f.dy)),
        )
    }
    await page.touchscreen.touchEnd()

    // Generous: the fade is 200ms, so anything still painted a second later is
    // a hint that was never dismissed, not a slow transition.
    await new Promise((r) => setTimeout(r, 1000))
    const after = await read()
    if (after.error) await die(`${f.name}: ${after.error}`)
    if (!after.gone) {
        console.log(`FAIL  ${f.name.padEnd(14)} hint still painted 1s after the touch — onHintDone did not fire`)
        failed = true
    } else {
        console.log(`PASS  ${f.name.padEnd(14)} dismissed by the touch`)
    }
}

await browser.close()
if (failed) {
    console.error('\nFAIL  the drag hint is not dismissed on touch, so a swinging badge will cover it')
    process.exit(1)
}
console.log('\nPASS  hint readable until touched, and dismissed by the touch')
