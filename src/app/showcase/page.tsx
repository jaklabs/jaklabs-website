import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { ShowcaseWall } from '@/components/showcase/ShowcaseWall'
import { UnredactStory } from '@/components/showcase/UnredactStory'
import { TwoApps } from '@/components/showcase/TwoApps'

/**
 * JAK Showcase: the product page (21 Dec 2026). JD's brief: tell what it does as
 * a story, with the pictures and motion, "and not give too much away because I
 * am trying to sell it". JD picked all three directions from the design canvas:
 * the wall (hero), the unredact (pinned story) and two apps, one job.
 *
 * ⚠️ PROPRIETARY AND FOR SALE. No repo link, no install line, no commands, no
 * libraries, no detection rules, no list of bugs it found. The CTA is a demo.
 * The jaklabs/jakstack repo is private and stays unlinked.
 *
 * ⚠️ ONLY TRUE CLAIMS: "32 screens, all passed" and "two production apps" are
 * true as of 21 Dec 2026 (the Haslett run). Do not add customer counts, speed or
 * revenue figures. "Over 200 automated tests" was true when written.
 *
 * ⚠️ HASLETT SCREENS ARE AFTER-ONLY. The before/after uses the made-up demo app
 * (see src/lib/showcase.ts). Never add a before of the Haslett apps.
 */

export const metadata: Metadata = {
  title: 'JAK Showcase: show the real software, keep every customer private',
  description:
    'JAK Showcase turns a real, running app into screenshots anyone can see. Every customer becomes a '
    + 'believable fake in the app’s own fonts and layout, and every screen is checked twice before it leaves.',
  alternates: { canonical: '/showcase' },
  ...social('showcase', {
    type: 'website',
    url: '/showcase',
    title: 'JAK Showcase | JAK Labs',
    description: 'Show the real software. Keep every customer private.',
  }),
}

const FOR: { who: string; why: string }[] = [
  {
    who: 'Developers and agencies',
    why: 'Your best client work is under your client’s data. Put the real thing in your portfolio and your sales deck.',
  },
  {
    who: 'Engineers looking for work',
    why: 'Show a hiring manager production software you built, not a to-do app.',
  },
  {
    who: 'Founders',
    why: 'Real-looking screens for the deck and the website, from the product you actually have.',
  },
]

const TRUST: string[] = [
  'Runs on your machine. Your data never leaves it.',
  'A person approves every change and looks at every screen.',
  'Every leak it ever missed is now one of over 200 automated tests.',
  'Your own brand can stay. Only the customers change.',
]

export default function ShowcasePage() {
  return (
    <div className="fx-page">
      <ShowcaseWall />
      <UnredactStory />
      <TwoApps />

      <section className="bg-secondary/30 py-20 md:py-28" aria-labelledby="for-title">
        <div className="container-custom grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div>
            <h2 id="for-title" className="text-3xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              For anyone whose best work is private
            </h2>
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {FOR.map((f) => (
                <li key={f.who} className="py-6">
                  <p className="text-xl font-semibold">{f.who}</p>
                  <p className="mt-2 text-base leading-relaxed text-white/65 md:text-lg">{f.why}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-24">
            <h3 className="text-xl font-semibold">What stays true</h3>
            <ul className="mt-6 space-y-4">
              {TRUST.map((t) => (
                <li key={t} className="text-base leading-relaxed text-white/75 md:text-lg">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="cta-title">
        <div className="container-custom max-w-4xl text-center">
          <h2 id="cta-title" className="text-3xl font-bold leading-[1.08] tracking-tight md:text-5xl">
            Have your app showcased
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Book a demo and I’ll show it running on a real app. Or send me yours, and I’ll turn it into screenshots,
            a carousel and a case study you can post.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple">
              Book a demo
            </Link>
            <Link href="/contact" className="btn-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple">
              Get access
            </Link>
            <a
              href="/JD-Kemp-Case-Study-Haslett.pdf"
              download="JD-Kemp-Case-Study-Haslett.pdf"
              className="btn-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple"
            >
              Read the case study (PDF)
            </a>
          </div>
          <p className="mt-14 text-sm text-white/50">
            Also from JAK Labs:{' '}
            <a
              href="https://github.com/jaklabs/guardproof"
              target="_blank"
              rel="noopener"
              className="rounded text-neon-purple underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple"
            >
              guardproof
            </a>
            , the open-source tool that proves your checks can fail. More tools on{' '}
            <Link href="/jakstack" className="rounded text-neon-purple underline-offset-4 hover:underline">
              JAKstack
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  )
}
