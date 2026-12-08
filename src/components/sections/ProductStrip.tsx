import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

/**
 * The two JAK Labs products, as one compact strip at the foot of the homepage.
 *
 * WHY A STRIP AND NOT TWO SECTIONS
 *
 * This replaced `ProductSpotlight` + `HoodDev` + `Verdikt` on 2026-10-15: a
 * mirrored pair of full-height sections, Hood Dev left and Verdikt right. The
 * mirroring was a real idea — two peers alternating so neither reads as the main
 * event — and it cost about two phone screens to express. Feedback from a reader
 * in a Facebook group was that the mobile site is "a page scroll of doom" and
 * that he would have left before finding what he came for. The products are the
 * part of the page with the least claim on a local business owner's attention,
 * so they are where the height came from. The full versions live at /hood-dev
 * and /verdikt, which is where an interested reader was always going to end up.
 *
 * ⚠️ PLACEMENT IS STILL BELOW THE CTA, AND THAT IS STILL DELIBERATE. The
 * homepage has one job — convert a local business owner — and these speak to a
 * developer and a trader respectively. Above the booking CTA they would
 * interrupt the buying path with an offer the reader cannot use. Below it they
 * cost the primary conversion nothing.
 *
 * ⚠️ EVERY FIGURE HERE IS CHECKED, AND NO ROW GOES IN WITHOUT CHECKING IT IN THE
 * SOURCE REPO. A homepage is the highest-traffic surface on the site and the
 * easiest place for a number nobody re-derived to become permanent.
 *
 *   Hood Dev  7 phases · 9 leaks · 23 modules .. ~/claude-server/hood-dev
 *             (ASSESSMENT-ENGINE.md, content/modules/README.md)
 *   Verdikt   12 connectors · 30-trade gate ... ~/claude-server/verdikt
 *             (brokers/connectors/, edge-engine/constants.ts)
 *
 * ⚠️ VERDIKT'S LINE CARRIES A REGULATORY CONSTRAINT AND COMPRESSION IS EXACTLY
 * WHERE IT GETS LOST. Nothing may imply that keeping a journal makes anyone
 * profitable, or that trading more is progress — the product's own two standing
 * rules. That is why "no signals, no recommendations" and the 30-trade gate are
 * both on the strip rather than left behind on /verdikt: they are the sentences
 * that keep the rest of it safe to say.
 *
 * ⚠️ THE SPEC PILLS AND THE ICON TILES ARE GONE (7 Dec 2026), AND ONE OF THOSE
 * CHANGES IS SUBSTANTIVE. Seven rounded pills across two cards made every spec
 * the same weight, which is the fault the Services grid had: it put "Free for 90
 * days" and "No verdict under 30 closed trades" in identical chrome, and the
 * second one is a COMPLIANCE SENTENCE, not a feature bullet. Set as prose with
 * the gate last, it reads as the constraint it is. The icon tiles also carried
 * `accent-cyan`, which was the only cyan left on the homepage after the hero
 * rebuild cut the palette to violet and white.
 *
 * ⚠️ `audience` WAS DECLARED AND NEVER RENDERED. "for developers" / "for
 * traders" is the single most useful thing on this strip for a local business
 * owner, because it tells them in three words that neither product is for them.
 * It is now the first thing in each panel.
 */

const products = [
    {
        name: 'Hood Dev',
        tagline: 'software is a trade',
        audience: 'for developers',
        blurb: 'A school that assesses how you actually work before it teaches you anything.',
        specs: ['7-phase Teardown', '9 leaks scored with evidence', '23 modules', 'Free for 90 days'],
        href: '/hood-dev',
        linkLabel: 'How the Teardown works',
    },
    {
        name: 'Verdikt',
        tagline: 'the journal traders actually keep',
        audience: 'for traders',
        blurb: 'A record-keeping and educational tool. No signals, no alerts, no recommendations.',
        specs: ['12 read-only connectors', 'Free to start', 'No verdict under 30 closed trades'],
        href: '/verdikt',
        linkLabel: 'How the edge engine works',
    },
]

export function ProductStrip() {
    return (
        <section className="border-t border-white/[0.06] bg-[#07070b] py-12 md:py-20">
            <div className="container-custom">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/35">
                    Also from JAK Labs
                </h2>

                <div className="mt-7 grid gap-px overflow-hidden rounded-xl bg-white/[0.07] md:grid-cols-2">
                    {products.map((p) => (
                        <Link
                            key={p.name}
                            href={p.href}
                            className="group bg-[#0a0a10] p-5 transition-colors hover:bg-[#0d0c15] sm:p-6"
                        >
                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary/80">
                                {p.audience}
                            </span>

                            <div className="mt-3 flex items-baseline gap-2.5">
                                <h3 className="font-heading text-xl font-bold tracking-tight text-white transition-colors group-hover:text-primary-light">
                                    {p.name}
                                </h3>
                                <span className="text-sm text-white/40">{p.tagline}</span>
                            </div>

                            <p className="mt-2.5 text-sm leading-relaxed text-white/55">{p.blurb}</p>

                            {/* Prose, not pills — so the compliance line does not wear feature chrome. */}
                            <p className="mt-3 text-xs leading-relaxed text-white/35">
                                {p.specs.join(' · ')}
                            </p>

                            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-white/60 transition-colors group-hover:text-primary">
                                {p.linkLabel}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
