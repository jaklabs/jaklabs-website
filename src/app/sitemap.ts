import { GUIDES } from '@/lib/guides'
import type { MetadataRoute } from 'next'
import { getBlogPosts } from '@/lib/blog-data'
import { industrySlugs } from '@/lib/industries'
import { citySlugs } from '@/lib/ai-smb-cities'

/**
 * The sitemap, with blog posts in it.
 *
 * There wasn't one. For a site whose whole strategy is being found, a sitemap is
 * the cheapest possible win: it tells a crawler what exists and when it last
 * changed, instead of leaving it to discover pages by following links.
 *
 * Regenerated on the same cadence as the blog, so a post published today is
 * listed today rather than at the next deploy.
 */
export const revalidate = 300

const BASE = 'https://jaklabs.io'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages. Priority is a hint, not a ranking lever — the home page and
  // the service pages are what convert, so they lead.
  const pages = ([
    { url: BASE, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/services`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/about`, changeFrequency: 'monthly', priority: 0.6 },
    // The two outbound links to live builds are the whole point of this page,
    // and a page missing from the sitemap is one a crawler reaches late or not
    // at all — which would waste the links it carries.
    { url: `${BASE}/work`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    // The audit tool is the highest-intent page on the site.
    { url: `${BASE}/website-audit`, changeFrequency: 'monthly', priority: 0.95 },
    // The one page that publishes prices (JD, 2026-12-25) — what an assistant cites
    // when asked what managed AI costs.
    { url: `${BASE}/managed-ai`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.9 },
    // The free tool. Linkable on its own merits, which is what earns the
    // inbound — the agency pages convert, this one gets shared.
    { url: `${BASE}/aura`, changeFrequency: 'monthly', priority: 0.8 },
    // The second free tool. Same job as /aura — it is the thing that gets
    // shared, and the page exists so it can be found from here at all.
    { url: `${BASE}/nen`, changeFrequency: 'monthly', priority: 0.8 },
    // The industry pages are the SEO/GEO surface: one page per category the
    // CRM can file a client under, written the way that buyer searches.
    { url: `${BASE}/industries`, changeFrequency: 'monthly', priority: 0.8 },
    // A different audience entirely — linked, but not competing with the
    // local-business pages for the same searches.
    { url: `${BASE}/engineering`, changeFrequency: 'monthly', priority: 0.7 },
    // The commercial framing of the same case: part-time, month-to-month.
    { url: `${BASE}/fractional`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/jakstack`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/connect-ai`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ai-booking`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/operations-software`, changeFrequency: 'monthly', priority: 0.8 },
    // Linked from every footer; Claude's connector directory requires both.
    { url: `${BASE}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/connect-ai/jobber`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/connect-ai/housecall-pro`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/connect-ai/servicetitan`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/connect-ai/gohighlevel`, changeFrequency: 'monthly', priority: 0.7 },
    ...GUIDES.map((g) => ({ url: `${BASE}/connect-ai/guides/${g.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${BASE}/showcase`, changeFrequency: 'monthly', priority: 0.7 },
    // The school. A different audience again — developers, not buyers — and the
    // only route from this site to hood.jaklabs.io.
    { url: `${BASE}/hood-dev`, changeFrequency: 'monthly', priority: 0.7 },
    // The trading journal. A third audience — traders — and the only route from
    // this site to verdikt.jaklabs.io.
    { url: `${BASE}/verdikt`, changeFrequency: 'monthly', priority: 0.7 },
    // The Haslett codebase offered as an acquirable asset. A fourth audience —
    // multi-shop operators — and the highest-value page on the site per visit.
    { url: `${BASE}/ops-platform`, changeFrequency: 'monthly', priority: 0.8 },
    // The telehealth platform, for licence or acquisition. Built and owned, no
    // operator yet — the page states that rather than implying otherwise.
    { url: `${BASE}/telehealth`, changeFrequency: 'monthly', priority: 0.8 },
    // Quarry — the growth-compliance engine. Early access; the register is still
    // private pending the attorney sign-off, and the page says so.
    { url: `${BASE}/quarry`, changeFrequency: 'monthly', priority: 0.8 },
    // Ballast — the service-business platform. Ranked above the other product
    // pages because it is the only one with an active sales motion: it is
    // recruiting founding shops, so being found matters more here than on a
    // page describing something already built.
    { url: `${BASE}/ballast`, changeFrequency: 'monthly', priority: 0.85 },
    // The AI-for-small-business pillar. Ranked with the active sales motions
    // rather than the product pages: it is the page the city pages all point
    // back to, so a crawler that reaches it early finds five more by following
    // links rather than by waiting for the sitemap to be re-read.
    { url: `${BASE}/ai-for-small-business`, changeFrequency: 'monthly', priority: 0.9 },
  ] as const).map((p) => ({ ...p, lastModified: new Date() }))

  // A blog API outage must not produce a sitemap missing every post — better to
  // ship the static pages than to fail the route entirely. getBlogPosts already
  // returns [] rather than throwing.
  const posts = await getBlogPosts()

  return [
    ...pages,
    // Generated from the same list the pages are, so a new industry cannot be
    // added to the site and left out of the sitemap.
    ...industrySlugs().map((slug) => ({
      url: `${BASE}/industries/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    // Generated from the city list, for the same reason the industries are:
    // a city added to the data and left out of the sitemap is a page nobody
    // asked for and nobody finds. These are the pages whose whole job is being
    // found for a local search, so being missing here costs more than elsewhere.
    ...citySlugs().map((slug) => ({
      url: `${BASE}/ai-for-small-business/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: post.updatedAt ? new Date(post.updatedAt) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
