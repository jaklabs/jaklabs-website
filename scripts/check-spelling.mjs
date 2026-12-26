#!/usr/bin/env node
// Fails the build when visitor-facing copy uses British spelling.
//
//   npm run check:spelling
//   node scripts/check-spelling.mjs --self-test
//
// WHY (JD, 26 Dec 2026). A reader in a US developer group told JD the site's
// wording needed a grammar pass. Among the fixes: "enquiry", "programme",
// "organisation", "licence" and others, which read as typos to an American
// owner. The whole site was swept by hand (9d12aa7). This check exists so it
// stays swept: fleet rule 6, a correction becomes a check.
//
// WHAT IT READS. Every src/**/*.ts(x) file and public/llms.txt, line by line.
// It skips comment lines, and a word joined to an identifier (crm-enquiries.webp,
// morrellEnquiries, x.colour, `colour:` as an object key). Code that genuinely
// needs a British spelling, such as a data value another system reads, carries
// `spelling-ok` in a comment on the same line.
//
// ⚠️ A COPY OF THIS WORD LIST lives in jak-labs/content-engine/lint.py for blog
// drafts. Add a word to both, or the two checks will disagree about a post.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export const US = {
  enquiry: 'inquiry', enquiries: 'inquiries', enquire: 'inquire', enquiring: 'inquiring',
  programme: 'program', programmes: 'programs',
  organisation: 'organization', organisations: 'organizations', organised: 'organized', organise: 'organize',
  categorised: 'categorized', categorise: 'categorize', prioritised: 'prioritized', prioritise: 'prioritize',
  licence: 'license', licences: 'licenses',
  recognise: 'recognize', recognised: 'recognized', recognising: 'recognizing', unrecognised: 'unrecognized',
  optimise: 'optimize', optimised: 'optimized', optimising: 'optimizing', optimisation: 'optimization',
  authorise: 'authorize', authorised: 'authorized', authorisation: 'authorization',
  realise: 'realize', realised: 'realized', summarise: 'summarize', synthesising: 'synthesizing',
  minimise: 'minimize', minimised: 'minimized', standardised: 'standardized', customised: 'customized',
  behaviour: 'behavior', colour: 'color', colours: 'colors', coloured: 'colored',
  centre: 'center', centres: 'centers', centred: 'centered',
  labelled: 'labeled', labour: 'labor', defence: 'defense', judgement: 'judgment',
  catalogue: 'catalog', analyse: 'analyze', analysed: 'analyzed', analysing: 'analyzing', grey: 'gray',
}

const WORDS = Object.keys(US).sort((a, b) => b.length - a.length)
// Not joined to an identifier on either side; a trailing ':' is an object key.
const PAT = new RegExp(`(?<![A-Za-z_.\\-/#])(${WORDS.join('|')})(?![A-Za-z_:\\-/])`, 'gi')

function usFor(word) {
  const us = US[word.toLowerCase()]
  return word[0] === word[0].toUpperCase() ? us[0].toUpperCase() + us.slice(1) : us
}

/** Every British spelling in visitor-facing lines of one file's text. */
export function findBritish(text) {
  const hits = []
  text.split('\n').forEach((line, i) => {
    const t = line.trimStart()
    if (t.startsWith('*') || t.startsWith('//') || t.startsWith('/*') || t.startsWith('{/*')) return
    if (line.includes('spelling-ok') || line.includes('aria-labelledby')) return
    for (const m of line.matchAll(PAT)) hits.push({ line: i + 1, word: m[1], us: usFor(m[1]) })
  })
  return hits
}

function sources(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) return sources(full)
    return /\.tsx?$/.test(e.name) ? [full] : []
  })
}

function main() {
  const files = [...sources(path.join(ROOT, 'src')), path.join(ROOT, 'public/llms.txt')].filter(existsSync)
  // A glob that stops matching would otherwise report "no British spelling found".
  if (files.length < 50) {
    console.error(`✗ check:spelling read only ${files.length} files; expected the whole src tree. Nothing was checked.`)
    process.exit(2)
  }
  const found = files.flatMap((f) =>
    findBritish(readFileSync(f, 'utf8')).map((h) => ({ ...h, file: path.relative(ROOT, f) })),
  )
  if (found.length) {
    for (const h of found) console.error(`  ${h.file}:${h.line}  "${h.word}" → write "${h.us}"`)
    console.error(
      `\n✗ ${found.length} British spelling(s) in visitor-facing copy. jaklabs.io is written in US English ` +
        `(JD, 26 Dec 2026). Change each word as shown. If a line is code rather than copy (an id, a filename, a ` +
        `value another system reads), add a comment containing spelling-ok on that line.`,
    )
    process.exit(1)
  }
  console.log(`✓ US spelling in all ${files.length} source files`)
}

function selfTest() {
  const mustFlag = [
    "    title: 'An enquiry becomes a lead',",
    "      'Eleven public pages, from pastoral services to the transitional housing programme.',",
    '            Rebuilt on the organisation’s own brand rather than a template.',
    "  a: 'Checked against Jobber’s help centre.',",
    "  description: 'Commercial licence',",
  ]
  const mustPass = [
    "  morrellEnquiries: d('morrell-crm-enquiries', 995, 'The Morrell CRM: website inquiries'),",
    ' * an enquiry in a comment is not copy',
    '  // centre it on a phone',
    "  { cat: 'Enhancer', colour: '#E58468' },",
    '        stroke={dominant.colour}',
    "    cadence: 'enquire', terms: 'priced after the audit', // spelling-ok: a data value",
    '<section aria-labelledby="who">',
    "  title: 'An inquiry becomes a lead',",
  ]
  const missed = mustFlag.filter((l) => findBritish(l).length === 0)
  const falseAlarms = mustPass.filter((l) => findBritish(l).length > 0)
  for (const l of missed) console.error(`  missed: ${l.trim()}`)
  for (const l of falseAlarms) console.error(`  false alarm: ${l.trim()}`)
  const ok = missed.length === 0 && falseAlarms.length === 0
  console.log(ok ? '✓ self-test passed' : '✗ self-test FAILED')
  process.exit(ok ? 0 : 1)
}

if (process.argv.includes('--self-test')) selfTest()
else main()
