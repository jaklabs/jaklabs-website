// The ONLY prices jaklabs.io publishes: the managed-AI setup and monthly plans.
//
// ⚠️ WHY A SECOND PRICE FILE, WHEN lib/pricing.ts SAYS "DO NOT WRITE A PRICE
// ANYWHERE ELSE". pricing.ts holds the figures JD quotes ON THE CALL and is
// banned from every page (JD, 2026-12-13). On 2026-12-25 JD chose to publish
// THESE six, for the managed-AI offer ("publish the prices, option 1"), so an
// AI assistant asked what JAK Labs costs has a real answer. Keeping them out
// of pricing.ts keeps that file's rule intact: nothing a page imports can ever
// reach the unpublished figures. Both price guards read this file:
//   - check-pricing.mjs counts it as a source of truth, so a figure typed into
//     a page is still a failure;
//   - check-no-published-prices.mjs lets exactly these figures through, and
//     only on /managed-ai. Anywhere else, or in a client chunk, they fail.
//
// ⚠️ AMOUNTS ARE NUMBERS, rendered by `usd()`. A reprice is one edit here; the
// page, the JSON-LD and both guards follow it.
//
// Source: Claude Doc "JAK Labs Managed AI: Offer and Pricing"
// (https://claude.ai/artifact/HEGxkiiyy35uHSRh3XUNLw). The client pays its own
// AI and app accounts; none of that passes through JAK Labs.

export interface PublishedPlan {
  id: string
  name: string
  cadence: 'one-time' | 'monthly'
  amount: number
  includes: string
}

export const MANAGED_AI_PUBLISHED_ON = '2026-12-25'

export const MANAGED_AI_SETUP: readonly PublishedPlan[] = [
  {
    id: 'setup-one', name: 'Setup: one workflow', cadence: 'one-time', amount: 2500,
    includes: 'One job mapped and automated, set up in your own Claude and app accounts, and your staff trained on it.',
  },
  {
    id: 'setup-three', name: 'Setup: two or three workflows', cadence: 'one-time', amount: 5000,
    includes: 'Two or three jobs mapped and automated, in your own accounts, with your staff trained on each.',
  },
  {
    id: 'setup-department', name: 'Setup: Department', cadence: 'one-time', amount: 7500,
    includes: 'A small agent team for the whole business: department agents, your goals, a weekly planner and a Monday brief.',
  },
]

export const MANAGED_AI_PLANS: readonly PublishedPlan[] = [
  {
    id: 'keep', name: 'Keep', cadence: 'monthly', amount: 750,
    includes: 'One setup kept healthy: I watch it run, fix it when a model or app changes, make two small changes a month, and send a one-page monthly report.',
  },
  {
    id: 'run', name: 'Run', cadence: 'monthly', amount: 2000,
    includes: 'Up to three agents or workflows, tuned weekly, with approvals routed to your phone. One new workflow a quarter and a monthly 30-minute review.',
  },
  {
    id: 'department', name: 'Department', cadence: 'monthly', amount: 4000,
    includes: 'The agent team for the whole business, run and tuned for you. One new workflow a month.',
  },
]

/** "$2,500". The only place a published amount becomes text. */
export const usd = (n: number): string => `$${n.toLocaleString('en-US')}`
