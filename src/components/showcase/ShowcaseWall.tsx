import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { WALL_A, WALL_B, type Shot } from '@/lib/showcase'

/**
 * The /showcase hero: a tilted wall of real screens drifting past, each getting
 * a pass mark in turn (JD picked "the wall" as the opening screen, 21 Dec 2026).
 *
 * The wall is decoration (aria-hidden, empty alts): the same screens appear with
 * their alt text further down. Pure CSS motion, transform and opacity only, and
 * it stops under prefers-reduced-motion. The words sit on a solid fade so they
 * read whatever screen is behind them.
 */
export function Row({ shots, back, offset }: { shots: Shot[]; back?: boolean; offset: number }) {
  const loop = [...shots, ...shots]
  return (
    // No flex `gap`: the loop moves exactly half the row, and a gap makes the
    // two halves unequal by half a gap, so the row jumped a few pixels every
    // cycle (JD saw it as a glitch, 21 Dec 2026). A right margin on every card
    // keeps the halves identical, so the seam is invisible.
    <div className={`flex w-max will-change-transform ${back ? 'motion-safe:animate-drift-back' : 'motion-safe:animate-drift'}`}>
      {loop.map((s, i) => (
        <div
          key={`${s.src}-${i}`}
          className="relative mr-5 h-[300px] w-[150px] shrink-0 rounded-[1.4rem] border border-white/15 bg-device p-1.5 md:mr-7 md:h-[420px] md:w-[200px]"
        >
          <Image
            src={s.src}
            width={s.width}
            height={s.height}
            alt=""
            sizes="200px"
            priority={i < 4}
            className="h-full w-full rounded-[1.05rem] object-cover object-top"
          />
          <span
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-background shadow-pass-ring motion-safe:animate-passmark motion-reduce:hidden"
            style={{ animationDelay: `${(((i % shots.length) * 1.1 + offset) % 6).toFixed(1)}s` }}
          >
            <Check className="h-5 w-5" strokeWidth={3} aria-hidden />
          </span>
        </div>
      ))}
    </div>
  )
}

export function ShowcaseWall() {
  return (
    <section className="relative isolate overflow-x-clip bg-background pt-20" aria-labelledby="showcase-title">
      {/* ⚠️ Clipped both ways for the same reason as ShowcaseTeaser: Safari
          counts the tilted, sliding rows' edges in the page height. */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-x-[-30%] top-10 flex flex-col gap-5 [transform:perspective(1400px)_rotateX(20deg)_rotateZ(-8deg)] md:inset-x-[-15%] md:gap-7"
        >
          <Row shots={WALL_A} offset={0} />
          <Row shots={WALL_B} back offset={2.7} />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/85 to-background md:bg-gradient-to-r md:from-background md:via-background/90 md:to-background/10"
      />

      <div className="container-custom flex min-h-[calc(100*var(--svh)-80px)] flex-col justify-center py-16 md:py-24">
        <div className="max-w-xl">
          <p className="text-base font-medium text-neon-purple">JAK Showcase</p>
          <h1 id="showcase-title" className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Show the real software. Keep every customer private.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            JAK Showcase turns your real, running app into screenshots anyone can see. Every customer becomes a
            believable fake, in your app’s own fonts and layout.
          </p>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 [&>div]:flex [&>div]:flex-col-reverse [&>div]:justify-end">
            <div>
              <dt className="text-sm text-white/55">screens, all passed</dt>
              <dd className="text-4xl font-bold md:text-5xl">32</dd>
            </div>
            <div>
              <dt className="text-sm text-white/55">production apps</dt>
              <dd className="text-4xl font-bold md:text-5xl">2</dd>
            </div>
            <div>
              <dt className="text-sm text-white/55">real names</dt>
              <dd className="text-4xl font-bold text-emerald-300 md:text-5xl">0</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple">
              Book a demo
            </Link>
            <a href="#how-it-works" className="btn-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-purple">
              See how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
