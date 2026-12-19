/**
 * Tests for the social-card layer — written from the incident, not for coverage.
 *
 *   npm test
 *
 * THE INCIDENT. Next does not deep-merge metadata: a page that defines its own
 * `openGraph` block REPLACES the root layout's entirely, `images` included. So
 * every page that set its own title silently lost the site card while still
 * inheriting `twitter:card = summary_large_image` from the root. 21 of 38 pages
 * told crawlers to render a large image card and then handed Facebook and
 * LinkedIn nothing to render — and those are CSS-driven pages with no <img> to
 * fall back to.
 *
 * It stayed invisible because the two pages that DID carry their own images, the
 * homepage and blog posts, are the two anyone spot-checks.
 *
 * THE SECOND INCIDENT, caused by the fix. The first `social()` spread `...og`
 * and then set images, so routing blog posts through it discarded each post's
 * own cover and replaced it with the site card — the same class of bug the
 * helper was written to remove, reintroduced by the removal.
 *
 * ⚠️ WHAT check-og.mjs DOES NOT COVER. It reads the BUILT HTML and catches a
 * page shipping `twitter:card=summary_large_image` with no `og:image`, a bare
 * page, and two pages sharing one card. It is the right guard and it caught
 * /payments going out bare. But it can only run after a build, and it cannot see
 * the two rules this file is about: that `industryCard`/`cityCard` THROW rather
 * than fall back, and that every industry and city in the registers has a card
 * at all. Both of those currently rest on a prerender failing — which is to say
 * on somebody deploying.
 */
import assert from 'node:assert/strict'
import test from 'node:test'

import { CARDS, industryCard, cityCard, social } from './social'
import { industrySlugs } from './industries'
import { citySlugs } from './ai-smb-cities'

test('an industry with no card throws, and does not quietly borrow another page/s', () => {
  /**
   * ⚠️ THE FALLBACK IS THE BUG. A default here ships a page wearing another
   * page's card and nothing says so, which is the failure the whole module
   * exists to prevent. Throwing during generateMetadata fails the BUILD, with
   * the fix in the message.
   */
  assert.throws(() => industryCard('a-trade-nobody-has-carded-yet'),
    /No social card for industry/,
    'an unknown industry slug must throw, never resolve to some other card')
})

test('a city with no card throws too — Detroit must not wear Lansing/s', () => {
  assert.throws(() => cityCard('a-city-nobody-has-carded-yet'),
    /No social card for city/,
    'an unknown city slug must throw, never resolve to some other card')
})

test('a known slug still resolves, so the throws above are not blanket refusals', () => {
  // The paired positive. A function that threw on EVERYTHING would pass both
  // tests above while taking the site down, and the two are indistinguishable
  // from the refusals alone.
  const industry = industrySlugs()[0]
  const city = citySlugs()[0]
  assert.equal(industryCard(industry), `ind-${industry}`)
  assert.equal(cityCard(city), `city-${city}`)
})

test('every industry page has its own card', () => {
  // The registers are separate files maintained by hand — industries.ts here,
  // CARDS here, and the PNGs out in marketing/scripts/make-page-cards.py. The
  // throw above only fires when that page is prerendered, so without this the
  // first thing to notice a missing card is a failed deploy.
  const slugs = industrySlugs()
  assert.ok(slugs.length > 0, 'no industries found — this test is checking nothing')
  const missing = slugs.filter((s) => !(`ind-${s}` in CARDS))
  assert.deepEqual(missing, [],
    `${missing.length} industry page(s) have no social card: ${missing.join(', ')}.\n` +
    `    Add 'ind-<slug>' to CARDS in marketing/scripts/make-page-cards.py, regenerate, ` +
    `copy the PNG into public/images, and add it to CARDS in lib/social.ts.`)
})

test('every city page has its own card', () => {
  const slugs = citySlugs()
  assert.ok(slugs.length > 0, 'no cities found — this test is checking nothing')
  const missing = slugs.filter((s) => !(`city-${s}` in CARDS))
  assert.deepEqual(missing, [],
    `${missing.length} city page(s) have no social card: ${missing.join(', ')}`)
})

test('no two pages share a card image', () => {
  // check-og.mjs catches this in the build output. Here it is caught in the
  // register, where the duplicate is actually introduced — a copy-pasted CARDS
  // row is how two pages come to share one.
  const byImage = new Map<string, string[]>()
  for (const [name, [url]] of Object.entries(CARDS)) {
    byImage.set(url, [...(byImage.get(url) ?? []), name])
  }
  const shared = Array.from(byImage.entries()).filter(([, names]) => names.length > 1)
    .map(([url, names]) => `${url} <- ${names.join(', ')}`)
  assert.deepEqual(shared, [], `social cards used by more than one page:\n      ${shared.join('\n      ')}`)
})

test('every card declares alt text, because the card is the whole post', () => {
  const bare = Object.entries(CARDS).filter(([, [, alt]]) => !alt || !alt.trim()).map(([n]) => n)
  assert.deepEqual(bare, [], `${bare.join(', ')} have no alt text`)
})

test('social() derives the twitter block from the same object as openGraph', () => {
  /**
   * THE DRIFT THIS PREVENTS. Writing the two blocks separately is what left
   * every page advertising the homepage's title on X. `social()` must build the
   * twitter half FROM the og half — not alongside it — so the two cannot say
   * different things.
   */
  const name = Object.keys(CARDS)[0] as keyof typeof CARDS
  const out = social(name, { title: 'A particular page', description: 'What it says', type: 'website' })
  assert.equal(out.twitter?.title, 'A particular page', 'twitter title must come from the og title')
  assert.equal(out.twitter?.description, 'What it says', 'twitter description must come from the og description')
  assert.equal(out.openGraph?.title, 'A particular page')
})

test('social() always attaches an image, in both halves', () => {
  // The original failure exactly: summary_large_image promised, no image sent.
  for (const name of Object.keys(CARDS) as Array<keyof typeof CARDS>) {
    const out = social(name, { title: name, type: 'website' })
    const og = out.openGraph as { images?: Array<{ url?: string }> }
    assert.ok(og.images?.[0]?.url, `social('${name}') produced no og:image`)
    assert.equal((out.twitter as { card?: string }).card, 'summary_large_image')
    const tw = out.twitter as { images?: string[] }
    assert.ok(tw.images?.[0], `social('${name}') promises a large image card and sends none`)
    assert.equal(tw.images?.[0], og.images?.[0]?.url,
      `social('${name}') sends a different image to X than to Facebook`)
  }
})

test('social() cannot be made to drop the image by passing one', () => {
  // `images` is omitted from the OpenGraph type so that passing one is a COMPILE
  // error — the first version spread `...og` after setting images, which is how
  // blog covers got replaced by the site card. The type cannot be asserted at
  // runtime, but the ORDER can: a caller-supplied images key must not win.
  const name = Object.keys(CARDS)[0] as keyof typeof CARDS
  const sneaky = { title: 'x', type: 'website', images: [{ url: '/images/not-this-one.png' }] }
  const out = social(name, sneaky as never)
  const og = out.openGraph as { images?: Array<{ url?: string }> }
  assert.equal(og.images?.[0]?.url, CARDS[name][0],
    'a caller-supplied images key overrode the card — the spread order has regressed to ' +
    'the version that silently replaced every blog cover with the site card')
})
