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
 * ⚠️ STATUS IS STATED, NEVER IMPLIED (and JAK Showcase is sold, not open source). A tool in development says "in development"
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

// The launch ten, chosen by JD on 20 Dec 2026 from the incident list
// (Claude Files/JAK Labs/JAKstack/03 - Incident list.md). Each row states only
// what that entry's commit records. No revenue figure of any kind: JD dropped
// the phantom-revenue total from #2, so it is told in counts.
const INCIDENTS: Incident[] = [
  {
    check: 'Nightly backup',
    when: 'Sep 2026',
    said: 'healthy again',
    truth:
      'Six commits had never left the machine, for two days. A clean working tree was taken as '
      + 'proof of a backup, and every run cleared the alarm. It said so five times.',
    lesson: 'Health was never "nothing to commit". It is "nothing unpushed".',
  },
  {
    check: 'Hourly income sync',
    when: 'Oct 2026',
    said: 'Posted 33 job(s)',
    truth:
      '18,456 duplicate income records, one job posted 950 times. The duplicate check asked a table '
      + 'that another step had silently stopped writing months earlier, so the brake broke with the wheel.',
    lesson: 'A guard against duplicates must key on the record it writes itself.',
  },
  {
    check: 'Log watcher',
    when: 'Oct 2026',
    said: 'no records in 3.5 hours',
    truth:
      '35 records had arrived. The query was being rejected as invalid, and 2>/dev/null threw the '
      + 'error away, so every poll read as a clean empty result.',
    lesson: 'A missing measurement and a zero must never produce the same value.',
  },
  {
    check: 'CI test run',
    when: 'Oct 2026',
    said: 'Ran 33 tests / OK',
    truth:
      'The suite had 357. A test runner sitting a tenth of the way down the file stopped it there, '
      + 'and the step that should have run everything had failed with its error thrown away.',
    lesson: 'Count the tests you wrote, and fail if fewer than that ran.',
  },
  {
    check: 'Agent heartbeat',
    when: 'Nov 2026',
    said: 'heartbeat fresh',
    truth:
      'The agent bridge was down for nearly six hours, through 103 timeouts in a row. The heartbeat '
      + 'was stamped before the work it vouched for. Nobody knew for three weeks.',
    lesson: 'Stamp the heartbeat after the work succeeds, never before it starts.',
  },
  {
    check: 'E-sign webhook',
    when: 'Sep 2026',
    said: 'acknowledged: true',
    truth:
      'The signed quote was never found, so a signed contract never became a job. The lookup used '
      + 'Limit: 1, which in DynamoDB examines one row before filtering, not "find one".',
    lesson: 'A miss acknowledged as a success is the most expensive kind of quiet.',
  },
  {
    check: 'Bank-feed alert',
    when: 'Oct 2026',
    said: '6 alerts delivered',
    truth:
      'The bank feed was dead for five days. Six identical emails sank in a busy inbox, and the owner '
      + 'found out by asking.',
    lesson: '"Did it alert?" and "did anybody find out?" are different questions.',
  },
  {
    check: 'Scheduled jobs',
    when: 'Nov 2026',
    said: 'last exit status: 0',
    truth:
      'Six jobs had been hung for 11 days and 17 hours. The zero was from the last run that ever '
      + 'finished, and each job only reported once it exited.',
    lesson: 'A guard inside the thing it guards cannot report that the thing is stuck.',
  },
  {
    check: 'Legal reminders',
    when: 'Oct 2026',
    said: 'already done: staying quiet',
    truth:
      'Nothing had been done. Each reminder switched off when its file contained a token, and the '
      + 'file contained it in the sentence explaining the token. Both went quiet on their first run.',
    lesson: 'A string match is not a fact.',
  },
  {
    check: 'Weekly work orders',
    when: 'Oct 2026',
    said: 'no work orders this week',
    truth:
      'The generator never ran. A whole week of recurring work went unscheduled and unbilled, found ten '
      + 'days later by hand, and the "|| echo FAILED" wrapper still exited 0.',
    lesson: 'An empty result is a finding, not a quiet week.',
  },
]

type Tool = { name: string; what: string; who: string; status: string; href?: string; linkLabel?: string }

// JAK Showcase is proprietary and sold (JD, 21 Dec 2026): it links to its own
// product page, never to a repo. guardproof went public on its own, Apache-2.0,
// at github.com/jaklabs/guardproof (checked PUBLIC 21 Dec 2026).
const PRODUCTS: Tool[] = [
  {
    name: 'JAK Showcase',
    what:
      'Turns screenshots of real software into ones you can publish. Every customer becomes a '
      + 'believable fake in the app’s own type, and every screen is checked twice before it leaves.',
    who: 'Agencies, freelancers and engineers whose best work is under someone else’s data.',
    status: 'Available: book a demo',
    href: '/showcase',
    linkLabel: 'See JAK Showcase',
  },
]

const RELEASED: Tool[] = [
  {
    name: 'guardproof',
    what:
      'Breaks your checks on purpose, not your code: backup checks, cron and launchd watchers, '
      + 'health checks, CI gates, log watchers and leak guards. Then it tells you which stayed green '
      + 'while the thing they guard was broken. Its first planted failures are the incidents on '
      + 'this page.',
    who: 'Anyone whose monitoring is mostly scripts and cron jobs, and every team whose AI agents now write the checks.',
    status: 'Public',
    href: 'https://github.com/jaklabs/guardproof',
  },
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
        {t.href?.startsWith('/') && (
          <Link
            href={t.href}
            className="mt-3 inline-block rounded text-sm font-medium text-neon-purple hover:text-neon-pink active:text-neon-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple"
          >
            {t.linkLabel}
          </Link>
        )}
        {t.href && !t.href.startsWith('/') && (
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
            Ten of my own checks, each green or silent while the thing it guarded was broken. Every one
            is dated and on the record.
          </p>
          <CheckLedger incidents={INCIDENTS} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-5xl">
          <h2 className="heading-lg mb-4">The tools</h2>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {PRODUCTS.map((t) => <ToolRow key={t.name} t={t} />)}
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
