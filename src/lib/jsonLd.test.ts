/**
 * Tests for jsonLd() — written from the hole, not for coverage.
 *
 *   npm test
 *
 * THE HOLE. Six pages emit structured data as
 *
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
 *
 * and `JSON.stringify` does not escape `<`. Inside a `<script>` the HTML parser
 * is not reading JSON — it ends the element at the first `</script`, wherever
 * that appears, including in the middle of a string value. So a blog post titled
 *
 *     Why </script><img src=x onerror=alert(1)> breaks your blog
 *
 * closes the script early and the remainder is parsed as markup. ⚠️ The title is
 * CMS text, typed into the CRM's blog editor, so this is reachable WITHOUT
 * touching this repository — which is what makes it worth a test rather than a
 * comment.
 *
 * ⚠️ WHAT check-jsonld.mjs DOES NOT COVER. It reads the BUILT HTML and fails on
 * a raw `<` inside any ld+json script, which is the right backstop and catches a
 * new block that forgot the helper. But it only sees data that an existing page
 * actually renders: a title nobody has published yet is invisible to it, and
 * that is exactly the input this function exists for. It also needs a build,
 * where this needs 10ms.
 *
 * ⚠️ THE LAST TEST IS THE LOAD-BEARING ONE. The file claims it is "safe to
 * replace every `<`" because a `<` can only occur inside a string value. If that
 * were wrong, the escaping would quietly corrupt the structured data a crawler
 * reads — rendering perfectly, parsing as nothing. So the test parses the output
 * back and compares it to the input instead of taking the claim on trust.
 */
import assert from 'node:assert/strict'
import test from 'node:test'

import { jsonLd } from './jsonLd'

/** The payload from the file's own comment, as a crawler would be handed it. */
const HOSTILE_TITLE = 'Why </script><img src=x onerror=alert(1)> breaks your blog'

test('a title cannot close the script element it is inside', () => {
  const out = jsonLd({ '@type': 'BlogPosting', headline: HOSTILE_TITLE })
  assert.doesNotMatch(out, /<\/script/i,
    'the output still contains a literal </script — a post title can end the element early')
  assert.ok(out.includes('\\u003c/script'), 'the < must be escaped, not stripped')
})

test('plain JSON.stringify really does let it through, so the test above is not vacuous', () => {
  // The paired negative. Without it, an assertion that the output has no
  // "</script" would pass just as happily against an input that never contained
  // one, and the suite would prove nothing about the escaping at all.
  const unescaped = JSON.stringify({ headline: HOSTILE_TITLE })
  assert.match(unescaped, /<\/script/,
    'the hostile fixture no longer contains </script, so these tests check nothing')
})

test('an HTML comment opener cannot shift the parser state', () => {
  // `<!--` inside a script moves the HTML parser into a different state, where a
  // later </script> stops ending the element. Escaping the `<` covers it.
  const out = jsonLd({ headline: 'A post about <!-- and why it matters' })
  assert.doesNotMatch(out, /<!--/, 'a raw <!-- survived into the script body')
})

test('U+2028 and U+2029 are escaped, because JSON.stringify emits them raw', () => {
  /**
   * These are valid inside a JSON string and are LINE TERMINATORS to a
   * JavaScript parser, so JSON.stringify emits them literally and the script
   * body breaks across a line in the middle of a string.
   *
   * ⚠️ Written as escape sequences here, never as the characters themselves —
   * the first draft of jsonLd.ts pasted a literal U+2028 into its own regex and
   * tsc reported an unterminated regular expression. The character this line
   * defends against broke the line that defends against it.
   */
  const out = jsonLd({ headline: `before\u2028after\u2029end` })
  assert.doesNotMatch(out, /[\u2028\u2029]/, 'a raw line terminator survived')
  assert.ok(out.includes('\\u2028') && out.includes('\\u2029'))
})

test('it escapes a < wherever it is nested, not just at the top level', () => {
  // Real schema blocks are nested — publisher, author, mainEntityOfPage. An
  // escaper that only walked the first level would look right on every test
  // written with a flat object.
  const out = jsonLd({
    '@type': 'BlogPosting',
    author: { '@type': 'Person', name: 'A </script> B' },
    publisher: { logo: { url: 'https://x/</script>.png' } },
    keywords: ['fine', '</script>'],
  })
  assert.doesNotMatch(out, /<\/script/i, 'a nested </script survived escaping')
  assert.equal((out.match(/\\u003c/g) ?? []).length, 3, 'all three nested < must be escaped')
})

test('escaping does not change the data a crawler parses', () => {
  /**
   * THE CLAIM BEING CHECKED: "It is safe to replace every `<`. JSON's structural
   * characters are {}[]":, — a `<` can only ever occur inside a string value."
   *
   * If that is wrong the structured data is silently corrupted, which is worse
   * than the hole: the page renders, the crawler reads nothing, and no guard
   * anywhere looks at whether the JSON still means what it meant.
   */
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: HOSTILE_TITLE,
    description: 'Has a < and a > and a <!-- and a \u2028 in it',
    author: { '@type': 'Person', name: 'JD <Kemp>' },
    keywords: ['a < b', 'c > d'],
    wordCount: 1200,
    isAccessibleForFree: true,
    nested: { deep: { deeper: '</script>' } },
  }
  assert.deepEqual(JSON.parse(jsonLd(data)), data,
    'the escaped output no longer parses back to the data it was given')
})

test('it handles the values a CMS can actually produce', () => {
  // The blog API writes these fields; a null or an empty string from the editor
  // must not throw during a prerender.
  assert.equal(jsonLd(null), 'null')
  assert.equal(JSON.parse(jsonLd({ headline: '' })).headline, '')
  assert.deepEqual(JSON.parse(jsonLd([])), [])
})
