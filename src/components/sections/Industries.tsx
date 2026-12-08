/**
 * ⚠️ THIS WAS A SCROLL-LINKED MARQUEE AND IT WAS THE SECTION A READER MEANT BY
 * "CRISS CROSSING VISUALS ... A PAGE SCROLL OF DOOM". Keeping the diagnosis,
 * because the thing that made it bad is the thing that made it feel designed.
 *
 * Two rows of cards slid in OPPOSITE directions off vertical scroll position
 * (`useTransform(scrollYProgress, [0, 1], [-400, 400])` and its mirror), each
 * row rendering the same four cards three times to fill the overflow — 24 DOM
 * nodes to convey eight words. Every card carried a two-stop gradient from a
 * set of eight, drawn across all four neon tokens, plus an icon tile that
 * rotated -10°/+10° on hover. Mobile got a SECOND, separate static grid,
 * so eight industries existed twice in the markup.
 *
 * What replaced it, and the rule each change came from:
 *   1. NOTHING MOVES UNLESS A PERSON MOVES IT. Scroll-linked parallax is the
 *      purest form of the template dialect — the page animating at a reader
 *      who is only trying to get past it. framer-motion is gone from this file
 *      entirely, which also makes it a server component again.
 *   2. ONE LAYOUT, not a desktop one and a mobile one. The eight industries
 *      are now declared once and read once, so a ninth is a one-line edit
 *      instead of two.
 *   3. THE ARGUMENT IS THE THREE PROBLEMS, NOT THE EIGHT LOGOS. The old
 *      section buried its own best sentence — "same three problems: getting
 *      work in, running it, getting paid" — in a 1-line standfirst under a
 *      marquee. It is now the structure of the section. The industries are the
 *      evidence that it generalises, which is a supporting role, so they are
 *      set as a list rather than as the main event.
 *
 * ⚠️ THE THREE PROBLEM BODIES ARE DRAWN FROM COPY ALREADY ON THIS PAGE (the
 * hero's "scheduling, quoting, invoicing and follow-up — the work that
 * currently lives in a group chat and your head"), not written fresh. They
 * describe the shape of the work; they do not claim a result. No figure goes in
 * this section at all — there is no per-industry client count to cite, and an
 * industry grid is a tempting place to imply one.
 *
 * ⚠️ AND THE SUB-HEADING SAYS "WHO IT IS BUILT FOR", NOT "WHO I WORK WITH".
 * The old section was titled "Industries I Work With" over eight industries,
 * which reads as eight industries of clients. There is one production client
 * (Haslett) plus a nonprofit. This is the same fabricated-credibility class as
 * the "150+ Projects Delivered" that had to be cut from /work and the "5x
 * Average ROI" cut from this page — a capability claim is true and does the
 * same job, so there is no reason to make the other one.
 */

/** Getting work in, running it, getting paid — stated as the structure, not as a standfirst. */
const PROBLEMS = [
    {
        n: '01',
        name: 'Getting work in',
        body: 'Enquiries, quotes and follow-up living in a group chat, a voicemail and somebody’s head.',
    },
    {
        n: '02',
        name: 'Running it',
        body: 'Scheduling, dispatch, and the work order that was agreed out loud and never written down.',
    },
    {
        n: '03',
        name: 'Getting paid',
        body: 'Invoicing the job while the details are still fresh, and chasing the ones that go quiet.',
    },
]

const INDUSTRIES = [
    { name: 'Real Estate', detail: 'Agents & brokers' },
    { name: 'Trades', detail: 'HVAC, plumbing, electric' },
    { name: 'Home Services', detail: 'Cleaning, landscaping' },
    { name: 'Professional', detail: 'Consulting, finance' },
    { name: 'Healthcare', detail: 'Clinics, wellness' },
    { name: 'Legal', detail: 'Law firms, attorneys' },
    { name: 'Automotive', detail: 'Dealers, auto shops' },
    { name: 'Restaurants', detail: 'Food & hospitality' },
]

export function Industries() {
    return (
        <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#07070b] py-10 md:py-28">
            <div className="container-custom">
                <div className="max-w-2xl">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                        Industries
                    </span>
                    <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.9rem] lg:leading-[1.08]">
                        Different trades, the same three problems
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-white/55 sm:text-lg">
                        The software changes shape for every business I build for. The problems it is
                        pointed at do not.
                    </p>
                </div>

                {/* ---- The argument: three problems, numbered ---- */}
                <ol className="mt-9 grid gap-px md:mt-12 overflow-hidden rounded-xl bg-white/[0.07] sm:grid-cols-3">
                    {PROBLEMS.map((p) => (
                        <li key={p.n} className="bg-[#0a0a10] p-3.5 sm:p-6">
                            <span className="font-mono text-[11px] tracking-[0.12em] text-primary/70">
                                {p.n}
                            </span>
                            <h3 className="mt-2.5 font-heading text-base font-semibold text-white sm:text-lg">
                                {p.name}
                            </h3>
                            <p className="mt-1.5 text-sm leading-snug text-white/50 sm:leading-relaxed">{p.body}</p>
                        </li>
                    ))}
                </ol>

                {/* ---- The evidence that it generalises, set as a list because that is its rank ---- */}
                <div className="mt-8 border-t border-white/[0.07] pt-7 md:mt-10 md:pt-8">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
                        Who it is built for
                    </h3>
                    <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-5">
                        {INDUSTRIES.map((i) => (
                            <li key={i.name} className="border-l border-white/[0.09] pl-3">
                                <span className="block text-sm font-semibold leading-tight text-white/90">
                                    {i.name}
                                </span>
                                <span className="mt-0.5 hidden text-xs leading-tight text-white/35 sm:block">
                                    {i.detail}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
