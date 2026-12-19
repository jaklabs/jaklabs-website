import { INDUSTRIES, ALSO_SERVED } from '@/lib/industries'
import { IndustriesPipeline, type PipelineIndustry } from './IndustriesPipeline'

/**
 * Home page: "Built for Service Businesses".
 *
 * ⚠️ THIS IS A SERVER COMPONENT ON PURPOSE, AND THE CLIENT HALF GETS A SUBSET.
 * lib/industries.ts carries FAQs, product copy and an import of offers.ts. The
 * animated half only needs a name, a one-line "who this is", three build
 * titles and the proof line, so that is all that crosses into the browser
 * bundle. Importing the whole module into a 'use client' file is how the rate
 * card leaked on 13 Dec (see lib/pricing.test.ts).
 *
 * ⚠️ DRIVEN BY THE SAME LIST AS /industries, NOT BY HAND-WRITTEN CARDS. The
 * section it replaces (until 2026-12-19) listed Legal, Restaurants and
 * Automotive as industries I work with, while the hub deliberately lists those
 * as tier 3, "I work here too", with no page, because there is no case study or
 * offer behind them. A home page claiming more than the hub it links to is the
 * flattering-version drift lib/industries.ts warns about. Tiers 1 and 2 get a
 * pipeline; tier 3 is one honest line underneath.
 */
export function Industries() {
    const items: PipelineIndustry[] = INDUSTRIES
        .filter((i) => i.tier === 1 || i.tier === 2)
        .sort((a, b) => a.tier - b.tier)
        .map((i) => ({
            slug: i.slug,
            name: i.name,
            includes: i.includes,
            tier: i.tier as 1 | 2,
            proof: i.proof,
            builds: i.builds.slice(0, 3).map((b) => ({ title: b.title, detail: b.detail })),
        }))

    return <IndustriesPipeline items={items} also={ALSO_SERVED} />
}
