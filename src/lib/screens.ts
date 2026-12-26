/**
 * Screenshots of software I built and run, for use anywhere on the site.
 *
 * ⚠️ EVERY ONE OF THESE HAS HAD ITS CUSTOMER DATA REPLACED. The originals hold
 * real customers, crew, partner companies, addresses, phones and money. They
 * were edited outside this repo (names, addresses and figures swapped for
 * believable fakes, a licence plate blurred) and re-read by a leak check that
 * was first proven to fail on an unedited original. Only the edited copies are
 * in public/images/work. NEVER add an unedited screenshot here: a new screen goes
 * through the same edit and check first, and the originals never enter git.
 *
 * ⚠️ The figures visible in the CRM screens are changed too, so never quote a
 * number off a screenshot. Figures on this site come from the facts register.
 * That is why `PRIVACY_NOTE` is shown wherever these appear.
 *
 * Dimensions are the real pixel sizes, so next/image reserves the right space
 * and nothing jumps as they load.
 */
export type Screen = {
  src: string
  width: number
  height: number
  alt: string
  kind: 'desktop' | 'phone'
}

const d = (name: string, height: number, alt: string): Screen => ({
  src: `/images/work/${name}.webp`, width: 1600, height, alt, kind: 'desktop',
})
const p = (name: string, height: number, alt: string): Screen => ({
  src: `/images/work/${name}.webp`, width: 780, height, alt, kind: 'phone',
})

export const SCREENS = {
  crmDashboard: d('crm-dashboard', 967, 'The owner dashboard of the Haslett Master CRM: clients still waiting on a price, and the snow route'),
  crmScorecard: d('crm-scorecard', 556, 'This week against the plan: invoiced against the pace mark, leads, quotes won and money overdue'),
  crmOperatingScore: d('crm-operating-score', 936, 'The Operating Score, recomputed nightly, with its history and this quarter’s pass mark'),
  crmScorePillars: d('crm-score-pillars', 788, 'Where the points are: the five pillars of the Operating Score, ranked by what fixing each is worth'),
  crmLeads: d('crm-leads', 938, 'The Lead Command Center: every lead sorted by whose move it is and how long it has waited'),
  crmLeadDetail: d('crm-lead-detail', 892, 'One lead opened: the customer’s message and the eight-step pipeline'),
  crmGoBacks: d('crm-go-backs', 575, 'Go-backs: work customers have paid for that is still owed to them'),
  crmInvoices: d('crm-invoices', 598, 'Invoices read live from QuickBooks, with receivables aged by how late they are'),

  crewHome: p('crew-home', 1380, 'The crew app home screen: today’s jobs, go-backs, leads and the snow route'),
  crewTeamDay: p('crew-team-day', 1380, 'The crew app’s view of the whole team’s day'),
  crewDailyBrief: p('crew-daily-brief', 1394, 'One technician’s daily brief, with the job, the address and what the office says about it'),
  crewPartnerWorkOrders: p('crew-partner-work-orders', 1373, 'Work orders from a property manager, waiting to be scheduled'),
  crewWorkOrder: p('crew-work-order', 1343, 'A single work order: permission to enter, the tenant’s number and what it asks for'),
  crewCloseout: p('crew-closeout', 1274, 'The close-out form: what was done, materials, receipts and hours, which becomes the invoice'),
  crewJobPhotos: p('crew-job-photos', 1380, 'Job photos before, during and after, and the crew on the job'),
  crewExamPrep: p('crew-exam-prep', 857, 'Exam prep inside the crew app: a BPI practice exam, a study deck and builder licence prep'),

  siteHome: p('site-home', 1365, 'The Haslett Handyman website on a phone'),
  siteHowWeWork: p('site-how-we-work', 1531, 'How we work: a written quote before anyone picks up a tool'),
  siteRebates: p('site-rebates', 1555, 'Rebates, grants and financing for insulation and heating work in Michigan'),
  siteRecentWork: p('site-recent-work', 1376, 'Recent work: photographs of finished jobs, no stock images'),
  siteBeforeAfter: p('site-before-after', 1555, 'A before and after: a whole-house exterior'),
  siteBuildingScience: p('site-building-science', 1377, 'Building science: the crew’s BPI credentials explained'),
  siteRoofRepair: p('site-roof-repair', 1378, 'A service page: how a roof leak actually gets found'),
  siteWhereThisStops: p('site-where-this-stops', 1555, 'When it is not a handyman job: the licensing limits stated up front'),

  // Morrell Ministries, through JAK Showcase on 22 Dec 2026 with the ministry's OK:
  // people's names, emails and phones faked, people in photos blurred, the
  // ministry's own name and brand kept. Unlike the Haslett screens, the FIGURES
  // here are real ($0 given, because donations are not live), so the copy never
  // dresses them up. Left out on purpose: CRM Home (internal notes, a grant
  // error), Resources (a placeholder contact that may be a real person) and the
  // Sadie's Place page (a face the blur missed). The counts and ages on the CRM
  // screens are blurred (22 Dec): they described the ministry's workload, not the
  // software, and the badges (overdue, blocked, signed) already show the feature.
  morrellEnquiries: d('morrell-crm-enquiries', 995, 'The Morrell Ministries CRM: website enquiries, oldest unanswered first'),
  morrellVolunteers: d('morrell-crm-volunteers', 724, 'Volunteers: a role working with children or women in re-entry is blocked until a background check clears'),
  morrellSignatures: d('morrell-crm-esign', 449, 'Signatures: a board resolution out for e-signature, with how many directors have signed'),
  morrellGiving: d('morrell-crm-donations', 519, 'Giving: donors and gifts, showing nothing received because donations are not live yet'),
  morrellSiteHome: p('morrell-site-home', 1365, 'The Morrell Ministries website on a phone'),
  morrellSiteVolunteer: p('morrell-site-volunteer', 1365, 'The volunteer form, which feeds the CRM'),
  morrellSiteContact: p('morrell-site-contact', 1365, 'The contact form, which feeds the CRM'),
  // Verdikt, from JAK Showcase's mobile capture (25 Dec 2026). SAMPLE DATA from a
  // generated journal, and only shots where the app's orange "SAMPLE DATA" band
  // is in frame: five of the fourteen in the pack are scrolled and lose it.
  verdiktEdge: p('verdikt-edge', 1688, 'The verdict is allowed to be: not settled. Verdikt’s edge screen on sample data, saying no edge is proven yet and how many more trades would settle it'),
  verdiktRewards: p('verdikt-rewards', 1688, 'Rewards that cannot be farmed by trading: leagues and XP on sample data'),
  verdiktLimits: p('verdikt-limits', 1688, 'The limits you set, watched for you: drawdown floor, daily loss limit and profit target on sample data'),
  verdiktPsychology: p('verdikt-psychology', 1688, 'A trading journal that grades the decision, not the outcome: emotions scored against the trader’s own sample record'),
} as const satisfies Record<string, Screen>

export type ScreenKey = keyof typeof SCREENS

export const PRIVACY_NOTE = 'Customer names, addresses and figures are changed for privacy.'
export const MORRELL_NOTE =
  'Every person’s name, email and phone number on these screens is a fake, and people in photos are blurred. '
  + 'The ministry’s name and branding are real, shown with its permission.'
export const VERDIKT_NOTE =
  'Every figure on these screens is sample data from a generated journal, not a real trading record. '
  + 'The app says so in the band across the top of the screen.'
