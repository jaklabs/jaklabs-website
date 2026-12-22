import { Hero, Services, Industries, SignedToPaid, WhyMe, CTA } from '@/components/sections'
import { UnredactStory } from '@/components/showcase/UnredactStory'
import { ShowcaseTeaser } from '@/components/showcase/ShowcaseTeaser'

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
 * The CTA stays last of the selling sections. Below it, since 21 Dec 2026, the
 * page ends on the Haslett apps ("Two apps, one job") and a JAK Showcase summary
 * linking to /showcase. They replaced ProductStrip ("Also from JAK Labs": Hood
 * Dev and Verdikt), which JD took off the home page while both are still being
 * built; its reasoning is in git at the commit that removed it.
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
 *   tell you to buy nothing. They are in git at the commit that removed this.
 */
export default function Home() {
    return (
        <>
            <Hero />
            <Services />
            <Industries />
            {/* JD, 21 Dec 2026: the flow prospects ask about most, shown on real
                screens, directly above the reasons to hire one engineer.
                ⚠️ JD WANTS BOTH THIS AND THE PINNED PHONE SHOWCASE ABOVE IT, ON
                PHONES TOO. Together they put the home page about 1,400px over
                check:mobile's 9,300px budget on a 393px phone, and JD said that
                is fine: "i dont care if it breaks our rule". Do not trade either
                one away for the budget without asking him. */}
            <SignedToPaid />
            <WhyMe />
            <CTA />
            {/* JD, 21 Dec 2026: the pinned JAK Showcase story ("From can't-show
                to ready-to-post") and a JAK Showcase summary end the page, in
                place of the "Also from JAK Labs" strip (Hood Dev and Verdikt are
                still being built; they stay in the Products menu). JD swapped the
                story in for "Two apps, one job", which stays on /showcase. */}
            <UnredactStory />
            <ShowcaseTeaser />
        </>
    )
}
