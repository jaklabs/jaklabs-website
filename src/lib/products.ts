// The JAK Labs product shelf, in ONE place, with each one's real status.
//
// WHY THIS EXISTS
//
// The industry pages recommend products, and a recommendation is a claim. The
// risk is not that a line is a lie when it is written — it is that "running a
// live company today" and "founding shops early 2027" and "built, no live
// tenant" are three different truths that all read as "available" once they are
// summarised on somebody else's page. Written out per industry, seven times,
// they drift into the flattering version within a month.
//
// So: one row per product, one `status` written as the narrowest true thing,
// and the industry pages pick products by key and say only WHY it fits them.
//
// ⚠️ `status` IS A CLAIM AND IT IS LOAD-BEARING. The fleet's standing rules are
// explicit about these three in particular:
//
//   - the telehealth platform is BUILT AND OWNED with NO LIVE TENANT, and is
//     never described as a client engagement. "HIPAA-ready" is the house word;
//     "HIPAA-compliant" must never appear as a claim about it.
//   - the payment service is on a TEST NETWORK. Nothing here may imply it is
//     taking live money, carrying volume, or has customers.
//   - Ballast has no paying shops. "Founding shops, early 2027" is the offer,
//     not a user count.
//
// Nothing here says "trusted by", counts customers, or averages a result. The
// only numbers are registered in jak-labs/content-engine/facts.toml.

export interface Product {
  name: string
  href: string
  /** The narrowest true description of where this thing actually is. */
  status: string
  /** What it is, in one line, in the product's own words. */
  line: string
}

export const PRODUCTS = {
  opsPlatform: {
    name: 'Ops Platform',
    href: '/ops-platform',
    status: 'Running a live company today',
    line: 'The owner console and crew app my own service business runs on. Acquire the codebase and I deploy it on your infrastructure.',
  },
  ballast: {
    name: 'Ballast',
    href: '/ballast',
    status: 'Founding shops, early 2027',
    line: 'Job management, invoicing and books priced per shop, not per technician.',
  },
  payments: {
    name: 'Ballast Payments',
    href: '/ballast#payments',
    status: 'On a test network, no live money yet',
    line: 'Take payment at a counter, on a job, at a desk or on an invoice. The fee is invoiced monthly and never deducted from the payment.',
  },
  telehealth: {
    name: 'Telehealth platform',
    href: '/telehealth',
    status: 'Built and owned, no live tenant',
    line: 'Multi-tenant, row-level tenant isolation, an LLM reliability layer and 608 passing tests. HIPAA-ready architecture.',
  },
  quarry: {
    name: 'Quarry',
    href: '/quarry',
    status: 'Free to run',
    line: 'Every marketing tactic classified green, yellow or red with the citation that says why — a deterministic classifier that never calls a model.',
  },
  websiteAudit: {
    name: 'Website check',
    href: '/website-audit',
    status: 'Free, no signup',
    line: 'Seven checks on your homepage, run the way a customer on a phone would see it.',
  },
  aura: {
    name: 'Aura',
    href: '/aura',
    status: 'Free, open source, offline',
    line: 'Reads your repositories offline and grades them out of 100. Your source never leaves your machine, and you can verify that.',
  },
  nen: {
    name: 'Nen',
    href: '/nen',
    status: 'Free, offline',
    line: 'Reads a repository and tells you which of six categories you write like, citing what it read.',
  },
  hoodDev: {
    name: 'Hood Dev',
    href: '/hood-dev',
    status: 'Free for 90 days from launch',
    line: 'A developer school that assesses how your team actually works — nine measured leaks, evidence cited — then builds the track around what it found.',
  },
} as const satisfies Record<string, Product>

export type ProductKey = keyof typeof PRODUCTS
