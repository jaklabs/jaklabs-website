import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Github } from 'lucide-react'

/**
 * ⚠️ WHAT WAS REMOVED HERE, AND THE ONE THING THAT WAS NOT (8 Dec 2026).
 *
 * ⚠️⚠️ THE TWO PHOTOGRAPHS OF JD STAY, AND THIS NOTE EXISTS BECAUSE I ALMOST
 * DELETED THEM. `about-hero.jpg` and `founder-standing.jpg` look like stock
 * photography at a glance and are not — they are JD, from the same shoot the
 * homepage lanyard badge is cropped out of (same shirt, same trail, same
 * person). On a one-person agency's About page a real photograph of the one
 * person is the most valuable asset on the page. Do not swap them for
 * something that "looks more professional".
 *
 * `working-laptop.jpg` WAS generic stock — anonymous hands on a keyboard
 * beside a coffee cup, alt text "Working at JAKLabs" — and is gone. The test
 * is not "is it a photo", it is "is it this business". One photograph of the
 * actual person beats three of nobody.
 *
 * Also removed:
 *   - A full-width scroll-linked marquee reading "Achieve Business Growth",
 *     two lines sliding in opposite directions off scroll position. Same
 *     pattern cut from the homepage and /services; a reader called it "a page
 *     scroll of doom".
 *   - A logo plate that scaled 0.5 -> 1 and faded in on scroll, inside an
 *     80px violet glow. The wordmark is in the navbar on every page.
 *   - Decorative `glowColor` shadows on the value and artifact cards. These
 *     were the LAST place the deleted neon palette survived, written as raw
 *     rgba(255,45,146) / rgba(0,255,255) / rgba(0,136,255) — invisible to a
 *     token sweep, which is why a sweep is not a proof.
 *   - Stock icons on the four values: Target, Lightbulb, Users, Award. Chosen
 *     by vibe; numbers say the same thing and cannot contradict the text.
 *   - 39 framer-motion references. This is a server component again.
 *
 * ⚠️ THE COPY AND EVERY FIGURE ARE UNCHANGED. `values`, `milestones`,
 * `artifacts`, the four engineering figures and all the prose came across
 * verbatim. The comment on `milestones` records that an earlier version of
 * this page claimed a 100th project, a team of specialists, an enterprise
 * partnership and clients worldwide — none of which had happened. On a page
 * whose only job is to make a stranger trust you, that is the most expensive
 * possible thing to be caught in. Nothing goes in here that is not checkable.
 *
 * ⚠️ The telehealth platform is BUILT AND OWNED with NO LIVE CLIENT and is
 * described that way on purpose. Never word it as a client engagement.
 */

/* ⚠️ NO `metadata` EXPORT HERE ON PURPOSE. It lives in about/layout.tsx, which
   also carries the canonical URL and the OpenGraph/Twitter tags via social().
   A page-level export WINS over the layout's, so adding a plain title+description
   here would silently drop the canonical and every OG tag — the page would still
   build, still render, and just stop sharing properly. */

const FIGURES = [
    { figure: '$216K', label: 'invoiced through software I wrote and operate' },
    { figure: '3,235', label: 'transactions categorised without anyone touching them' },
    { figure: '~140 hrs', label: 'of admin taken out of my own week' },
    { figure: '1', label: 'engineer — start to production, including the infrastructure' },
]

const values = [
    {
        title: 'Results First',
        description: 'If it does not save you time or make you money, I will say so rather than build it.',
    },
    {
        title: 'Plain answers',
        description: 'Published pricing, honest scope, and "you do not need this" when that is the answer.',
    },
    {
        title: 'One person',
        description: 'The person you talk to is the person building it. Nothing gets handed to a junior.',
    },
    {
        title: 'Built it myself first',
        description: 'My own service business runs on software I wrote. I would not sell you something I would not run.',
    },
]

// Everything here is true and checkable. The previous version claimed a 100th
// project delivery, a team of specialists, an enterprise partnership and clients
// worldwide — none of which had happened. On a page whose only job is to make a
// stranger trust you, an invented track record is the most expensive possible
// thing to be caught in.
const milestones = [
    { year: 'The problem', title: 'Running a service business', description: 'I run Haslett Handyman. Quotes lived in my head, jobs lived in a group chat, and invoices went out when I remembered. Nothing was broken exactly — it just all depended on me being available.' },
    { year: 'The build', title: 'I wrote the software I needed', description: 'Email comes in, a ticket is created, the job gets scheduled, the invoice goes out. I can see what I am owed without asking anyone. I built it because I needed it, not because I planned to sell it.' },
    { year: 'The proof', title: 'It runs without me', description: 'The business operates on that system today. That is the entire pitch and the reason I can show you a working thing rather than a slide about one.' },
    { year: 'Now', title: 'Building it for other people', description: 'Same three problems, different trades — getting work in, running the work, getting paid. Mostly local businesses around Lansing and mid-Michigan, where I can come and see the place.' },
]

// The engineering half of the page. Every figure below is checkable — the repos
// are public and the Haslett numbers come out of the system that produced them.
// The telehealth platform is BUILT AND OWNED and has no live client; it is
// described that way here deliberately and must never be worded otherwise.
const artifacts = [
    {
        title: 'Multi-tenant clinical platform',
        summary:
            'Many separately branded clinics on one system, patient data isolated by PostgreSQL row-level security rather than by application code, and a swappable clinical-network adapter. 95 TypeScript source files, 29 test files, 36 migrations, four subdomains from one deployment.',
        note: 'Designed and built solo. I own it; it has no live client.',
        href: 'https://github.com/jaklabs/telehealth-platform-reference',
        linkLabel: 'Architecture reference',
    },
    {
        title: 'A public endpoint that fetches arbitrary URLs',
        summary:
            'The free website audit on this site runs headless Chromium in Lambda against any address a stranger types in. That is an SSRF liability unless the boundary is real: link-local metadata, private ranges, credentials in the URL and non-HTTP schemes are all refused. 36 tests cover that boundary, run against the deployed endpoint rather than a local mock.',
        note: 'Security judgement on an unauthenticated endpoint.',
        href: '/website-audit',
        linkLabel: 'Try the audit',
    },
    {
        title: 'An end-to-end prospecting pipeline',
        summary:
            'Places API to enrichment to headless audit to scoring to CRM, with idempotent writes, a do-not-contact gate and the compliance rules encoded in the scorer rather than left to whoever runs it. It is how I find my own clients, which is the point — I build tools for myself first.',
        note: 'Ranking runs in code. No model call, so the result is reproducible.',
        href: 'https://github.com/jaklabs/web-browse',
        linkLabel: 'One piece of it, public',
    },
]

export default function AboutPage() {
    return (
        <>
            {/* ---- Hero. Copy left, the real photograph right — the same asymmetry as
                   the homepage. It was a full-bleed background at opacity-40 first, and
                   that was wrong for the reason the photo is here at all: JD sat behind
                   the headline, dimmed to texture. If the argument is "this is a real
                   person you will actually talk to", the person has to be legible. ---- */}
            <section className="relative overflow-hidden bg-[#07070b]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[12%] -top-[28%] h-[60rem] w-[60rem] rounded-full opacity-[0.5]"
                    style={{
                        background:
                            'radial-gradient(closest-side, rgba(124,58,237,0.26), rgba(124,58,237,0.08) 55%, transparent 78%)',
                    }}
                />
                <div className="container-custom relative z-10">
                    <div className="grid items-center gap-10 pb-14 pt-20 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:pb-24 md:pt-32">
                        <div className="max-w-xl">
                            <span className="eyebrow">About</span>
                            <h1 className="mt-4 font-heading text-[2.6rem] font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                                I build the systems a business{' '}
                                <span className="text-primary">actually runs on</span>
                            </h1>
                            <p className="mt-6 text-base leading-relaxed text-white/60 sm:text-lg">
                                One engineer. I write production software for local service businesses,
                                and I embed with companies that need someone who can learn a
                                customer&apos;s world fast and ship into it.
                            </p>
                        </div>

                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.08] md:aspect-[5/4]">
                            <Image
                                src="/images/about-hero.jpg"
                                alt="JD Kemp"
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 45vw"
                                className="object-cover object-[38%_32%]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#07070b]/55 via-transparent to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ---- Who ---- */}
            <section className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-24">
                <div className="container-custom">
                    <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-white/[0.08]">
                            <Image
                                src="/images/founder-standing.jpg"
                                alt="JD Kemp, founder of JAK Labs"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 33vw"
                            />
                        </div>

                        <div>
                            <span className="eyebrow">JD Kemp</span>
                            <h2 className="heading-lg mt-4">Engineer, and the owner of a business that runs on this</h2>
                            <p className="mt-3 text-sm font-medium text-primary">
                                Engineer · Owner, Haslett Handyman
                            </p>
                            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/60">
                                <p>
                                    I build production software, and I run a home-services business that
                                    depends on it. Those are not two careers. The second is why I am any
                                    good at the first.
                                </p>
                                <p>
                                    Most people who build software for service businesses have never quoted
                                    a job, chased an invoice, or lost a customer to a booking form that did
                                    not work. I have done all three, this year, with my own money on the
                                    line. It changes what you build.
                                </p>
                                <p>
                                    I work alone on purpose. The person you talk to is the person writing
                                    the code, and nothing gets handed to a junior.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---- How it started ---- */}
            <section className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-24">
                <div className="container-custom">
                    <div className="max-w-2xl">
                        <span className="eyebrow">How this started</span>
                        <h2 className="heading-lg mt-4">It started with my own business, not a business plan</h2>
                    </div>
                    <ol className="mt-10 grid gap-px bg-white/[0.07] md:grid-cols-2">
                        {milestones.map((m, i) => (
                            <li key={m.title} className="bg-[#0a0a10] p-6 sm:p-7">
                                <div className="flex items-baseline gap-3">
                                    <span aria-hidden="true" className="index-num">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className="text-sm font-medium text-primary">{m.year}</span>
                                </div>
                                <h3 className="mt-3 font-heading text-lg font-semibold text-white">
                                    {m.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-white/55">
                                    {m.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ---- Why ---- */}
            <section className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-24">
                <div className="container-custom">
                    <div className="max-w-3xl">
                        <span className="eyebrow">Why I do this</span>
                        <h2 className="heading-lg mt-4">
                            Software priced for someone bigger is why most of them run on memory
                        </h2>
                        <div className="mt-6 space-y-4 text-base leading-relaxed text-white/60 sm:text-lg">
                            <p>
                                Every local service business deserves software that fits how it
                                actually works, not a platform it has to bend around. Most of them are
                                running on spreadsheets and memory because the alternative was priced
                                for someone bigger.
                            </p>
                            <p>
                                That is the gap I build into. Not a website — the operational software
                                behind it: how work comes in, how it gets scheduled, and how you get
                                paid without chasing anyone.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---- Values ---- */}
            <section className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-24">
                <div className="container-custom">
                    <div className="max-w-2xl">
                        <span className="eyebrow">How I work</span>
                        <h2 className="heading-lg mt-4">What I refuse to fake</h2>
                    </div>
                    <dl className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                        {values.map((v, i) => (
                            <div key={v.title} className="border-t border-white/[0.09] pt-5">
                                <div className="flex items-baseline gap-3">
                                    <span aria-hidden="true" className="index-num">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <dt className="font-heading text-lg font-semibold text-white">
                                        {v.title}
                                    </dt>
                                </div>
                                <dd className="mt-2.5 text-sm leading-relaxed text-white/55">
                                    {v.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ---- Forward-deployed engineering — the second audience.
                   A local owner reads this as credibility and moves on. An engineering
                   lead evaluating me for an embedded contract reads it as the whole
                   pitch, which is why it names the artifacts and links to the code. ---- */}
            <section className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-24">
                <div className="container-custom">
                    <div className="max-w-3xl">
                        <span className="eyebrow">The other half of the work</span>
                        <h2 className="heading-lg mt-4">Forward-deployed engineering</h2>
                        <div className="mt-6 space-y-4 text-base leading-relaxed text-white/60">
                            <p className="text-lg text-white/75 sm:text-xl">
                                I embed with a company, learn the customer&apos;s business fast, and ship
                                the production system that makes the product work in their world.
                            </p>
                            <p>
                                Every other engineer up for that work has never run a business. I have.
                                So when an AI company sells into trades, home services or clinics,{' '}
                                <span className="text-white">
                                    I do not need to learn the customer — I am the customer, and I can
                                    build.
                                </span>
                            </p>
                            <p>
                                The breadth is the job: their auth, their database, their frontend, their
                                deploy, and someone&apos;s spreadsheet. Undocumented APIs and data that
                                arrives wrong are the work, not an obstacle to it.
                            </p>
                        </div>
                    </div>

                    {/* Proof, not adjectives. */}
                    <dl className="mt-10 grid grid-cols-2 gap-px bg-white/[0.07] lg:grid-cols-4">
                        {FIGURES.map((s) => (
                            <div key={s.figure} className="bg-[#0a0a10] p-5 sm:p-6">
                                <dd className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                    {s.figure}
                                </dd>
                                <dt className="mt-2 text-xs leading-snug text-white/40 sm:text-sm">
                                    {s.label}
                                </dt>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-10 grid gap-px bg-white/[0.07] md:grid-cols-3">
                        {artifacts.map((a, i) => (
                            <article key={a.title} className="flex flex-col bg-[#0a0a10] p-6">
                                <span aria-hidden="true" className="index-num">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <h3 className="mt-3 font-heading text-lg font-semibold leading-snug text-white">
                                    {a.title}
                                </h3>
                                <p className="mt-3 flex-grow text-sm leading-relaxed text-white/55">
                                    {a.summary}
                                </p>
                                <p className="mt-4 border-l border-primary/40 pl-3 text-xs italic text-white/40">
                                    {a.note}
                                </p>
                                <Link
                                    href={a.href}
                                    className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-light"
                                    {...(a.href.startsWith('http')
                                        ? { target: '_blank', rel: 'noopener noreferrer' }
                                        : {})}
                                >
                                    {a.linkLabel}
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                </Link>
                            </article>
                        ))}
                    </div>

                    <div className="mt-10 max-w-3xl border-t border-white/[0.07] pt-8">
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
                            What I work in
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
                            TypeScript and Python · React and React Native · AWS — Lambda, DynamoDB,
                            Postgres/RDS, Cognito, SES, CloudFront · Terraform and CDK · Claude and the
                            evaluation layer that decides whether its answer is good enough to show
                            anyone.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Link href="/contact" className="btn-primary">
                                Talk about an engagement
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href="https://github.com/jaklabs"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary"
                            >
                                <Github className="h-4 w-4" />
                                Read the code
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---- The ask ---- */}
            <section className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-20">
                <div className="container-custom">
                    <div className="max-w-2xl">
                        <span className="eyebrow">Next step</span>
                        <h2 className="heading-lg mt-4">Start with the free Operations Audit</h2>
                        <p className="standfirst mt-5">
                            Thirty minutes, no charge. I will show you how I can help — or tell you
                            honestly that you do not need me.
                        </p>
                        <Link href="/contact" className="btn-primary mt-8">
                            Book the audit
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}
