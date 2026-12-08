import { BUILD_RANGE } from '@/lib/pricing'

/**
 * The four reasons to pick one engineer over an agency, sitting just above the
 * booking CTA — the last thing read before the ask.
 *
 * WHY THIS IS A COMPACT BLOCK AND NOT THE OLD SECTION
 *
 * These four lines were the body of `WhyChooseUs`, removed on 2026-10-15 because
 * it was 1,312px — 1.54 phone screens — on a page that measured 9 screens. The
 * copy was never the problem; the packaging was. It carried a full-height
 * two-column layout, an animated stat block and 64px gaps to say four things.
 * Same words here, a fraction of the height.
 *
 * ⚠️ THE COPY IS VERBATIM FROM THE ORIGINAL AND SHOULD STAY THAT WAY. It is the
 * most differentiated writing on the site and the only place the site says out
 * loud that it will talk you out of a purchase. If this block ever needs to be
 * shorter, drop a WHOLE item rather than trimming the sentences — the specifics
 * ("$2,500 and $10,000", "not a project manager and three juniors") are what
 * make it worth reading, and a trimmed version is indistinguishable from every
 * agency's boilerplate.
 *
 * ⚠️ WHAT MUST NOT COME BACK WITH IT: the old section also carried a stat block
 * reading "5x Average ROI" and "30% Cost Reduction". Both were template
 * inventions with nothing behind them — there are no clients to average — and
 * both were live until they were deleted. Nothing goes in a stat slot on this
 * site unless it is registered in content-engine/facts.toml.
 *
 * ⚠️ THE ICONS ARE GONE AND THEY WERE THE PROBLEM WITH THIS BLOCK (7 Dec 2026).
 * It carried Target / Rocket / Shield / HeartHandshake in neon-purple tiles. A
 * rocket beside "I did it to myself first" and a handshake beside "I will tell
 * you to buy nothing" are not wrong by a little — they say the opposite of the
 * sentence they sit next to. The same fault was diagnosed in Services (a
 * megaphone on an AI reliability audit): these are stock slots filled by shape,
 * and the strongest copy on the site was the worst place for them. Numbers
 * carry the same scanning job and cannot contradict the text.
 */

const reasons = [
    {
        title: 'One senior engineer',
        description: 'Not a project manager and three juniors. The person you talk to is the person writing the code. Ask anyone else you are considering who is actually building it.',
    },
    {
        title: 'I did it to myself first',
        description: 'Haslett Handyman runs on a CRM I wrote — email in, tickets created, jobs scheduled, invoices out. I will show you the real system, not a slide about it.',
    },
    {
        title: 'Published pricing',
        description: `Most builds land within ${BUILD_RANGE}. It is on the blog, in public, so you do not spend three calls finding out.`,
    },
    {
        title: 'I will tell you to buy nothing',
        description: 'If your problem is a reminder and a template, you do not need a platform. Software should be the last resort, not the first. I have said this more than once.',
    },
]

export function WhyMe() {
    return (
        <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#07070b] py-12 md:py-28">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[14%] bottom-[-20%] h-[54rem] w-[54rem] rounded-full opacity-50"
                style={{
                    background:
                        'radial-gradient(closest-side, rgba(124,58,237,0.17), transparent 72%)',
                }}
            />

            <div className="container-custom relative z-10">
                <div className="max-w-2xl">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                        Why me
                    </span>
                    <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.9rem] lg:leading-[1.08]">
                        Why me, and not an agency
                    </h2>
                </div>

                <dl className="mt-9 grid gap-x-12 gap-y-7 sm:grid-cols-2 md:mt-12 md:gap-y-9">
                    {reasons.map((r, i) => (
                        <div key={r.title} className="border-t border-white/[0.09] pt-5">
                            <div className="flex items-baseline gap-3">
                                <span
                                    aria-hidden="true"
                                    className="font-mono text-[11px] tracking-[0.12em] text-primary/70"
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <dt className="font-heading text-lg font-semibold leading-snug text-white sm:text-xl">
                                    {r.title}
                                </dt>
                            </div>
                            <dd className="mt-2.5 text-sm leading-relaxed text-white/55 sm:text-[0.95rem]">
                                {r.description}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
