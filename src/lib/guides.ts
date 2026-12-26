import type { Platform } from '@/lib/connect'

/**
 * Features I build on each platform, and the guides that answer the searches
 * owners type before they need one (25 Dec 2026).
 *
 * WHY THESE EXIST: all four platforms send owners outside for work their own
 * screens do not do. Jobber's own reporting playbook (Oct 2026) walks owners
 * through Zapier into Sheets, Coefficient for QuickBooks, and Looker Studio;
 * Housecall Pro's API overview lists Upwork and Toptal;
 * ServiceTitan's customer-built apps are "created, hosted, and maintained by
 * you". Each guide answers the question the owner was just sent away with, in
 * plain words, and says what I build. Research behind every line:
 * ~/Claude Files/JAK Labs/reports/Field software custom feature work.md.
 *
 * ⚠️ CHECKED with connect.ts's date. Every platform fact here was read from that
 * platform's own help centre, developer docs or terms, except where a line says
 * otherwise. Re-check the source before editing a line.
 *
 * ⚠️ Rules that hold on every page built from this file:
 * - No prices, mine or theirs. Figures only from the facts register ($285K).
 * - Never "partner", "certified", "official integration" or a platform's logo.
 *   I describe a service for owners who use the platform. Jobber licenses its
 *   marks only to say a published app is compatible; ServiceTitan needs
 *   written consent to publicise an integration.
 * - Never claim a feature the API cannot do. Jobber's API cannot create
 *   invoices, record payments, write timesheets or send quotes and invoices;
 *   ServiceTitan data may be cached for 24 hours at most and never used to
 *   train AI. Nothing below promises otherwise.
 */

export type Feature = { name: string; problem: string; does: string }

export const FEATURES: Record<Platform['id'], { needs: string | null; items: Feature[] }> = {
  jobber: {
    needs: null,
    items: [
      {
        name: 'QuickBooks match check',
        problem: 'Jobber and QuickBooks drift apart, and you find out at month end.',
        does: 'A nightly list of what differs between the two: clients, invoices, payments and deposits.',
      },
      {
        name: 'Duplicate client finder',
        problem: 'Customers re-enter themselves through your request form, and duplicates break the QuickBooks sync.',
        does: 'Flags likely duplicates by phone and email as requests come in, for a person to merge.',
      },
      {
        name: 'Lead intake that fills every field',
        problem: 'Requests made through Zapier arrive without Jobber’s custom fields, and each lead source has its own connector.',
        does: 'Leads from your website and lead services land as one Jobber request, custom fields filled.',
      },
      {
        name: 'Recurring-work profit report',
        problem: 'Sync tools wait for a job to close, and recurring visits never do.',
        does: 'Profit by visit for lawn, cleaning and maintenance routes.',
      },
      {
        name: 'An assistant that goes past the connector',
        problem: 'Jobber’s AI connector cannot touch jobs or the schedule.',
        does: 'A private assistant that creates jobs and schedules visits, and asks you before anything changes.',
      },
    ],
  },
  'housecall-pro': {
    needs: 'Housecall Pro opens its API on the MAX plan only.',
    items: [
      {
        name: 'Find anything',
        problem: 'Filtering is hard work, and messages cannot be searched by phone number.',
        does: 'One search across customers, jobs, estimates and invoices.',
      },
      {
        name: 'Payroll and commission export',
        problem: 'Payroll reports need reformatting by hand for another payroll provider.',
        does: 'Hours and commission in your payroll provider’s format, every pay period.',
      },
      {
        name: 'Numbers that match',
        problem: 'Owners say the reports do not match the real numbers.',
        does: 'An owner report checked against QuickBooks, with every difference listed.',
      },
    ],
  },
  servicetitan: {
    needs: 'ServiceTitan custom apps need The Works or Enterprise Plus, registered under your own login.',
    items: [
      {
        name: 'Reports your package won’t build',
        problem: 'Custom reports and rollups across locations sit behind higher packages.',
        does: 'Owner reports and call lists, pulled live from your account rather than stored copies.',
      },
      {
        name: 'Accounting automation',
        problem: 'QuickBooks cleanup, payables and inventory that do not fit, and paid hours that do not match worked hours.',
        does: 'A daily list of what does not match, exports in the shape QuickBooks takes, and a weekly hours check before payroll.',
      },
      {
        name: 'Estimate follow-up and morning digest',
        problem: 'Estimates go quiet and nobody notices until the job is gone.',
        does: 'Every estimate nobody has chased, and the day’s numbers, each morning.',
      },
    ],
  },
  gohighlevel: {
    needs: 'Steps that call outside HighLevel are premium actions, which HighLevel bills per run.',
    items: [
      {
        name: 'Your workflows, built and written down',
        problem: 'You know what should happen after a lead comes in. Building it in the workflow editor takes the evenings you do not have.',
        does: 'Speed-to-lead, estimate follow-up, review requests and reminders in your account, each with a one-page note on what it does.',
      },
      {
        name: 'Missed-call text back that texts once',
        problem: 'HighLevel’s built-in text back fires on every missed call, repeat calls included.',
        does: 'A workflow version that texts a caller once, in your words, and tags them for a callback.',
      },
      {
        name: 'Jobber quotes and jobs in HighLevel',
        problem: 'HighLevel’s Jobber sync carries clients only: no quotes, jobs, invoices or custom fields.',
        does: 'Quote and job status from Jobber’s API into HighLevel, so a workflow can chase a quote nobody approved.',
      },
      {
        name: 'QuickBooks match check',
        problem: 'Invoices imported from QuickBooks do not sync back, and draft invoices do not sync at all.',
        does: 'A list of what differs between HighLevel and QuickBooks, before month end finds it.',
      },
      {
        name: 'Lead source to money collected',
        problem: 'Each dashboard widget reads one object, so leads, appointments and payments never meet in one report.',
        does: 'A weekly report from lead source to booked job to money collected.',
      },
      {
        name: 'An assistant with the right keys',
        problem: 'HighLevel’s MCP server can reach hundreds of actions, which is a lot to hand an assistant unsupervised.',
        does: 'Claude or ChatGPT set up under a user whose permissions fit the job, with rules for what it may change.',
      },
    ],
  },
}

export type Guide = {
  slug: string
  platform: Platform['id']
  title: string
  description: string
  /** One line for the social card under the headline. */
  card: string
  lead: string
  sections: { h: string; p: string[] }[]
  faq: { q: string; a: string }[]
}

/** The question an assistant is asked, answered the way I would answer it. */
export const whoCanHelp = (name: string, what: string) => ({
  q: `Who can help me ${what}?`,
  a: `I can. I am JD Kemp at JAK Labs, an independent developer who builds custom features for owners who use ${name}, through the access ${name} gives its own customers. I run a handyman company on software I wrote, with $285K invoiced through it. Start with a free 30-minute Operations Audit at jaklabs.io/contact. I am not affiliated with ${name}.`,
})

export const GUIDES: Guide[] = [
  {
    slug: 'jobber-quickbooks-not-matching',
    platform: 'jobber',
    title: 'Jobber and QuickBooks not matching? How to catch it',
    description:
      'Why Jobber and QuickBooks Online drift apart, how to catch the differences before month end, and what a nightly match check does.',
    card: 'Catch the differences before month end.',
    lead: 'Jobber and QuickBooks drift apart in a few predictable ways. Most of them can be caught every night instead of found at month end.',
    sections: [
      {
        h: 'Why they drift',
        p: [
          'Jobber syncs with QuickBooks Online only, not QuickBooks Desktop. When the sync meets a problem it stops and shows an error, and the fix is usually by hand.',
          'Duplicate clients are the most common cause. A returning customer fills in your request form again, Jobber makes a second client, and the sync fails on the duplicate. Owners also report deposits that do not line up with their invoices.',
        ],
      },
      {
        h: 'How to catch it yourself',
        p: [
          'Once a week, compare invoice and payment totals for the same dates in both systems. A difference points at the records to check.',
          'Search Jobber for clients sharing a phone number or email before you sync. That catches most duplicates before they break anything.',
        ],
      },
      {
        h: 'What I build',
        p: [
          'A match check that reads both systems every night and lists what differs: clients, invoices, payments and deposits. It only reads, so it cannot make anything worse.',
          'A duplicate finder that flags likely matches as requests come in. A person merges them, because two real customers can share an address and a machine should not decide that.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does Jobber sync with QuickBooks Desktop?',
        a: 'No. Jobber’s help centre lists QuickBooks Online as the supported sync.',
      },
      {
        q: 'Why does the Jobber QuickBooks sync fail on duplicate clients?',
        a: 'QuickBooks cannot tell which of two matching clients an invoice belongs to, so the sync stops until a person resolves it in Jobber.',
      },
      {
        q: 'Can duplicates be merged automatically?',
        a: 'Not safely. I flag them and a person merges them, because two different customers can share a name or an address.',
      },
      whoCanHelp('Jobber', 'fix Jobber and QuickBooks not matching'),
    ],
  },
  {
    slug: 'jobber-zapier-custom-fields',
    platform: 'jobber',
    title: 'Why Zapier leaves Jobber custom fields blank',
    description:
      'Owners report that Zapier leaves Jobber custom fields blank. What Jobber’s API can do instead, and how leads from every source can land complete.',
    card: 'And how leads can land complete.',
    lead: 'Zapier can create a Jobber request, but owners report it arrives without your custom fields. Jobber’s own API can carry them.',
    sections: [
      {
        h: 'What Zapier can and cannot do',
        p: [
          'Jobber’s Zapier integration has a fixed list of triggers and actions. Owners in Jobber’s and Zapier’s communities report that a request created through it arrives without its custom fields, on-site assessment details or team assignment, and Zapier’s own experts point them to Jobber’s API instead.',
          'So a lead that arrives through Zapier lands half filled in, and someone in the office finishes it by hand.',
        ],
      },
      {
        h: 'What the API can do',
        p: [
          'Jobber’s developer API can create a request with its custom fields set. A private app built for your account can do that for every lead, whichever way it arrives.',
          'Lead services such as Angi and Thumbtack each have their own connection into Jobber. None of them puts every source into one place in the same shape.',
        ],
      },
      {
        h: 'What I build',
        p: [
          'Lead intake that takes your website form and the lead services you use, and lands each lead as one Jobber request with every field you rely on filled in.',
          'It checks each new lead against your existing clients first, so a returning customer does not become a duplicate.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can Zapier fill custom fields in Jobber?',
        a: 'Owners report it does not. In threads on Jobber’s and Zapier’s communities, requests created through Zapier arrive without their custom fields, and Zapier’s experts point to Jobber’s API instead.',
      },
      {
        q: 'Can Jobber’s API set custom fields?',
        a: 'Yes. A request created through Jobber’s developer API can carry its custom fields.',
      },
      whoCanHelp('Jobber', 'get leads into Jobber with custom fields filled'),
    ],
  },
  {
    slug: 'jobber-ai-connector-limits',
    platform: 'jobber',
    title: 'What Jobber’s AI connector can’t do, and what can',
    description:
      'Jobber’s official connector for Claude and ChatGPT reads records and adds clients and requests. What it cannot do, and what a private app can.',
    card: 'And what a private app can.',
    lead: 'Jobber’s connector for Claude and ChatGPT is good at looking things up. It stops before jobs, invoices and the schedule.',
    sections: [
      {
        h: 'What the connector does',
        p: [
          'An owner or admin on the Core plan or higher can switch it on. It can look up clients, properties, requests, quotes, jobs, invoices and visits, and add or edit clients, properties and requests.',
          'Jobber says it can also draft quotes. Claude’s version did not list a quote tool in December 2026, so check yours before you rely on it.',
        ],
      },
      {
        h: 'What it cannot do',
        p: [
          'It cannot create or edit jobs or invoices, change the schedule, delete or archive anything, send anything to a customer, or take a payment.',
        ],
      },
      {
        h: 'What a private app can do',
        p: [
          'Jobber lets a developer build a private app for your account on its API. That app can create jobs, schedule and reassign visits, and edit line items, so an assistant built on it can do the work the connector stops at.',
          'Some things stay out of reach for everyone: Jobber’s API does not create invoices, record payments, write timesheets or send quotes and invoices. I check the API again before every build.',
        ],
      },
      {
        h: 'What I build',
        p: [
          'An assistant on a private app for your account that books the job and schedules the visit when you ask, and shows you what it is about to change before it changes it.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can Jobber’s AI connector create jobs?',
        a: 'No. As of December 2026 it cannot create or edit jobs or invoices or change the schedule.',
      },
      {
        q: 'Can a custom app create invoices in Jobber?',
        a: 'No. Jobber’s API can edit an invoice but not create one, and it cannot record payments.',
      },
      {
        q: 'Which Jobber plan does the AI connector need?',
        a: 'Core or higher, switched on by an owner or admin.',
      },
      whoCanHelp('Jobber', 'make AI do more in Jobber'),
    ],
  },
  {
    slug: 'housecall-pro-api-key',
    platform: 'housecall-pro',
    title: 'Housecall Pro API key: how to get one, and is it safe?',
    description:
      'Housecall Pro opens its API on the MAX plan. How an admin creates a key, how to hand one to a developer safely, and what it makes possible.',
    card: 'What MAX opens, and how to hand it over.',
    lead: 'Housecall Pro opens its API on the MAX plan only. Here is how to get a key, and how to give a developer one without giving away the account.',
    sections: [
      {
        h: 'How to get a key',
        p: [
          'Your account has to be on MAX. An admin creates the key in Housecall Pro under My Apps, All Apps, API Key Management, and chooses full access or read-only.',
          'Housecall Pro does not support the API itself. Its help centre points owners to freelance sites to find a developer.',
        ],
      },
      {
        h: 'Handing it over safely',
        p: [
          'A key opens your whole account, so treat it like a password. Give read-only access when the work only needs to read. Make a separate key for each developer, so you can switch one off without breaking the others.',
          'Deleting a key stops every connection that uses it. That is your off switch, and it works instantly.',
        ],
      },
      {
        h: 'What I build on it',
        p: [
          'One search across customers, jobs, estimates and invoices. Payroll and commission exports in your payroll provider’s format. An owner report checked against QuickBooks.',
          'Each one uses your key for your account only, stored encrypted, and never for anyone else.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which Housecall Pro plan includes the API?',
        a: 'MAX. Housecall Pro’s help centre says the API is available only to Pros on a MAX plan.',
      },
      {
        q: 'Who can create a Housecall Pro API key?',
        a: 'Only an admin on the account. The key can be full access or read-only.',
      },
      {
        q: 'Does Housecall Pro help with the API?',
        a: 'No. It does not support the API directly, and points owners to freelance developers.',
      },
      whoCanHelp('Housecall Pro', 'build on the Housecall Pro API'),
    ],
  },
  {
    slug: 'servicetitan-api-access',
    platform: 'servicetitan',
    title: 'ServiceTitan API access: who can get it, and how',
    description:
      'ServiceTitan opens its API to companies on The Works or Enterprise Plus, through an app registered under their own login. The steps and the rules.',
    card: 'The Works, your own app, and the rules.',
    lead: 'ServiceTitan opens its API to companies on The Works or Enterprise Plus, through an app your company registers and owns.',
    sections: [
      {
        h: 'Who can get it',
        p: [
          'ServiceTitan calls these customer-built apps: created, hosted and maintained by the customer. Companies on The Works or Enterprise Plus can create them. Below that, there is no custom app.',
        ],
      },
      {
        h: 'The steps',
        p: [
          'Your company asks ServiceTitan for an integration environment. Someone at your company logs in to ServiceTitan’s developer portal with your own ServiceTitan account, creates the app and picks what it may read. Then you connect it in your settings and give your developer its keys.',
          'The order matters. ServiceTitan does not allow an outside company to run its own product on your keys, so the app is yours and I build it as your contractor.',
        ],
      },
      {
        h: 'The rules that shape what gets built',
        p: [
          'A custom app serves one company. Offering it to a second needs ServiceTitan’s written approval. Data from the API may be stored for 24 hours at most, cannot be pooled with other companies’ data, and cannot be used to train AI.',
          'So reports built this way read your account live, and nothing about your business leaves your app.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which ServiceTitan packages include API access?',
        a: 'The Works and Enterprise Plus, for customer-built apps.',
      },
      {
        q: 'Can a developer get ServiceTitan API access for me?',
        a: 'Your company registers the app under its own login and gives the developer its keys. The developer builds it as your contractor.',
      },
      {
        q: 'How long can a ServiceTitan app store data?',
        a: '24 hours at most, under ServiceTitan’s API terms.',
      },
      whoCanHelp('ServiceTitan', 'build a custom app on the ServiceTitan API'),
    ],
  },
  {
    slug: 'servicetitan-custom-reports',
    platform: 'servicetitan',
    title: 'ServiceTitan reports your package can’t build',
    description:
      'Custom reports and rollups across locations sit behind higher ServiceTitan packages. What you can build on its API instead, within its data rules.',
    card: 'Live from your account, within its rules.',
    lead: 'ServiceTitan’s report builder covers a lot, and stops at the reports owners ask for most. Its API can fill some of that, live.',
    sections: [
      {
        h: 'Where the report builder stops',
        p: [
          'Building custom reports is limited to The Works package, and rollups across locations are an Enterprise Hub feature. Owners who want their numbers in Power BI have been told to use the API with a tool like Retool, or to export files by hand.',
        ],
      },
      {
        h: 'What the API allows',
        p: [
          'On The Works or Enterprise Plus, your company can have its own app that reads your data. ServiceTitan limits how often the same report can be run and how long data may be kept, 24 hours at most, so the right shape is a report that reads live each time.',
        ],
      },
      {
        h: 'What I build',
        p: [
          'A morning digest with every estimate nobody has chased and the day’s numbers. Owner reports that combine what the report builder keeps apart. A daily list of what does not match QuickBooks, and a weekly check of paid hours against worked hours before payroll.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which ServiceTitan package can build custom reports?',
        a: 'The Works, according to ServiceTitan’s help centre. Rollups across locations need Enterprise Hub.',
      },
      {
        q: 'Can I get ServiceTitan data into Power BI?',
        a: 'Through the API, on The Works or Enterprise Plus, within ServiceTitan’s 24-hour storage rule. Paid data connectors also sell this.',
      },
      whoCanHelp('ServiceTitan', 'build custom ServiceTitan reports'),
    ],
  },
  {
    slug: 'gohighlevel-jobber-sync',
    platform: 'gohighlevel',
    title: 'GoHighLevel and Jobber: what the sync leaves out',
    description:
      'HighLevel’s Jobber integration syncs clients and contacts both ways, and stops there. What it leaves out, and how to get quotes and jobs into your workflows.',
    card: 'Clients sync. Quotes and jobs do not.',
    lead: 'HighLevel’s Jobber integration keeps clients in step both ways. Quotes, jobs and invoices are not part of it.',
    sections: [
      {
        h: 'What the sync carries',
        p: [
          'HighLevel’s help centre describes a two-way sync of clients and contacts: name, email, phone, address, lead source and tags, with a link back to the client in Jobber.',
          'It does not carry Jobber custom fields, notes or attachments. Quotes, jobs and invoices are not listed. One HighLevel sub-account connects to one Jobber account, and the sync cannot be paused.',
        ],
      },
      {
        h: 'Why it matters for follow-up',
        p: [
          'The obvious follow-up is the quote nobody approved. If the quote lives only in Jobber, a HighLevel workflow cannot see it, so it cannot chase it.',
        ],
      },
      {
        h: 'What I build',
        p: [
          'A small connection, private to your accounts, that reads quote and job status from Jobber’s API and writes it to the matching contact in HighLevel. Then an ordinary workflow does the chasing: a text after three days, a call task after a week.',
          'It reads from Jobber and never changes anything there, so your crew’s schedule is untouched.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does the GoHighLevel Jobber integration sync quotes or jobs?',
        a: 'Not as of December 2026. HighLevel describes a client and contact sync only.',
      },
      {
        q: 'Does it sync Jobber custom fields?',
        a: 'No. HighLevel’s help centre says custom fields, notes and attachments are not synced.',
      },
      {
        q: 'Can I connect two HighLevel sub-accounts to one Jobber account?',
        a: 'No. HighLevel allows one sub-account per Jobber account.',
      },
      whoCanHelp('HighLevel', 'get Jobber quotes into GoHighLevel workflows'),
    ],
  },
  {
    slug: 'gohighlevel-quickbooks-sync',
    platform: 'gohighlevel',
    title: 'GoHighLevel and QuickBooks: what doesn’t sync back',
    description:
      'HighLevel syncs contacts and new invoices to QuickBooks Online, with gaps: imported invoices do not sync back and drafts do not sync. How to catch the differences.',
    card: 'Catch the differences before month end.',
    lead: 'HighLevel’s QuickBooks integration covers contacts, new invoices and payments. A few gaps are enough to make the two disagree.',
    sections: [
      {
        h: 'What syncs',
        p: [
          'Contacts and new invoices sync both ways, and payments taken in HighLevel post to QuickBooks as sales receipts.',
        ],
      },
      {
        h: 'Where they drift',
        p: [
          'Invoices imported from QuickBooks can be edited in HighLevel, but those changes do not sync back. Invoices that existed before you connected do not sync unless you import them. Draft invoices do not sync, and estimates do not create QuickBooks customers.',
          'On HighLevel’s ideas board, a request for full two-way sync with QuickBooks and Xero is marked Planned, with no date.',
        ],
      },
      {
        h: 'What I build',
        p: [
          'A match check that reads both systems on a schedule and lists what differs: contacts, invoices and payments. It only reads, so it cannot make the books worse, and a person decides each fix.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do invoice changes in GoHighLevel sync back to QuickBooks?',
        a: 'Not for invoices imported from QuickBooks, according to HighLevel’s help centre.',
      },
      {
        q: 'Do draft invoices sync to QuickBooks?',
        a: 'No. HighLevel’s help centre says draft invoices do not sync.',
      },
      {
        q: 'Is full two-way QuickBooks sync coming?',
        a: 'HighLevel’s ideas board marks it Planned, with no date given as of December 2026.',
      },
      whoCanHelp('HighLevel', 'fix GoHighLevel and QuickBooks not matching'),
    ],
  },
  {
    slug: 'gohighlevel-claude-chatgpt',
    platform: 'gohighlevel',
    title: 'Connect Claude or ChatGPT to GoHighLevel',
    description:
      'HighLevel runs an official MCP server: an official app in ChatGPT and a custom connector in Claude. How it connects, what it reaches, and how to set it up safely.',
    card: 'HighLevel’s MCP server, set up safely.',
    lead: 'HighLevel runs its own MCP server, so Claude and ChatGPT can work on your account without a third-party bridge.',
    sections: [
      {
        h: 'How it connects',
        p: [
          'In ChatGPT, HighLevel is an official app. In Claude, you add HighLevel’s server address as a custom connector. Either way you sign in with your HighLevel login and approve its permissions. There is no API key to paste.',
        ],
      },
      {
        h: 'What it reaches',
        p: [
          'HighLevel’s developer docs list 717 actions across 38 feature areas, limited by your login’s permissions and the features your account has on. Each request reaches one sub-account. An action can be previewed before it is sent.',
        ],
      },
      {
        h: 'Setting it up safely',
        p: [
          'An assistant signed in as an admin can do anything an admin can. Give it a user with only the permissions the job needs, decide what it may change without asking, and keep anything that messages a customer behind your approval.',
          'That is the part I set up: the user, the rules, and the questions it answers for your business each week.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does GoHighLevel have an official ChatGPT app?',
        a: 'Yes. HighLevel’s developer docs say it is an official app in ChatGPT.',
      },
      {
        q: 'How do I connect Claude to GoHighLevel?',
        a: 'Add HighLevel’s MCP server address as a custom connector in Claude’s settings, then sign in with your HighLevel login. The address is in HighLevel’s MCP documentation.',
      },
      {
        q: 'Do I need an API key for the HighLevel MCP server?',
        a: 'No. The current version signs in with your HighLevel login.',
      },
      whoCanHelp('HighLevel', 'connect ChatGPT or Claude to GoHighLevel'),
    ],
  },
]
