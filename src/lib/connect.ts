/**
 * The facts behind /connect-ai, in one place so the page, its FAQ and its
 * structured data cannot disagree.
 *
 * ⚠️ CHECKED 25 Dec 2026 against Jobber Academy ("Jobber MCP: AI assistants",
 * 25 Nov 2026) and Claude's Jobber connector listing, Housecall Pro's API overview
 * and pricing page, ServiceTitan's API terms, integration-paths article and
 * developer-portal guide, and its Pantheon 2026 press release (no AI connector or
 * MCP announced: Max, Atlas and Homh only); ServiceTitan Integrations confirmed the
 * customer-owned app route by email, 25 Dec 2026 (case 05000545). HighLevel: its MCP
 * docs (marketplace.gohighlevel.com/docs/other/mcp) and help articles 155000005741
 * (MCP), 48001060529 (API by plan), 155000005678 (premium workflow actions),
 * 155000005429 (Jobber sync), 48001153903 (QuickBooks sync), 48001239140 (missed-call
 * text back). Notes: ~/Claude Files/JAK Labs/research_notes/HighLevel workflows page/. These change. Re-check the source before
 * editing a line, and move CHECKED with it.
 *
 * ⚠️ Every example conversation stays inside what that platform allows: Jobber's
 * connector reads records and adds clients, properties and requests (it cannot
 * create jobs or invoices or change the schedule; Jobber says it drafts quotes,
 * but Claude's listing shows no quote tool, so no example creates one); the Housecall Pro example assumes a connection built
 * on its API, which is MAX-plan only; the ServiceTitan example is a custom app
 * registered under that company's own account (The Works or Enterprise Plus); the
 * HighLevel example runs on HighLevel's own MCP server, one sub-account at a time. Names in the examples are invented, and the page says so.
 */

export const CHECKED = '25 December 2026'

export type Ability = { label: string; ok: boolean }

export type Platform = {
  id: 'jobber' | 'housecall-pro' | 'servicetitan' | 'gohighlevel'
  name: string
  route: string
  demoNote: string
  chat: { who: 'owner' | 'assistant'; text: string }[]
  today: string
  abilities: Ability[] | null
  limits: string
  mine: string
}

export const PLATFORMS: Platform[] = [
  {
    id: 'jobber',
    name: 'Jobber',
    route: 'Jobber’s own connector, set up around your rules',
    demoNote: 'Example on Jobber’s official connector. Names are invented.',
    chat: [
      { who: 'owner', text: 'Which quotes have been sitting unapproved for more than a week?' },
      {
        who: 'assistant',
        text: 'Three. Deck repair for Dana Whitfield, 9 days. Gutter guards at the Okafor house, 12 days. Bathroom fan for Marcus Lee, 8 days.',
      },
      { who: 'owner', text: 'The Okafors want two more gutters done like last spring. Log it.' },
      {
        who: 'assistant',
        text: 'Done. It is in Jobber as a new request for the Okafor house, with last spring’s job noted. Quote it when you are ready.',
      },
    ],
    today:
      'An official connector for Claude and ChatGPT since late 2026. An owner or admin on the Core plan or higher can switch it on.',
    abilities: [
      { label: 'Look up clients, requests, quotes, jobs and invoices', ok: true },
      { label: 'Add clients, properties and requests', ok: true },
      { label: 'Create jobs', ok: false },
      { label: 'Create invoices', ok: false },
      { label: 'Change the schedule', ok: false },
    ],
    limits:
      'The connector stops at clients and requests. Jobs, invoices and the schedule stay manual. Jobber says it can also draft quotes, but Claude’s version did not list that in December 2026.',
    mine:
      'I set the connector up around how you quote and follow up. Where it stops, I build a private integration for your account on Jobber’s developer API, as far as that API allows.',
  },
  {
    id: 'housecall-pro',
    name: 'Housecall Pro',
    route: 'A connection I build on Housecall Pro’s API',
    demoNote: 'Example on a connection built on Housecall Pro’s API (MAX plan). Names are invented.',
    chat: [
      { who: 'owner', text: 'Which invoices are more than 30 days past due?' },
      {
        who: 'assistant',
        text: 'Two. The water heater install for Priya Shah, 41 days. The fence repair for Tom Becker, 33 days.',
      },
      { who: 'owner', text: 'Write a friendly reminder for each. I’ll send them.' },
      {
        who: 'assistant',
        text: 'Here are both, each with the invoice date and the amount owed. Nothing has been sent.',
      },
    ],
    today: 'No official AI connector. The API is open only on the top plan, MAX.',
    abilities: null,
    limits: 'On the lower plans there is no door to build through.',
    mine:
      'On MAX, I connect Claude or ChatGPT to your account through the API. Below MAX, I tell you honestly whether the upgrade is worth it for what you want done.',
  },
  {
    id: 'servicetitan',
    name: 'ServiceTitan',
    route: 'Your company’s own app, on ServiceTitan’s API',
    demoNote: 'Example on one company’s own app, on ServiceTitan’s API. Names are invented.',
    chat: [
      { who: 'owner', text: 'Which estimates from last week has nobody followed up on?' },
      {
        who: 'assistant',
        text: 'Four. The biggest is the furnace replacement for the Novak family, estimated six days ago, no call logged since.',
      },
      { who: 'owner', text: 'Give me a call list for this morning, biggest first.' },
      { who: 'assistant', text: 'Here it is: four names, numbers and what each estimate was for.' },
    ],
    today:
      'No documented connector for Claude or ChatGPT as of December 2026. On The Works or Enterprise Plus, your company can have its own app on ServiceTitan’s API.',
    abilities: null,
    limits:
      'Needs The Works or Enterprise Plus. Your company registers the app under its own login. Anything offered to more than one company needs ServiceTitan’s written approval.',
    mine: 'I build your company’s own app, registered under your ServiceTitan account, inside the integration paths ServiceTitan allows.',
  },
  {
    id: 'gohighlevel',
    name: 'GoHighLevel',
    route: 'HighLevel’s own MCP server, plus the workflows I build',
    demoNote: 'Example on HighLevel’s MCP server. Names are invented.',
    chat: [
      { who: 'owner', text: 'Which new leads from this week has nobody answered yet?' },
      {
        who: 'assistant',
        text: 'Three. A roof inspection request from Carla Diaz, two days old. A gutter quote for Ben Ortiz and a deck repair for the Nguyen family, both from yesterday.',
      },
      { who: 'owner', text: 'Move Carla and Ben to Estimate Scheduled. Don’t message anyone.' },
      {
        who: 'assistant',
        text: 'Done. Both are in Estimate Scheduled in your pipeline. Nothing was sent to either of them.',
      },
    ],
    today:
      'An official MCP server since July 2025. HighLevel is an official app in ChatGPT, and Claude connects to the same server as a custom connector, signed in with your HighLevel login.',
    abilities: null,
    limits:
      'Each request reaches one sub-account, within your login’s permissions. Workflow steps that call outside HighLevel, like webhooks, custom code and Google Sheets, are premium actions billed per run.',
    mine:
      'I build the workflows you know you need, inside your account. Where HighLevel’s own Jobber and QuickBooks syncs stop, I build the connection on its API.',
  },
]

/** One ordinary week. Examples of the work, not promises of results. */
export const WEEK = [
  { day: 'Monday', text: 'Every quote still waiting on an answer, oldest first, before the crew rolls out.' },
  { day: 'Tuesday', text: 'Past-due invoices, each with a reminder drafted for you to send.' },
  { day: 'Wednesday', text: 'New requests nobody has answered yet, so a lead does not go cold.' },
  { day: 'Friday', text: 'What got quoted, won and invoiced this week, in plain words.' },
]

export const FAQ = [
  {
    q: 'Can I connect ChatGPT or Claude to Jobber?',
    a: 'Yes. Since late 2026 Jobber has an official connector for both. An owner or admin on the Core plan or higher switches it on from Jobber’s App Marketplace. It can look up clients, requests, quotes, jobs and invoices, and add clients and requests. Jobber says it can also draft quotes; Claude’s version did not list that in December 2026.',
  },
  {
    q: 'What can’t Jobber’s AI connector do?',
    a: 'As of December 2026 it cannot create jobs or invoices, change the schedule, or delete records. Anything beyond the connector has to be built on Jobber’s developer API.',
  },
  {
    q: 'Does Housecall Pro have an API?',
    a: 'Yes, but only on its top plan, MAX. There was no official Housecall Pro connector for Claude or ChatGPT when I checked in December 2026, so an AI connection is built on that API.',
  },
  {
    q: 'Can I connect AI to ServiceTitan?',
    a: 'ServiceTitan had no documented connector for Claude or ChatGPT as of December 2026. Companies on The Works or Enterprise Plus can have their own app on its API: the company registers it in ServiceTitan’s developer portal under its own login, and a developer builds it for them. Offering one app to many companies needs ServiceTitan’s written approval.',
  },
  {
    q: 'Can I connect ChatGPT or Claude to GoHighLevel?',
    a: 'Yes. HighLevel has run an official MCP server since July 2025. It is an official app in ChatGPT, and Claude adds it as a custom connector. You sign in with your HighLevel login, and each request reaches one sub-account.',
  },
  {
    q: 'Do I have to leave Jobber, Housecall Pro or ServiceTitan to use AI?',
    a: 'No. For most owners the better move is to keep the platform for the parts it does well and put AI to work on top of it. If you would rather own your system outright, I build that too.',
  },
  {
    q: 'Is JAK Labs a Jobber, Housecall Pro, ServiceTitan or HighLevel partner?',
    a: 'No. I am independent and not affiliated with any of them. I work through the connectors and APIs each platform offers its customers.',
  },
  {
    q: 'What does it cost?',
    a: 'It depends on your platform, your plan and what you want done, so I scope it in a free 30-minute Operations Audit first. Setup, then a monthly fee to keep it working as the platforms and AI tools change.',
  },
  {
    q: 'Who is behind this?',
    a: 'JD Kemp, the one engineer behind JAK Labs in Lansing, Michigan. I run a handyman company on software I wrote, with $285K invoiced through it.',
  },
]

/**
 * One page per platform: /connect-ai/jobber, /housecall-pro, /servicetitan.
 *
 * Each answers the questions people ask about THAT platform by name, which is
 * how they search ("Jobber ChatGPT", "Housecall Pro API"). Same dating and same
 * sources as above. The example asks stay inside what the route allows:
 * Jobber's connector reads records and adds requests; the Housecall Pro and
 * ServiceTitan routes read through their APIs.
 */
export type PlatformPage = {
  /** The h1 before the platform's name. Defaults to "AI and custom features for". */
  heading?: string
  title: string
  description: string
  lead: string
  asks: string[]
  faq: { q: string; a: string }[]
}

const NOT_PARTNER = (name: string) => ({
  q: `Is JAK Labs a ${name} partner?`,
  a: `No. I am independent and not affiliated with ${name}. I work through the connectors and APIs ${name} offers its own customers.`,
})

export const PLATFORM_PAGES: Record<Platform['id'], PlatformPage> = {
  jobber: {
    title: 'Jobber custom features and AI: ChatGPT, Claude, API',
    description:
      'Custom features and AI for Jobber: QuickBooks match checks, lead intake that fills custom fields, and an assistant that goes past Jobber’s AI connector.',
    lead: 'Jobber already has an official connector for Claude and ChatGPT. I set it up around how you work, and build what it cannot do.',
    asks: [
      'Which requests came in this week that still have no quote?',
      'What did we charge the Okafor family for gutters last spring?',
      'Which quotes have been waiting more than a week for an answer?',
      'Add a request for a gutter clean at this new client’s address.',
    ],
    faq: [
      {
        q: 'Can I connect ChatGPT or Claude to Jobber?',
        a: 'Yes. Since late 2026 Jobber has an official connector for both. An owner or admin on the Core plan or higher switches it on from Jobber’s App Marketplace, with no API key and no technical setup.',
      },
      {
        q: 'What can Jobber’s AI connector do?',
        a: 'As of December 2026 it can look up clients, properties, requests, quotes, jobs and invoices, and add or edit clients, properties and requests. Jobber says it can also draft quotes; Claude’s version did not list that tool.',
      },
      {
        q: 'What can’t Jobber’s AI connector do?',
        a: 'It cannot create or edit jobs or invoices, change the schedule, or delete or archive records. It cannot send anything to customers or take payments.',
      },
      {
        q: 'Can Claude or ChatGPT just log in to Jobber in a browser?',
        a: 'No. Jobber blocks automated browser agents from signing in the way a person does. The connector is the supported route.',
      },
      {
        q: 'What do you build beyond the connector?',
        a: 'A private integration for your account on Jobber’s developer API, for the work the connector stops short of, as far as that API allows. It is scoped in a free Operations Audit first.',
      },
      NOT_PARTNER('Jobber'),
    ],
  },
  'housecall-pro': {
    title: 'Housecall Pro custom features and AI on its API',
    description:
      'Custom features and AI for Housecall Pro on the MAX plan API: one search for everything, payroll exports, and reports checked against QuickBooks.',
    lead: 'Housecall Pro has no official AI connector. On the MAX plan, I build one for your account on its API.',
    asks: [
      'Which jobs are on the schedule for tomorrow, and who is on each?',
      'Which estimates have not been approved yet?',
      'Which invoices are more than 30 days past due?',
      'Which customers have not booked anything in a year?',
    ],
    faq: [
      {
        q: 'Does Housecall Pro have an API?',
        a: 'Yes, but only on its top plan, MAX, as of December 2026. Only an admin can create API keys.',
      },
      {
        q: 'Is there an official Housecall Pro connector for ChatGPT or Claude?',
        a: 'Not that I could find in December 2026. A connection is built on Housecall Pro’s API instead.',
      },
      {
        q: 'What about the free Housecall Pro MCP servers online?',
        a: 'There are community-built ones, not affiliated with Housecall Pro. Anything that holds your API key holds your customer data, so I read the code before I would run one, or build the connection myself.',
      },
      {
        q: 'I am not on MAX. Can I still use AI with Housecall Pro?',
        a: 'Not through the API. I will tell you honestly whether upgrading is worth it for what you want done, or whether something else fits better.',
      },
      NOT_PARTNER('Housecall Pro'),
    ],
  },
  servicetitan: {
    title: 'ServiceTitan custom reports, automation and AI',
    description:
      'Custom reports, accounting automation and AI for ServiceTitan, built as your company’s own app on its API. Independent, for The Works and Enterprise Plus.',
    lead: 'ServiceTitan has no documented AI connector. On The Works or Enterprise Plus, I build your company’s own app on its API.',
    asks: [
      'Which estimates from last week has nobody followed up on?',
      'Which invoices are unpaid after 30 days, biggest first?',
      'Which jobs are booked for tomorrow, by technician?',
      'Give me a call list for this morning.',
    ],
    faq: [
      {
        q: 'Does ServiceTitan have an API?',
        a: 'Yes, for companies on The Works or Enterprise Plus. Your company requests an integration environment, registers the app in ServiceTitan’s developer portal under its own login, and gives its developer the app’s keys.',
      },
      {
        q: 'Can I connect ChatGPT or Claude to ServiceTitan?',
        a: 'ServiceTitan had no documented connector for ChatGPT or Claude as of December 2026. Today the route is your company’s own app on its API.',
      },
      {
        q: 'What is a custom app on ServiceTitan?',
        a: 'In ServiceTitan’s API terms, an app made available to a single ServiceTitan customer. Offering one app to many companies needs ServiceTitan’s written approval, which is why I build for one company at a time.',
      },
      NOT_PARTNER('ServiceTitan'),
    ],
  },
  gohighlevel: {
    heading: 'Workflows, integrations and AI for',
    title: 'GoHighLevel workflow builder for service businesses',
    description:
      'GoHighLevel workflows built for you: follow-ups, missed-call text back, Jobber and QuickBooks syncs past the built-in ones, and AI on your account.',
    lead: 'I build the HighLevel workflows you know you need, and the connections its own integrations leave out.',
    asks: [
      'Which new leads from this week has nobody answered yet?',
      'Which opportunities have sat in Estimate Sent for more than a week?',
      'Who has an appointment tomorrow and has not confirmed?',
      'How many leads came from Google this month, and how many booked?',
    ],
    faq: [
      {
        q: 'Can you build my GoHighLevel workflows for me?',
        a: 'Yes. I build them inside your own account: speed-to-lead, estimate follow-up, review requests, reminders and missed-call text back. Each one comes with a short note on what it does and when it fires.',
      },
      {
        q: 'Does GoHighLevel have an API on every plan?',
        a: 'Yes. HighLevel says OAuth and Private Integration tokens are available on Starter, Unlimited and Founder. Some higher-tier endpoints are blocked below Founder, and API v1 reached end of support on 31 December 2025.',
      },
      {
        q: 'Is there an official GoHighLevel connector for ChatGPT or Claude?',
        a: 'Yes. HighLevel runs an official MCP server. It is an official app in ChatGPT, and Claude connects to it as a custom connector. You sign in with your HighLevel login, with no API key to paste.',
      },
      {
        q: 'Do premium workflow actions cost extra?',
        a: 'Yes. Inbound and custom webhooks, custom code, Google Sheets, Slack and marketplace app steps are premium actions that HighLevel bills per run, after a small free allowance. I design workflows to use them only where they pay off.',
      },
      {
        q: 'Does the GoHighLevel Jobber integration sync jobs and quotes?',
        a: 'Not as of December 2026. HighLevel’s help center describes a two-way sync of clients and contacts only, without Jobber custom fields, notes or attachments.',
      },
      NOT_PARTNER('HighLevel'),
    ],
  },
}
