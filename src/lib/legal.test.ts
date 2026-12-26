/**
 * /privacy and /terms (approved by JD 2026-12-26): the claims they make about
 * the site, checked against the site.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.join(__dirname, '../..')
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8')

function files(dir: string): string[] {
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = path.join(dir, e.name)
    if (e.isDirectory()) return files(rel)
    return /\.(tsx?|jsx?|mjs)$/.test(e.name) && !/\.test\./.test(e.name) ? [rel] : []
  })
}

// Script hosts and calls that set tracking cookies or run analytics.
const TRACKERS = /googletagmanager\.com|google-analytics\.com|\bgtag\(|\bfbq\(|connect\.facebook\.net|plausible\.io|clarity\.ms|hotjar|segment\.(com|io)|posthog|mixpanel|@vercel\/analytics|@next\/third-parties/

test('the privacy page says no tracking, and no tracker is in the site while it does', () => {
  const page = read('src/app/privacy/page.tsx')
  assert.ok(page.includes('data-policy="no-tracking"'), 'the policy line lost its marker; re-check this test')
  const hits = files('src').filter((f) => TRACKERS.test(read(f)))
  assert.deepEqual(hits, [],
    `An analytics or ad tag is in ${hits.join(', ')} while /privacy says "no tracking cookies and no analytics scripts". `
    + 'Change the privacy policy first (JD approves the words), then add the tag.')
  // Paired positive: the pattern does catch a planted Google tag.
  assert.ok(TRACKERS.test(`<Script src="https://www.googletagmanager.com/gtag/js?id=G-X" />`))
})

test('both pages are in the sitemap and linked from the footer', () => {
  const sitemap = read('src/app/sitemap.ts')
  const footer = read('src/components/layout/Footer.tsx')
  for (const p of ['/privacy', '/terms']) {
    assert.ok(sitemap.includes('`${BASE}' + p + '`'), `sitemap is missing ${p}`)
    assert.ok(footer.includes(`href="${p}"`), `footer does not link ${p}`)
  }
})

test('the pages name the connector\'s two promises: requests book nothing, and JD reads them', () => {
  const both = read('src/app/privacy/page.tsx') + read('src/app/terms/page.tsx')
  assert.match(both, /A request is not a booking or a price/)
  assert.match(both, /A request through an assistant books nothing/)
})
