#!/usr/bin/env node
// Runs the colocated tests: every src/**/*.test.ts, each under ts-node.
//
//   npm test
//   node scripts/run-tests.mjs --list     # what it found, run nothing
//
// WHY A RUNNER AND NOT A ONE-LINE npm SCRIPT
//
// `npm test` was absent from package.json until 2026-12-18, so CI's
// `npm test --if-present` step had been a no-op since the day it was added —
// green, every time, having run nothing. The fix is not just adding a script:
// it is adding one whose failure cannot look like its success.
//
// So this counts what it discovered and FAILS if the count drops below FLOOR.
// A glob that stops matching, a renamed directory, a test file excluded by a
// stray pattern — each of those otherwise produces "0 tests, all passed", which
// is the most reassuring possible rendering of a suite that has disappeared.
// Same gate as foundation-agent/scripts/run-tests.sh, same reason.
//
// ⚠️ RAISE FLOOR WHEN YOU ADD A TEST FILE. That is the point of it: the number
// is a claim about what exists, and a claim nobody updates is one that stops
// being checked.
import { spawnSync } from 'node:child_process'
import { readdirSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const FLOOR = 4

function testFiles(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) return testFiles(full)
    return /\.test\.tsx?$/.test(e.name) ? [full] : []
  })
}

const files = testFiles(path.join(ROOT, 'src')).sort()
const rel = (f) => path.relative(ROOT, f)

if (process.argv.includes('--list')) {
  console.log(files.map(rel).join('\n') || '(none)')
  process.exit(0)
}

if (files.length < FLOOR) {
  console.error(`\n  TEST DISCOVERY FAILED: found ${files.length} test file(s) under src/, ` +
                `expected at least ${FLOOR}.`)
  console.error('  Either a test file was deleted — in which case lower FLOOR in this file')
  console.error('  deliberately — or discovery is broken and the suite is reporting a pass')
  console.error('  over nothing at all.\n')
  process.exit(1)
}

console.log(`  running ${files.length} colocated test file(s) under src/\n`)

let failed = 0
for (const file of files) {
  const r = spawnSync(
    process.execPath,
    [path.join(ROOT, 'node_modules', 'ts-node', 'dist', 'bin.js'),
     '--transpile-only', '--project', path.join(ROOT, 'tsconfig.test.json'), file],
    { cwd: ROOT, stdio: 'inherit' },
  )
  // ⚠️ `r.status` is null when the child was killed by a signal, and `null !== 0`
  // is true — but writing `if (r.status)` instead would read a null as falsy and
  // call a segfaulted test run a pass.
  if (r.status !== 0) {
    failed++
    console.error(`  FAILED: ${rel(file)} (exit ${r.status ?? `signal ${r.signal}`})`)
  }
}

console.log()
if (failed) {
  console.error(`  ${failed} of ${files.length} test file(s) failed`)
  process.exit(1)
}
console.log(`  all ${files.length} test file(s) passed`)
