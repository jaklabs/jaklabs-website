import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { CheckLedger, type Incident } from '@/components/jakstack/CheckLedger'

/**
 * JAKstack: the developer tools, released one at a time (page added 20 Dec 2026).
 *
 * WHO THIS IS FOR. Not the service-business owner every other front page talks
 * to. This reader is a developer, or an engineering lead deciding whether to
 * hire me, so it lives under the Engineering menu and is never promoted from the
 * home page. Two audiences on one front door would weaken both.
 *
 * ⚠️ STATUS IS STATED, NEVER IMPLIED. A tool in development says "in development"
 * and has no repo link until its repo is public. A link here to a private repo
 * would 404 for the exact reader this page is for. The three "already out" links
 * were checked as PUBLIC on 20 Dec 2026 (`gh repo view jaklabs/<name>`).
 *
 * ⚠️ NO PRICES (JD stopped publishing prices on 13 Dec 2026). If a paid tier ever
 * exists it is a separate decision, not a line added here.
 *
 * ⚠️ THE INCIDENTS ARE REAL and come from the fleet record (see CheckLedger.tsx).
 * Figures about the business come from the facts register only.
 */

export const metadata: Metadata = {
  title: 'JAKstack: tools from checks that lied',
  description:
    'Developer tools from a fleet of AI coding agents running a real business: a harness that '
    + 'proves your checks can fail, and a way to show client work without client data.',
  alternates: { canonical: '/jakstack' },
  ...social('jakstack', {
    type: 'website',
    url: '/jakstack',
    title: 'JAKstack | JAK Labs',
    description: 'My checks lied to me. So I build tools that catch a check lying.',
  }),
}

const INCIDENTS: Incident[] = [
  {
    check: 'Nightly backup',
    when: 'Found 4 Sep 2026',
    said: 'healthy again',
    truth:
      'Six commits had never left the machine, for two days. A clean working tree was taken as '
      + 'proof of a backup, and every run cleared the alarm. It said so five times.',
    lesson: 'Health was never "nothing to commit". It is "nothing unpushed".',
  },
  {
    check: 'Log watcher',
    when: 'Found 26 Oct 2026',
    said: 'no records in 3.5 hours',
    truth:
      '35 records had arrived. The query was being rejected as invalid, and 2>/dev/null threw the '
      + 'error away, so every poll read as a clean empty result.',
    lesson: 'A missing measurement and a zero must never produce the same value.',
  },
  {
    check: 'Arrival watcher',
    when: 'Found 26 Oct 2026',
    said: 'success',
    truth:
      'It had exited 3 on purpose, meaning nothing arrived and nothing was proven. A "| head -5" '
      + 'added for readable output reported head’s exit code instead.',
    lesson: 'A pipe added for formatting can quietly switch a guard off.',
  },
  {
    check: 'CI gate',
    when: 'Found 29 Sep 2026',
    said: 'build passing',
    truth:
      'A real type error had been passing for hours. The typecheck sat in an "&&" list, which '
      + 'set -e does not stop, and the build only typechecks the files it builds, never the tests.',
    lesson: 'A gate that is right only because a later step checks the same thing is not a gate.',
  },
  {
    check: 'Reboot restore',
    when: 'Found 16 Sep 2026',
    said: 'Restored: …',
    truth:
      'The line printed whether or not anything started. Until that morning nothing even ran the '
      + 'script at boot, so a power cut left seven agent sessions down until someone noticed.',
    lesson: 'Confirm the thing is running. Do not report that you asked it to.',
  },
  {
    check: 'Agent health check',
    when: 'Fixed 29 Aug 2026',
    said: '(silence: all agents healthy)',
    truth:
      'It had been broken since the day it was installed, by three stacked bugs. A missing '
      + 'registry, a corrupt one and a tmux error all produced the same silence as a healthy fleet.',
    lesson: 'Give every guard a heartbeat, so "no alert" can be told apart from "no check".',
  },
  {
    check: 'Billing match',
    when: 'My own company, 2026',
    said: 'PAID',
    truth:
      'Invoices were matched to jobs by street address, and one property gets many jobs. A '
      + 'customer was billed twice, and four work orders were marked paid that were not.',
    lesson: 'An address is an attribute, not an identity. Ask whether two real things can share it.',
  },
]

type Tool = { name: string; what: string; who: string; status: string; href?: string }

const BUILDING: Tool[] = [
  {
    name: 'guardproof (working name)',
    what:
      'Breaks your checks on purpose, not your code: backup checks, cron and launchd watchers, '
      + 'health checks, CI gates, log watchers and leak guards. Then it tells you which stayed green '
      + 'while the thing they guard was broken. Its first planted failures are the incidents on '
      + 'this page.',
    who: 'Anyone whose monitoring is mostly scripts and cron jobs, and every team whose AI agents now write the checks.',
    status: 'In development',
  },
  {
    name: 'Showcase',
    what:
      'Turns screenshots of real software into ones you can publish. Customer names, addresses, '
      + 'phones and figures are replaced with a consistent fake world in the original typography, '
      + 'then a leak check re-reads every image. That check is first proven to fail on an unedited '
      + 'original.',
    who: 'Agencies, freelancers and engineers whose best work is under someone else’s data.',
    status: 'In development',
  },
]

const RELEASED: Tool[] = [
  {
    name: 'aura-rank',
    what: 'A developer rank that scores your repositories offline. Your source never leaves your machine, verifiably.',
    who: 'Developers who want a score they can check.',
    status: 'Public',
    href: 'https://github.com/jaklabs/aura-rank',
  },
  {
    name: 'web-browse',
    what: 'A headless-Chrome helper for pages that break plain curl and fetch: rendered by JavaScript, gated by cookies.',
    who: 'Anyone whose agent has to read the web as a person sees it.',
    status: 'Public',
    href: 'https://github.com/jaklabs/web-browse',
  },
  {
    name: 'airdrop-keep',
    what: 'Gives AirDrop a browsable receiving history, so you never re-send a file just to find it.',
    who: 'Mac users. No dependencies.',
    status: 'Public',
    href: 'https://github.com/jaklabs/airdrop-keep',
  },
]

function ToolRow({ t }: { t: Tool }) {
  return (
    <li className="grid gap-x-10 gap-y-3 py-7 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
      <div>
        <p className="text-lg font-semibold text-white">{t.name}</p>
        <p className={`mt-1 text-sm ${t.href ? 'text-emerald-300/90' : 'text-amber-200/80'}`}>{t.status}</p>
      </div>
      <div>
        <p className="text-white/75 leading-relaxed">{t.what}</p>
        <p className="mt-2 text-sm text-white/50">For: {t.who}</p>
        {t.href && (
          <a
            href={t.href}
            target="_blank"
            rel="noopener"
            className="mt-3 inline-block rounded text-sm font-medium text-neon-purple hover:text-neon-pink active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple"
          >
            {t.name} on GitHub
          </a>
        )}
      </div>
    </li>
  )
}

export default function JakstackPage() {
  return (
    <div className="fx-page">
      <section className="pt-32 pb-14">
        <div className="container-custom max-w-5xl">
          <h1 className="heading-xl mb-6">
            My checks lied. <span className="text-gradient-neon">These tools catch them.</span>
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            JAKstack is the toolkit I run a fleet of AI coding agents on, released one tool at a time.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#ledger" className="btn-primary">
              See what the checks said
            </a>
            <a href="https://github.com/jaklabs" target="_blank" rel="noopener" className="btn-secondary">
              Follow on GitHub
            </a>
          </div>
          <p className="mt-8 max-w-2xl text-sm text-white/50">
            The fleet runs a real business: $285K invoiced through software I wrote, operated by one
            engineer. These are the tools I built after it went wrong.
          </p>
        </div>
      </section>

      <section id="ledger" className="scroll-mt-24 bg-secondary/30 py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-4 max-w-3xl">What the check said, and what was true</h2>
          <p className="mb-10 max-w-2xl text-white/65">
            Seven of my own checks, each green or silent while the thing it guarded was broken. Every one
            is dated and on the record.
          </p>
          <CheckLedger incidents={INCIDENTS} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-4">The tools</h2>
          <p className="mb-4 max-w-2xl text-white/65">
            Two in development. Their repositories open when they are ready to use, not before.
          </p>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {BUILDING.map((t) => <ToolRow key={t.name} t={t} />)}
          </ul>

          <h3 className="mt-16 mb-4 text-xl font-semibold text-white">Already out</h3>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {RELEASED.map((t) => <ToolRow key={t.name} t={t} />)}
          </ul>
        </div>
      </section>

      <section className="bg-secondary/30 py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-6 max-w-3xl">The question behind all of it</h2>
          <p className="max-w-3xl text-2xl leading-snug text-white/90">
            If this check were completely broken, what would I see?
          </p>
          <p className="mt-5 max-w-3xl text-lg text-white/65">
            If the answer looks like a healthy system, the check is decoration. So every guard I trust has
            failed once on purpose, in front of me, before I believed its green.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-md mb-4">Hiring for this kind of work?</h2>
          <p className="mb-8 max-w-2xl text-white/65">
            I take embedded engineering contracts: someone who will learn your customer&apos;s world and
            ship into it, and who checks the checks.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/engineering" className="btn-primary">
              Forward-deployed engineering
            </Link>
            <Link href="/contact" className="btn-secondary">
              Start a conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
