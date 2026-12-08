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

const first = await read()
if (first.error) {
    console.error(`FAIL  cannot measure: ${first.error}`)
    await browser.close()
    process.exit(1)
}
if (first.gone) {
    console.error('FAIL  the hint is absent before anyone has touched the badge — nothing tells a phone visitor it moves')
    await browser.close()
    process.exit(1)
}
console.log(`hint visible at rest, ${-first.vOver}px of clear ink below it`)

let failed = false
for (const [n, f] of FLINGS.entries()) {
    if (n > 0) await load() // a fresh hint per direction — see the header
    const atRest = await read()
    if (atRest.gone || atRest.error) {
        console.error(`FAIL  ${f.name}: no visible hint to test against (${atRest.error || 'already dismissed'})`)
        await browser.close()
        process.exit(1)
    }
    const box = await (await page.$(SEL)).boundingBox()
    const cx = box.x + box.width / 2
    const cy = box.y + box.height / 2

    let hit = false
    let closest = null
    let sawFading = false
    const sample = async () => {
        const s = await read()
        if (s.error) {
            console.error(`FAIL  cannot measure mid-swing: ${s.error}`)
            await browser.close()
            process.exit(1)
        }
        if (s.gone) return
        sawFading = true
        if (closest === null || s.vOver > closest) closest = s.vOver
        if (s.vOver > 0 && s.hOver > 0) hit = true
    }

    // ⚠️ SAMPLE *DURING* THE DRAG, NOT ONLY AFTER IT. The fade and the badge's
    // first motion overlap for ~200ms, and this harness's own 14-step drag takes
    // longer than that — so sampling after touchEnd outran the window entirely and
    // reported "dismissed on touch" for every direction. A check that cannot
    // observe the thing it is guarding is decorative (fleet rule 5).
    await page.touchscreen.touchStart(cx, cy)
    await sample()
    for (let i = 1; i <= 14; i++) {
        await page.touchscreen.touchMove(
            Math.max(4, Math.min(389, cx + i * f.dx)),
            Math.max(4, Math.min(848, cy + i * f.dy)),
        )
        await sample()
    }
    await page.touchscreen.touchEnd()
    // ⚠️ THE FIRST SAMPLES CARRY NO DELAY ON PURPOSE. The hint fades rather than
    // vanishing, so for ~200ms a half-painted hint and an accelerating badge exist
    // at once — that window IS the remaining risk, and an early run passed only
    // because 55ms sleeps happened to step over it. Burst first, then settle.
    for (let i = 0; i < 45; i++) {
        await new Promise((r) => setTimeout(r, 55))
        await sample()
    }
    // "dismissed" is only a legitimate pass if the hint was still painted when the
    // drag began; if it was already gone at frame zero, say so rather than scoring it.
    const where = closest === null
        ? sawFading
            ? 'hint dismissed on touch'
            : 'hint gone before the first frame of motion'
        : `closest ${-closest}px of clear ink during the fade`
    console.log(`${hit ? 'FAIL' : 'PASS'}  ${f.name.padEnd(14)} ${where}`)
    if (hit) failed = true
}

await browser.close()
if (failed) {
    console.error('\nFAIL  a swinging badge covers the drag hint')
    process.exit(1)
}
console.log('\nPASS  the drag hint is never covered by the badge')
