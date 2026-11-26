import { OFFERS as PRICES, BUILD_RANGE } from './pricing'

// `From $6,000` reads wrong mid-sentence, so the bare figure is derived once.
// Same trick as lib/industries.ts, for the same reason.
const OPS_FROM = PRICES.opsAutomation.price.replace('From ', '')

/**
 * "AI for small business" — the pillar page and the city pages under it.
 *
 * WHY THIS EXISTS NOW (the Research Desk note, 2026-11-26:
 * ~/vault/Research/Research Desk/2026-11-26 - OpenAI OpenWorks vs Anthropic's
 * small business programs.md)
 *
 * On 23 November 2026 OpenAI launched OpenWorks, which pays local partners to
 * give independent small businesses free in-person AI help plus a monthly
 * workshop, and hands each business a few months of ChatGPT Business. Anthropic
 * runs a parallel, unpaid version. Between them, two of the largest companies in
 * the world are now spending money to convince Main Street that AI is worth
 * having — and they are selling seats, not systems.
 *
 * That is the opening this page is written into. A workshop teaches an owner to
 * use a chat window. It does not leave anything running on Monday when the owner
 * is on a roof. The thing after the workshop is the thing I sell, and Haslett
 * Handyman is the proof I already own.
 *
 * OpenWorks launched in 20 cities and NONE is in Michigan.
 *
 * ── RULES THIS FILE IS WRITTEN UNDER ───────────────────────────────────────
 *
 * ⚠️ 1. EVERY FIGURE COMES FROM jaklabs-crm/web/public/facts.json. Nothing here
 *    carries a number that is not registered there, and `proofPoints` below
 *    names the fact id beside each one so a reader of this file can check it
 *    without trusting me. The homepage once shipped "5x Average ROI" and "30%
 *    Cost Reduction" — template inventions, with nothing behind them, live. That
 *    is the failure this rule exists for.
 *
 * ⚠️ 2. NEVER IMPLY AN AFFILIATION. The comparison section names OpenWorks and
 *    ChatGPT Business because a buyer comparing the two deserves a straight
 *    answer about the difference, and because an owner who just sat through a
 *    free workshop is exactly who this page is for. It uses no logo, claims no
 *    partnership, and `INDEPENDENCE` is rendered on the page itself rather than
 *    left to the reader to infer. There is an FAQ entry answering the question
 *    outright, because "is he one of those OpenAI people?" is the misreading
 *    that costs the most if it goes uncorrected.
 *
 * ⚠️ 3. THIRD-PARTY FACTS CARRY AN AS-OF DATE. What a competitor's programme
 *    offers is true on a date and not after it — see `OPENWORKS` below. A page
 *    describing somebody else's offer with no date is a page that becomes
 *    quietly wrong without anybody editing it.
 *
 * ⚠️ 4. THE "FOUR IN FIVE BUSINESSES DO NOT USE AI" FIGURE IS DELIBERATELY
 *    ABSENT. The reel that prompted this attributes it to Census surveys; the
 *    Research Desk could not confirm it and said so in its Unknowns. It is the
 *    single most quotable line available here and it is left out, because the
 *    one number on this page that nobody can source is the one that would be
 *    quoted back.
 *
 * ── AND WHY THE CITY PAGES ARE WRITTEN THE HARD WAY ────────────────────────
 *
 * ⚠️ Google's spam policy names near-identical location pages as DOORWAY pages
 *    and demotes them. Templating the layout is fine; templating the words is
 *    the thing being penalised. So each city below carries its own business mix,
 *    its own worked example, its own delivery promise and its own questions —
 *    and `scripts/check-cities.mjs` fails the build when two cities' prose
 *    converges, because "we will keep them distinct" is a promise with no
 *    observable and this fleet has been burned by those.
 *
 * ⚠️ MICHIGAN ONLY, AND THAT IS A DECISION RATHER THAN A FIRST INSTALMENT. The
 *    brief asked for the 20 OpenWorks cities too, served remotely. They are not
 *    here for two reasons: JD has not confirmed he will take remote clients, and
 *    I cannot write a true paragraph about the business mix of Fargo or Jackson,
 *    Mississippi without inventing it. Inventing it is how you get 20 doorway
 *    pages that read like a template and rank like one. `REMOTE_CANDIDATES` is
 *    the list, kept here so the decision is visible rather than lost.
 */

// ── The competitor facts, with the date they were true ─────────────────────
//
// Sourced from the Research Desk note named at the top of this file. Everything
// here was read on 26 Nov 2026 from openai.com/openworks and contemporaneous
// press; the stipend paid to partners is deliberately NOT published on this page
// because it is a partner-side number that tells a buyer nothing.
export const OPENWORKS = {
  asOf: 'November 2026',
  source: 'https://openai.com/openworks/',
  cityCount: 20,
  /** True on the as-of date: not one of the pilot cities is in Michigan. */
  michiganCities: 0,
}

/** Rendered on the page, not left to inference. See rule 2 above. */
export const INDEPENDENCE =
  'JAK Labs is independent and not affiliated with OpenAI or Anthropic.'

// ── Proof. Only what facts.json registers. ─────────────────────────────────
//
// `fact` is the id in jaklabs-crm/web/public/facts.json. The CRM flags a claim
// whose registered value has moved, so a figure shown here can be checked
// against the register rather than against memory.
export interface ProofPoint {
  value: string
  claim: string
  fact: string
}

export const PROOF: ProofPoint[] = [
  { value: '$216K', claim: 'invoiced through software I wrote and still operate', fact: 'haslett-invoiced' },
  { value: '$192K', claim: 'of that collected, with under $650 more than 30 days late', fact: 'haslett-collected' },
  { value: '253', claim: 'jobs carried end to end — completed, billed or paid', fact: 'haslett-jobs' },
  { value: '3,235', claim: 'transactions categorised without anyone touching them', fact: 'haslett-transactions' },
  { value: '~140 hours', claim: 'of admin taken out of my own week', fact: 'haslett-hours' },
  { value: 'one engineer', claim: 'start to production, including the infrastructure', fact: 'headcount' },
]

/**
 * The gap, from facts.json `ai-claim-gap`.
 *
 * 0.4% of trades businesses advertise AI against 37.5% of software companies.
 * It is the most useful number on this page: it says the competition in a trade
 * is not doing this, which is the actual argument for doing it now.
 */
export const CLAIM_GAP = {
  value: '0.4% versus 37.5%',
  claim:
    'how often a trades business advertises AI, against how often a software company does. '
    + 'From my own sweep of 2,407 businesses.',
  fact: 'ai-claim-gap',
}

// ── What the engagement actually is ────────────────────────────────────────

export interface Step {
  title: string
  detail: string
}

export const PROCESS: Step[] = [
  {
    title: 'A free half-hour, on your real numbers',
    detail:
      'You tell me what is slow, manual or getting dropped. I ask what happens between a '
      + 'customer calling and you getting paid. No slides, and "you do not need me for this" '
      + 'is a real possible answer — it is the one I give most often.',
  },
  {
    title: 'I pick the one job worth automating first',
    detail:
      'Not a transformation plan. The single most repetitive thing in your week, usually '
      + 'something a person is retyping out of an email. Starting small is how you find out '
      + 'whether this works on your business before you have spent much.',
  },
  {
    title: 'I build it into how you already work',
    detail:
      'Into the inbox, the phone, the spreadsheet or the software you already pay for — not a '
      + 'new app for your crew to ignore. If what you have works, I build around it. A '
      + 'migration you did not need is the fastest way to lose a month.',
  },
  {
    title: 'I sit with you while you use it',
    detail:
      'In your shop, at your counter, on the job. The failure mode of every AI training is an '
      + 'owner who was shown something once and went back to the old way on Tuesday, so the '
      + 'test is whether it still runs in the week after I leave.',
  },
  {
    title: 'Then monthly support, only if you want it',
    detail:
      'Things change — a supplier changes a form, you add a service, a model gets better. '
      + 'Support is optional, never bundled, and cancellable with notice. Plenty of builds need '
      + 'none and I would rather say so.',
  },
]

// ── Free workshop versus done-with-you build ───────────────────────────────
//
// ⚠️ This table has to be fair to be any use. An owner who got genuine value out
// of a free workshop and then reads a page sneering at it stops reading. The
// honest comparison is that they answer different questions, and the left-hand
// column is a GOOD first step that this page says so about in plain words.
export interface CompareRow {
  question: string
  workshop: string
  build: string
}

export const COMPARISON: CompareRow[] = [
  {
    question: 'What you get',
    workshop:
      'Training, and a licence. You and your staff learn to use a chat window, and you have '
      + 'seats to log into afterwards.',
    build:
      'Something that runs. A job that used to need a person doing it now happens without one, '
      + 'inside the tools you already use.',
  },
  {
    question: 'Who does the work afterwards',
    workshop: 'You do. The capability is yours, which is genuinely valuable — and it is still your time.',
    build: 'The system does, every day, whether or not anyone remembers it exists.',
  },
  {
    question: 'What happens when you get busy',
    workshop:
      'Most owners stop. A habit learned in a workshop is the first thing dropped in a hard '
      + 'week, and nothing tells you it was dropped.',
    build: 'It keeps running. That is the whole reason to build rather than to learn.',
  },
  {
    question: 'What it costs',
    workshop: `Nothing up front, then a monthly fee per seat once the free period ends.`,
    build:
      `The assessment is free. A build is a one-time price — most land within ${BUILD_RANGE} — `
      + 'and you own what I build.',
  },
  {
    question: 'Where to start',
    workshop:
      'If you have never used any of this, start here. Go to the free workshop. It is a good '
      + 'use of an afternoon and I will tell you that to your face.',
    build: 'When you already know AI could help and you want it actually doing a job, not demoing one.',
  },
]

// ── FAQ. Question-shaped, answered in the first sentence. ──────────────────
//
// This is GEO work as much as SEO: retrieval pulls passages, so the answer goes
// first and the reasoning second. FAQPage structured data makes it explicit.
export interface Faq {
  q: string
  a: string
}

export const FAQ: Faq[] = [
  {
    q: 'What does it cost?',
    a: `The assessment is free and stays free. A build is a one-time price — ${PRICES.opsAutomation.title} `
      + `work starts at ${OPS_FROM} and most of what I do lands within ${BUILD_RANGE} — and the `
      + `optional support afterwards is ${PRICES.support.price} a month, never bundled into the build. `
      + 'The reason the half-hour comes first is that I cannot tell you which of those you need '
      + 'until I know what happens between a customer calling you and you getting paid.',
  },
  {
    q: 'Do I need to be technical?',
    a: 'No, and if you were you would not need me. The whole job is that it works without you '
      + 'understanding how. I will explain what I built in plain words, because you should know '
      + 'what is running in your business — but you will never have to open a terminal, and '
      + 'nothing I build needs you to maintain it.',
  },
  {
    q: 'Should I be using ChatGPT or Claude?',
    a: 'Whichever one answers your question, and it matters far less than people selling either '
      + 'one would like. I build with Claude because that is what I know deepest, and I have '
      + 'built on top of other models where a client already paid for them. If you have seats '
      + 'you are already paying for, I would rather build on those than sell you new ones.',
  },
  {
    q: 'Are you an OpenWorks partner?',
    a: `No. ${INDEPENDENCE} I am a single engineer in the Lansing area who builds operations `
      + 'software, and I mention those programmes on this page only because a free workshop is '
      + 'a sensible first step and you should know the difference between it and what I do. If '
      + 'one of those programmes reaches your town, go.',
  },
  {
    q: 'What happens to my data?',
    a: 'It stays in your accounts, and I will tell you exactly where it goes before you decide '
      + 'anything. That means which service sees it, what is kept, what is not, and what is '
      + 'sent to a model at all — some of what I build never sends your data anywhere, because '
      + 'the job did not need a model. For anything involving health records there is a signed '
      + 'agreement before a single record moves, not after.',
  },
  {
    q: 'How long does it take?',
    a: `Two to four weeks for a first build, and the free half-hour can happen this week. `
      + 'The reason it is weeks rather than months is that I start with one job rather than '
      + 'your whole operation — if somebody is quoting you a six-month programme for a business '
      + 'with eleven employees, that is a reason to ask what they are actually building.',
  },
  {
    q: 'What if I already tried AI and it did not help?',
    a: 'That is the normal experience and it is usually not your fault. Almost everything sold '
      + 'as AI for small business is a chat window with your industry in the name — it answers '
      + 'questions, which is not the same as doing the job. The question I would ask is which '
      + 'task you hoped it would take off you, and whether anything was ever wired into the '
      + 'place that task actually happens.',
  },
]

/**
 * Target keywords. Kept in code, next to the words that have to earn them.
 *
 * ⚠️ These are a record of intent, not an instruction to stuff. Every phrase
 * here appears in this page's copy because the copy is about that thing, which
 * is the only version of this that works. CONTENT-STRATEGY.md carries the same
 * list for whoever is reading the strategy rather than the source.
 */
export const KEYWORDS = [
  'ai for small business',
  'ai consultant for small business',
  'ai setup for small business',
  'ai automation for small business',
  'small business ai help michigan',
  'ai for restaurants',
  'ai for contractors',
  'ai for small manufacturers',
  'done with you ai',
  'ai workshop alternative',
]
