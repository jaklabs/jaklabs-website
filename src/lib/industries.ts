// Aliased: this file already exports its own `OFFERS` (per-industry offer links,
// a different concept). Renaming either one would churn every importer.
import { OFFERS as PRICES } from './offers'
import type { ProductKey } from './products'

// `From $6,000` reads wrong mid-sentence ("start at From $6,000"), so the bare
// figure is derived once here rather than stripped at four call sites.
/**
 * The industry taxonomy, as the website tells it.
 *
 * Mirrors jaklabs-crm/backend/src/shared/industries.js — the `key` values must
 * match that file exactly, because a client filed under HOME_TRADES in the CRM
 * and shown under a different name here is two systems disagreeing about the
 * same business.
 *
 * WHY THE WEBSITE HAS THIS AT ALL
 *
 * The categories are a marketing decision before they are a filing decision.
 * Somebody looking for this work does not search "operational software" — they
 * search "scheduling software for plumbers" or "how do I stop no-shows at my
 * med spa". A category earns a page when there is a distinct search behind it
 * and something true to say. That is the same test as the CRM's, which is why
 * one list serves both.
 *
 * WHAT `tier` MEANS, AND WHY IT GOVERNS THE PAGES
 *
 *   1  PROVEN   — a real system shipped, and a case study that exists
 *   2  ACTIVE   — an offer built and a target list, but no case study yet
 *   3  COVERAGE — exists so the CRM taxonomy is exhaustive. No page.
 *
 * Only tiers 1 and 2 get a page. A tier-3 page would have to either say nothing
 * or imply experience that has not happened, and thin pages that exist to catch
 * a keyword are exactly what a search engine has spent a decade learning to
 * discount. They are listed on the hub as "also work here", which is true.
 */

export type Tier = 1 | 2 | 3

export interface Industry {
  key: string
  slug: string
  name: string
  /** Used as the <h1> and the title tag. Written the way somebody searches. */
  headline: string
  /** What they actually do, so a visitor knows in one line if this is them. */
  includes: string
  /** The problem in their words. Never "digital transformation". */
  pain: string
  /** Three things I build for this industry, most valuable first. */
  builds: { title: string; detail: string }[]
  /** What is true, or null. Never a placeholder. */
  proof: string | null
  /** Which productised offer fits. Drives the CTA. */
  offer: 'audit' | 'sprint' | 'ops' | null
  /**
   * Things I have already built that fit this industry, with the reason THIS
   * industry should care. Two or three; never a full catalogue.
   *
   * ⚠️ `why` IS THE INDUSTRY-SPECIFIC HALF AND NOTHING ELSE. What the product
   * is, and — more importantly — where it actually stands, lives once in
   * lib/products.ts. A status rewritten per page is a status that turns into
   * the flattering version on the page nobody re-reads: "no live tenant"
   * becomes "live", "founding shops early 2027" becomes "available now".
   */
  products: { key: ProductKey; why: string }[]
  tier: Tier
  /** GEO work: question-shaped, answered directly. Retrieval pulls these. */
  faq: { q: string; a: string }[]
}

export const INDUSTRIES: Industry[] = [
  {
    key: 'HOME_TRADES',
    slug: 'home-and-trade-services',
    name: 'Home & Trade Services',
    headline: 'Software for home service and trade businesses',
    includes:
      'Plumbing, electrical, HVAC, roofing, landscaping, cleaning, remodeling, pest control, '
      + 'restoration and the trades around them — and especially the companies that invoice '
      + 'several of those in the same month.',
    pain:
      'The software you pay for describes one of the four things you actually invoice, and '
      + 'everything else lives in a spreadsheet beside it. Or there is no system at all: quotes '
      + 'live in the owner’s head, jobs live in a group chat, and invoices go out when somebody '
      + 'remembers. Either way it depends on one person being available.',
    builds: [
      {
        title: 'Work comes in without you',
        detail:
          'Email, form and phone enquiries become tickets automatically, with the job details '
          + 'already attached. Nothing sits in an inbox waiting for someone to notice it.',
      },
      {
        title: 'The work your software has no name for',
        detail:
          'A property manager’s work-order email read and turned into a scheduled job. A mow or '
          + 'maintenance season billed as a weekly ledger rather than a hundred one-off jobs. A '
          + 'quote routed to a second owner for approval. A crew work list with every price '
          + 'stripped out. This is the half that is not on anybody’s price list.',
      },
      {
        title: 'Invoicing and getting paid',
        detail:
          'Invoices raised from completed work rather than from memory, contractor payouts '
          + 'calculated, and a straight answer to "what am I owed" without asking anyone.',
      },
    ],
    proof:
      'I run Haslett Handyman on software I wrote: $285K invoiced, 3,648 transactions '
      + 'auto-categorised, and about 140 hours of admin taken out of my week.',
    products: [
      {
        key: 'opsPlatform',
        why:
          'This is the system in the proof above — the one my own trades company runs on every '
          + 'day. If what you want is that rather than something designed from scratch, you can '
          + 'acquire the codebase and I deploy it on your own infrastructure.',
      },
      {
        key: 'ballast',
        why:
          'The same shape sold as a product instead of a build, and priced per shop rather than '
          + 'per technician — so hiring a third tech does not raise the bill. Founding shops go in '
          + 'early 2027.',
      },
      {
        key: 'payments',
        why:
          'A card on the job and on the invoice, with the fee invoiced monthly instead of skimmed '
          + 'off each payment. That matters when a deposit and a final bill have to reconcile '
          + 'against the same job.',
      },
    ],
    offer: 'ops',
    tier: 1,
    faq: [
      {
        q: 'Do I need to replace the software I already use?',
        a: 'Usually not, and that is the point. Most trade businesses have one tool that works — '
          + 'often the accounting or the invoicing — and three that do not. Keep what works and I '
          + 'build the half it has no name for: the work orders arriving by email, the recurring '
          + 'billing, the approvals, the crew lists. A migration you did not need is the fastest '
          + 'way to lose a month, and you have already paid for the part that works.',
      },
      {
        q: 'How is this different from ServiceTitan or Jobber?',
        a: 'Those are good products, and they are built one trade at a time — a product page and '
          + 'a rate card per trade. If you invoice one trade, one of them probably fits you '
          + 'better than anything I would build, and I will say so. If you invoice four, the '
          + 'product describes about a quarter of your business and the rest is in a spreadsheet '
          + 'next to it. That gap is what I build.',
      },
      {
        q: 'What does it cost?',
        a: 'A one-time price for a fixed scope, quoted after I have seen the work. The free '
          + 'Operations Audit comes first and is genuinely free — half an hour, no obligation '
          + '— and it is how both of us find out whether there is enough value here to be '
          + 'worth doing before either of us commits. If there is not, I will say so.',
      },
    ],
  },
  {
    key: 'HEALTH_WELLNESS',
    slug: 'health-wellness-and-beauty',
    name: 'Health, Wellness & Beauty',
    headline: 'Software for med spas, clinics and wellness businesses',
    includes:
      'Med spas, wellness centres, dental and chiropractic practices, physical therapy, salons, '
      + 'gyms and telehealth providers.',
    pain:
      'The phone is the booking system. No-shows are absorbed rather than prevented, intake '
      + 'happens on paper at the front desk, and nobody can say which client is due back.',
    builds: [
      {
        title: 'Booking that works on a phone',
        detail:
          'Most enquiries arrive on a mobile. If booking means calling during business hours, '
          + 'the ones who will not call are simply lost — and they never tell you.',
      },
      {
        title: 'Intake and records before they arrive',
        detail:
          'Forms completed ahead of the appointment, stored properly, and attached to the client '
          + 'rather than to a clipboard. Built HIPAA-aware, because for this industry that is not '
          + 'optional.',
      },
      {
        title: 'Recall, memberships and packages',
        detail:
          'Knowing who is due back and telling them, automatically. Package and membership '
          + 'balances that are correct without anyone maintaining a spreadsheet.',
      },
    ],
    proof:
      'I audited 456 Michigan wellness websites — a third could not be tapped to call from a '
      + 'phone. I have also designed and built a HIPAA multi-tenant clinical platform end to end, '
      + 'with tenant isolation enforced in the database.',
    products: [
      {
        key: 'websiteAudit',
        why:
          'I audited 456 Michigan business sites and 154 of them had no tappable phone number on '
          + 'a phone. This runs the same seven checks on yours in about a minute, free, and tells '
          + 'you which one is costing you calls.',
      },
      {
        key: 'telehealth',
        why:
          'If what you need is remote visits, intake and notes rather than a booking tweak, the '
          + 'platform already exists — I built and own it, there is no live tenant on it yet, and '
          + 'the architecture is HIPAA-ready. A BAA is signed before any patient data moves, every '
          + 'time.',
      },
      {
        key: 'payments',
        why:
          'A deposit taken at booking is the usual answer to a no-show problem, and a fee '
          + 'invoiced monthly rather than deducted keeps the deposit arithmetic something you can '
          + 'explain to a client at the desk.',
      },
    ],
    offer: 'ops',
    tier: 1,
    faq: [
      {
        q: 'Is what you build HIPAA compliant?',
        a: 'I build to HIPAA requirements — encryption in transit and at rest, access controls, '
          + 'audit logging, and data isolation enforced at the database rather than in application '
          + 'code. Compliance is a property of your whole operation and not of software alone, so '
          + 'I will tell you plainly which parts the system covers and which remain yours.',
      },
      {
        q: 'We already have a booking platform. Is that enough?',
        a: 'Often the booking is the one part that works and the gap is everywhere else — intake '
          + 'still on paper, recall not happening, memberships tracked by hand. The free audit '
          + 'tells you which of those is actually costing you money before you buy anything.',
      },
      {
        q: 'What is the fastest thing worth fixing?',
        a: 'Whether your phone number is tappable on a mobile, and whether someone can book '
          + 'without calling. Those two take days, not weeks, and on a third of the sites I '
          + 'audited they were the entire problem.',
      },
    ],
  },
  {
    key: 'FINANCIAL_INSURANCE',
    slug: 'financial-and-insurance',
    name: 'Financial & Insurance Services',
    headline: 'AI document processing for insurance, accounting and lending',
    includes:
      'Insurance agencies, bookkeeping and accounting firms, tax practices, mortgage brokers, '
      + 'title companies, medical billing and lenders.',
    pain:
      'Somewhere in your office a person opens each policy, receipt, claim or application, reads '
      + 'it, and types the same six fields into a system. All day.',
    builds: [
      {
        title: 'Documents in, structured data out',
        detail:
          'The boring internal tool, not a website chatbot: a document arrives, the fields come '
          + 'out, and anything the system is unsure about goes to a human review queue instead of '
          + 'being guessed.',
      },
      {
        title: 'Evaluation gates before anything goes live',
        detail:
          'Tested against your real documents, with a measured accuracy figure, before it touches '
          + 'a live workflow. An AI feature nobody can evaluate is a liability in a regulated '
          + 'business.',
      },
      {
        title: 'A client portal that reduces the phone calls',
        detail:
          'Where clients upload, check status and get documents themselves — which is where most '
          + 'of the interruptions come from.',
      },
    ],
    proof: null,
    products: [
      {
        key: 'quarry',
        why:
          'Marketing in a regulated industry is where a good tactic becomes a complaint. Quarry '
          + 'classifies each one green, yellow or red with the citation that says why — and it '
          + 'never guesses: unknown resolves to yellow, never to green.',
      },
      {
        key: 'websiteAudit',
        why:
          'The seven things a prospect on a phone hits before they ever read your copy. Free, no '
          + 'signup, and it names the specific line to change rather than giving you a score.',
      },
    ],
    offer: 'sprint',
    tier: 2,
    faq: [
      {
        q: 'How much document volume makes this worth it?',
        a: 'Roughly a hundred documents a month is where the maths starts to work. Below that, '
          + 'the build costs more than the time it saves and you should not buy it — I would '
          + 'rather tell you that on the call than take the engagement.',
      },
      {
        q: 'Is it safe to put client financial data through an AI model?',
        a: 'It depends entirely on how it is built, which is why the review queue and the '
          + 'evaluation gates matter more than the model. I will walk you through exactly where '
          + 'data goes, what is retained and what is not, before you decide anything.',
      },
      {
        q: 'What does an LLM Integration Sprint cost and how long is it?',
        a: 'Two to four weeks, and a one-time price quoted once I have seen the workflow. One '
          + 'production-ready feature, end to end, deployed and documented — scoped to a single '
          + 'workflow so the timeline is honest. The free Operations Audit is where the number '
          + 'comes from.',
      },
    ],
  },
  {
    key: 'REAL_ESTATE_PROPERTY',
    slug: 'real-estate-and-property',
    name: 'Real Estate & Property',
    headline: 'Software for property managers and real estate businesses',
    includes:
      'Property management companies, brokerages, HOAs, appraisers, home inspectors and '
      + 'development.',
    pain:
      'Maintenance requests arrive by text, leases live in a shared drive nobody has indexed, and '
      + 'owner reports get rebuilt by hand every month.',
    builds: [
      {
        title: 'Maintenance intake that becomes a work order',
        detail:
          'A tenant reports a problem once, in a way that produces a scheduled job with the '
          + 'details attached — rather than a text message somebody has to remember to act on.',
      },
      {
        title: 'Lease and document extraction',
        detail:
          'Key dates, rents, escalations and clauses pulled out of the documents you already have, '
          + 'so the renewal that matters is not the one nobody noticed.',
      },
      {
        title: 'Owner and tenant portals',
        detail:
          'Statements and status that people can look at themselves, which is most of what the '
          + 'phone calls are about.',
      },
    ],
    proof: null,
    products: [
      {
        key: 'quarry',
        why:
          'Referral and co-marketing arrangements in property are exactly where the rules bite. '
          + 'Quarry gives you the colour and the citation before the campaign runs, which is the '
          + 'only time it is useful.',
      },
      {
        key: 'websiteAudit',
        why:
          'Most property searches start on a phone and end at a listing page that will not load '
          + 'or will not dial. Seven checks, free, in about a minute.',
      },
    ],
    offer: 'sprint',
    tier: 2,
    faq: [
      {
        q: 'We use AppFolio or Buildium. Does that rule this out?',
        a: 'No. Most of what I build for property managers sits alongside the platform and fills '
          + 'the gaps it leaves — usually intake, document extraction and owner reporting. '
          + 'Replacing a working platform is rarely the right call.',
      },
      {
        q: 'How many units before this makes sense?',
        a: 'It is about how much of the work is reading and re-keying rather than door count. A '
          + '200-unit manager with a clean platform may need nothing; an 80-unit manager doing '
          + 'owner statements by hand every month has an obvious build.',
      },
    ],
  },
  {
    key: 'STAFFING_WORKFORCE',
    slug: 'staffing-and-recruiting',
    name: 'Staffing & Workforce',
    headline: 'AI screening and automation for staffing and recruiting firms',
    includes: 'Staffing agencies, recruiters, PEOs, training providers and employment services.',
    pain:
      'Every open role means a human skimming a stack of CVs, and the good candidate is the one '
      + 'nobody got to in time.',
    builds: [
      {
        title: 'Structured screening against the actual requirement',
        detail:
          'CVs parsed and matched to the role, ranked with the reasoning shown, so a recruiter '
          + 'starts from a shortlist and a rationale rather than an inbox.',
      },
      {
        title: 'Intake that captures the requirement properly',
        detail:
          'Most bad placements start with a vague brief. Structured intake makes the requirement '
          + 'explicit before anyone starts searching.',
      },
      {
        title: 'Placement and margin reporting',
        detail:
          'Time-to-fill, fill rate and margin per placement, without anybody maintaining the '
          + 'spreadsheet that currently answers those questions.',
      },
    ],
    proof: null,
    products: [
      {
        key: 'quarry',
        why:
          'Outbound to candidates and to clients is the whole motion, and the rules differ per '
          + 'channel. Quarry says which tactics are safe to run and cites the rule, so the answer '
          + 'survives being questioned.',
      },
      {
        key: 'hoodDev',
        why:
          'If you place technical people, how someone actually works is a different signal from a '
          + 'CV. Hood Dev assesses it across nine measured leaks with the evidence cited.',
      },
      {
        key: 'websiteAudit',
        why:
          'Candidates apply from a phone. Seven checks on the page they land on, free.',
      },
    ],
    offer: 'sprint',
    tier: 2,
    faq: [
      {
        q: 'Does AI screening introduce bias or legal risk?',
        a: 'It can, and that is exactly why the design matters. Screening should rank against '
          + 'stated job requirements with the reasoning visible and a human making every decision '
          + '— never an automatic reject. I build it that way and will not build it the other way.',
      },
      {
        q: 'Will it work with our ATS?',
        a: 'Generally yes — most of these builds read from and write back to the ATS you already '
          + 'have rather than replacing it. If your ATS has no usable API I will find that out in '
          + 'the scoping call, before you have spent anything.',
      },
    ],
  },
  {
    key: 'LOGISTICS_FIELD_OPS',
    slug: 'logistics-and-field-operations',
    name: 'Logistics & Field Operations',
    headline: 'Automation for freight, logistics and field service operations',
    includes:
      'Freight brokers, trucking, couriers, moving companies, waste, equipment rental and fleet '
      + 'operations.',
    pain:
      'Bills of lading and carrier invoices get keyed twice, exceptions are handled by whoever '
      + 'happens to see the email, and nobody can say what a lane actually earned.',
    builds: [
      {
        title: 'Document processing for BOLs and carrier invoices',
        detail:
          'Rate confirmations, bills of lading and invoices read once, reconciled automatically, '
          + 'and flagged when they disagree — which is the case that costs money.',
      },
      {
        title: 'Dispatch and status visibility',
        detail:
          'One place showing what is moving and what is stuck, instead of a phone call to find out.',
      },
      {
        title: 'Margin by lane and by customer',
        detail:
          'The number that tells you which business to take more of, which almost nobody at this '
          + 'size can currently produce.',
      },
    ],
    proof: null,
    products: [
      {
        key: 'opsPlatform',
        why:
          'An owner console and a crew mobile app, already running a live company — dispatch, job '
          + 'state and the paperwork that proves the work, without a radio and a clipboard between '
          + 'them.',
      },
      {
        key: 'ballast',
        why:
          'The productised version, priced per operation rather than per driver or per tech. '
          + 'Founding shops go in early 2027.',
      },
      {
        key: 'payments',
        why:
          'Payment at the point of delivery or on the invoice afterwards, with the fee invoiced '
          + 'monthly rather than deducted from each one.',
      },
    ],
    offer: 'sprint',
    tier: 2,
    faq: [
      {
        q: 'Our TMS already does some of this. Where does a build fit?',
        a: 'Usually in the gaps between systems — reconciliation, exception handling and '
          + 'reporting that spans the TMS and the accounting. Those seams are where the manual '
          + 'work actually lives.',
      },
    ],
  },
  {
    key: 'TECHNOLOGY_AI',
    slug: 'technology-and-ai-products',
    name: 'Technology & AI Products',
    headline: 'AI reliability audits and embedded engineering for software teams',
    includes: 'Software companies, SaaS products, AI startups and technical agencies.',
    pain:
      'You shipped an AI feature and have no way to answer "is it right?" beyond spot-checking '
      + 'it. Nobody wants to be the one who finds out from a customer.',
    builds: [
      {
        title: 'An evaluation harness for what you already shipped',
        detail:
          'Your prompts, your retrieval and your failure modes reviewed, with an eval-harness '
          + 'design and a prioritised fix list. Fixed price, about a week, no retainer after it.',
      },
      {
        title: 'The reliability layer underneath the feature',
        detail:
          'Retrieval gates and checks that catch a wrong answer before a user sees it — the layer '
          + 'I built for a HIPAA platform where a wrong answer reaching a patient was not '
          + 'survivable.',
      },
      {
        title: 'A forward-deployed engineer for your messiest customer',
        detail:
          'I embed with your team, learn the customer\'s domain, and ship the integration that '
          + 'makes your product work in their world.',
      },
    ],
    proof:
      'A public multi-tenant platform reference with the isolation tests that enforce it, and a '
      + 'public unauthenticated endpoint with 36 tests covering its SSRF boundary.',
    products: [
      {
        key: 'aura',
        why:
          'Grades your repositories out of 100 across four measurable dimensions, entirely '
          + 'offline — your source never leaves the machine, and you can verify that rather than '
          + 'take my word.',
      },
      {
        key: 'nen',
        why:
          'Reads a repository and tells you which of six categories your team writes like, citing '
          + 'what it read. Useful before you hire into a codebase you did not write.',
      },
      {
        key: 'quarry',
        why:
          'If you sell a growth tool, or run growth yourself, the classifier is the part worth '
          + 'stealing: deterministic, cited, and it never calls a model to decide.',
      },
    ],
    offer: 'audit',
    tier: 2,
    faq: [
      {
        q: 'What does the AI Reliability Audit actually deliver?',
        a: 'A review of your prompts, retrieval and failure modes, an eval-harness design you can '
          + 'implement, and a prioritised fix list — in about a week, for a fixed one-time price '
          + 'agreed before I start. No retainer and no commitment past it.',
      },
      {
        q: 'We have engineers. Why bring in someone else?',
        a: 'Usually because they are busy shipping features and evaluation is the thing that '
          + 'never gets prioritised until something goes wrong. An outside week spent solely on '
          + '"how would we know if this were wrong" is cheap next to finding out from a customer.',
      },
      {
        q: 'Do you take embedded or forward-deployed contracts?',
        a: 'Yes — that is the work I most want. There is a page about exactly how I approach it '
          + 'at /engineering, including the public code and three production bugs worth reading.',
      },
    ],
  },
]

/** Everything the CRM can file a client under that has no page here. True, and worth saying. */
export const ALSO_SERVED = [
  'Professional & Legal Services',
  'Automotive',
  'Retail, Food & Hospitality',
  'Manufacturing, Supply & B2B',
  'Education & Childcare',
  'Nonprofit, Faith & Community',
  'Public Sector & Utilities',
]

// ⚠️ NO `price` FIELD, AND ITS ABSENCE IS THE GUARD. JD took prices off the
// site on 2026-12-13; dropping the field means a page that tries to render one
// is a type error, not a line nobody notices. See lib/pricing.ts.
export const OFFERS = {
  audit: { name: PRICES.aiReliability.title, href: '/services#ai-reliability' },
  sprint: { name: PRICES.llmSprint.title, href: '/services#llm-sprint' },
  ops: { name: PRICES.opsAutomation.title, href: '/services#ops-automation' },
} as const

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug)
export const industrySlugs = () => INDUSTRIES.map((i) => i.slug)
