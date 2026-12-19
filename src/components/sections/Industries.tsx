import { INDUSTRIES, ALSO_SERVED } from '@/lib/industries'
import { IndustriesShowcase, type ShowcaseProof } from './IndustriesShowcase'

/**
 * Home page: "Built for Service Businesses".
 *
 * ⚠️ SERVER COMPONENT ON PURPOSE. lib/industries.ts imports offers.ts and holds
 * FAQs and product copy; the showcase needs only each industry's name, slug
 * and proof line. Proof is read from here rather than retyped in the client
 * component, so a figure on the home page is the same figure as on the
 * industry page — never a second copy that drifts.
 */
const SHOWN = ['home-and-trade-services', 'health-wellness-and-beauty', 'real-estate-and-property'] as const

export function Industries() {
    const proofs: ShowcaseProof[] = SHOWN.map((slug) => {
        const i = INDUSTRIES.find((x) => x.slug === slug)
        if (!i) throw new Error(`Industries showcase: no industry with slug "${slug}"`)
        return { slug: i.slug, name: i.name, proof: i.proof }
    })
    const others = INDUSTRIES.filter((i) => !SHOWN.includes(i.slug as (typeof SHOWN)[number]) && i.tier !== 3)
        .map((i) => ({ slug: i.slug, name: i.name }))

    return <IndustriesShowcase proofs={proofs} others={others} also={ALSO_SERVED} />
}
