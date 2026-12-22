import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { WALL_A } from '@/lib/showcase'
import { Row } from './ShowcaseWall'

/**
 * The last thing on the home page (JD, 21 Dec 2026: "end the home page in a
 * bang"): a short summary of JAK Showcase over a drifting row of the real
 * screens, and one button to /showcase. It sits under "Two apps, one job";
 * the two replaced the "Also from JAK Labs" strip.
 *
 * ⚠️ SAYS WHAT, NEVER HOW: JAK Showcase is for sale. Same claims as /showcase.
 */
const POINTS = [
  'Every customer, address, phone and amount becomes a believable fake',
  'The same fake name on every screen, and the numbers still add up',
  'Every screen checked twice before it goes anywhere',
  'Screenshots, a LinkedIn carousel, a case study and a site section',
]

export function ShowcaseTeaser() {
  return (
    <section aria-labelledby="teaser-title" className="relative isolate overflow-x-clip border-t border-white/10 py-24 md:py-32">
      {/* ⚠️ The tilted, moving row lives inside a box that clips BOTH ways.
          Safari counts a transformed element's edges in the page's height, and
          a sliding row under a rotation moves its edge up and down every frame,
          so the page bottom kept changing size and iOS bounced the reader back
          up (JD's screen recording, 21 Dec 2026). Chrome ignores it, which is
          why desktop looked fine. Do not loosen this to overflow-x only. */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-1/2 opacity-30 [transform:translateY(-50%)_perspective(1400px)_rotateX(18deg)_rotateZ(-6deg)]">
          <Row shots={WALL_A} offset={1.2} />
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/80 to-background" />

      <div className="container-custom grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <p className="text-base font-medium text-neon-purple">JAK Showcase</p>
          <h2 id="teaser-title" className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Your best work, finally showable.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            The screens above are real production software with every customer swapped for a fake. JAK Showcase does that to any app, so you can put the real thing in front of people.
          </p>
          <ul className="mt-8 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-base text-white/80 md:text-lg">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-background">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start gap-5 lg:items-center">
          <Link
            href="/showcase"
            className="group relative inline-flex items-center gap-3 rounded-2xl bg-neon-purple px-8 py-5 text-lg font-bold text-white shadow-chip-purple transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-purple md:text-xl"
          >
            <span aria-hidden className="absolute inset-0 rounded-2xl border-2 border-neon-purple motion-safe:animate-ping-slow" />
            See JAK Showcase
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
          <p className="text-sm text-white/50">How it works, the full Haslett example, and how to book a demo.</p>
        </div>
      </div>
    </section>
  )
}
