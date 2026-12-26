// What the MCP server's list_services says JAK Labs does. Paths only: the route
// adds the site URL. Wording follows public/llms.txt, and mcp.test.ts fails if
// a path here is not a page llms.txt links to, so the two describe one site.
//
// ⚠️ NO PRICES HERE. The published managed-AI figures come from
// lib/published-prices.ts; a custom build has no price until after the audit.
import type { ServiceIn } from './mcp'

export const MCP_SERVICES: readonly ServiceIn[] = [
  {
    name: 'Free 30-minute Operations Audit',
    path: '/contact',
    summary: 'Where every engagement starts: a 30-minute call about how the business runs, free. Any build is scoped and priced after it.',
  },
  {
    name: 'Custom features and AI for Jobber, Housecall Pro and ServiceTitan',
    path: '/connect-ai',
    summary: 'Features built onto the field service software an owner already runs, through the access each platform gives its own customers: QuickBooks match checks, lead intake, custom reports, assistants.',
  },
  {
    name: 'GoHighLevel workflows and integrations',
    path: '/connect-ai/gohighlevel',
    summary: 'Workflows built and documented (speed-to-lead, estimate follow-up, review requests, reminders), Jobber quotes and jobs in HighLevel, and Claude or ChatGPT on HighLevel.',
  },
  {
    name: 'Get found and booked by AI assistants',
    path: '/ai-booking',
    summary: 'Sets a service business up so ChatGPT, Gemini and Claude can find it, describe it correctly and book it, with every AI-referred inquiry tracked.',
  },
  {
    name: 'Managed AI',
    path: '/managed-ai',
    summary: 'A one-time setup, then a monthly plan that keeps AI agents and Claude tools running in the client\'s own accounts. Prices are published.',
  },
  {
    name: 'Custom operations systems',
    path: '/operations-software',
    summary: 'A CRM, scheduling, crew app and job costing built for a trades shop that wants its own, like the one a Michigan handyman company runs on. Invoices and payments sync to QuickBooks or Xero; the books stay where they are.',
  },
]
