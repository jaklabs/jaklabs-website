import { Hero, Services, Industries, WhyMe, CTA, ProductStrip } from '@/components/sections'

/**
 * ⚠️ SERVICES SITS ABOVE INDUSTRIES, AND THE ORDER IS THE POINT.
 *
 * It ran Hero → Industries → Services until 2026-10-15, which put the offers
 * and the prices — the thing a visitor came to find — in the third section,
 * behind a full-screen hero and a whole section about who else I work with.
 * Industries is reassurance; Services is the answer. A reader in a Facebook
 * group put it plainly: "if I have to scroll more than 3-4 times to get what
 * I'm looking for you've already lost me."
 *
 * The CTA stays last of the selling sections, and ProductStrip stays below it —
 * see ProductStrip for why that placement is deliberate rather than leftover.
 *
 * ⚠️ `WhyChooseUs` was REMOVED 2026-10-15, JD's call, to cut mobile height — it
 * was 1,312px, 1.54 phone screens. Two things went with it and only one of them
 * should ever come back:
 *
 *   GONE AND GOOD RIDDANCE: a stat block reading "5x Average ROI" and "30% Cost
 *   Reduction". Both were template inventions with nothing behind them — there
 *   are no clients to average — and they were LIVE. /work already carries a note
 *   about killing the same class there ("150+ Projects Delivered", "98% Client
 *   Satisfaction"); the homepage pair was missed. Nothing goes in a stat slot on
 *   this site that is not registered in content-engine/facts.toml.
 *
 *   WORTH RE-HOMING: four trust lines that are the most differentiated copy the
 *   site had — one senior engineer not a PM and three juniors; I did it to
 *   myself first (Haslett runs on a CRM I wrote); published pricing; and I will
 *   tell you to buy nothing. ✅ RE-HOMED — they are the body of `WhyMe`, and its
 *   comment says to drop a whole item rather than trim a sentence.
 *
 * ⚠️ THE HEIGHT BUDGET IS THE CONSTRAINT THIS PAGE IS ACTUALLY DESIGNED UNDER,
 * AND IT IS NOT SLACK. `npm run check:mobile` fails the build over 7,200px at
 * 393x852. The page measures 7,137px — 63px of headroom, which is about ONE
 * line of body copy at mobile width. (It was 7,082px when the rebuild landed on
 * 7 Dec 2026; adding one sentence to a single Services blurb cost 55px of it,
 * which is the scale this budget operates at.)
 *
 * So: ADDING A SECTION HERE MEANS REMOVING ONE. Three sections' worth of
 * padding had to come down from py-20 to py-12 just to fit the rebuild, and the
 * check went red at 7,499px on the first pass with no copy added anywhere —
 * only prettier spacing. If you add anything to this page, run check:mobile
 * before you decide whether you like it.
 */
export default function Home() {
    return (
        <>
            <Hero />
            <Services />
            <Industries />
            <WhyMe />
            <CTA />
            <ProductStrip />
        </>
    )
}
