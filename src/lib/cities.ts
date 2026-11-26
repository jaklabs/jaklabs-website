/**
 * The city slugs, and the campaign code each city page hands to the contact form.
 *
 * ⚠️ DELIBERATELY TINY, AND SEPARATE FROM ai-smb-cities.ts, FOR TWO REASONS.
 *
 * 1. `campaign.ts` runs in the BROWSER — it is imported by the contact page and
 *    by the audit tool, both client components. It needs to know which codes are
 *    legitimate, and nothing else. If it imported the city data instead, every
 *    word of local copy for every city would ship in the bundle of two pages
 *    that never render any of it.
 *
 * 2. The code must not be written out twice. It appeared in the first draft of
 *    this work as a `campaign: 'AI_GRAND_RAPIDS'` field beside each city AND as
 *    an entry in the allowlist — two places, hand-kept in sync, which is the
 *    disease `business.ts` and `pricing.ts` were both written to cure. Deriving
 *    it from the slug means a new city cannot have a code that the allowlist
 *    rejects, because they are the same string computed the same way.
 *
 * `City.slug` in ai-smb-cities.ts is typed as `CitySlug`, so adding a city there
 * without adding it here is a type error rather than a page that renders and
 * then loses its attribution silently. `scripts/check-cities.mjs` asserts the
 * reverse direction too — a slug here with no city written for it.
 */

export const CITY_SLUGS = [
  'lansing',
  'detroit',
  'grand-rapids',
  'ann-arbor',
  'kalamazoo',
] as const

export type CitySlug = (typeof CITY_SLUGS)[number]

/**
 * The campaign code for a city page: `AI_GRAND_RAPIDS` for `grand-rapids`.
 *
 * Why a campaign code and not a new analytics property: there is no analytics on
 * this site at all — no GA4, no tag manager, nothing — and adding one is JD's
 * call, not a thing to slip into a page build. What already exists end to end is
 * this: `?c=CODE` is captured on arrival, carried in sessionStorage for the
 * visit, posted with the contact form, and written onto the CRM lead as
 * `campaign`, where `howIKnowThem` reads "campaign AI_DETROIT". So the question
 * "which city page produced this enquiry" is answerable today, in the system JD
 * actually reads, with no new third party and no change to a live Lambda.
 *
 * ⚠️ AND A SEPARATE `source` FIELD WOULD HAVE BEEN DISCARDED IN SILENCE. The
 * contact Lambda destructures exactly {name, email, phone, subject, message,
 * campaign} and is HAND-DEPLOYED outside the CDK app. An extra field posted
 * alongside would have been dropped on the floor while every page here claimed
 * to be tracking city attribution — a guard whose failure looks exactly like its
 * success. Reusing the field that already lands is the honest version.
 */
export const cityCampaign = (slug: string): string =>
  `AI_${slug.toUpperCase().replace(/-/g, '_')}`

/** Every legitimate city campaign code. The allowlist `campaign.ts` checks. */
export const cityCampaigns = (): string[] => CITY_SLUGS.map(cityCampaign)
