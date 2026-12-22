/**
 * The pictures on /showcase, the JAK Showcase product page (21 Dec 2026).
 *
 * ⚠️ TWO KINDS OF PICTURE, AND THEY ARE NOT INTERCHANGEABLE.
 *
 *   - `DEMO_BEFORE` / `DEMO_AFTER`: a MADE-UP demo CRM. Every name and figure on
 *     the "before" was invented for testing, so this is the only before/after
 *     the site may show.
 *   - Everything else: the Haslett Master CRM and Field App AFTER JAK Showcase
 *     ran on them. Every customer, address, phone and amount is a fake, and each
 *     screen passed both leak checks. NEVER add a "before" of these apps: the
 *     originals hold real customers and they never leave the Mac Mini.
 *
 * The figures on the Haslett screens are changed too, so never quote a number
 * off one. Figures on this site come from the facts register.
 *
 * ⚠️ JAK SHOWCASE IS PROPRIETARY AND FOR SALE (JD, 21 Dec 2026). Nothing on the
 * page says how it works: no commands, no libraries, no detection rules, no
 * repo link. Sell what it does, never how.
 */
export type Shot = { src: string; width: number; height: number; alt: string }

const phone = (name: string, alt: string): Shot => ({ src: `/images/showcase/m-${name}.webp`, width: 780, height: 1688, alt })

export const DEMO_BEFORE: Shot = {
  src: '/images/showcase/demo-before.webp', width: 1280, height: 496,
  alt: 'A work order in a made-up demo CRM, showing a customer’s name, address, phone, email, gate code and invoice',
}
export const DEMO_AFTER: Shot = {
  src: '/images/showcase/demo-after.webp', width: 1280, height: 496,
  alt: 'The same work order after JAK Showcase: every name, address, phone, email and amount is a believable fake',
}

export const CRM_CALENDAR: Shot = {
  src: '/images/showcase/crm-calendar.webp', width: 1600, height: 1000,
  alt: 'The office team calendar in the Haslett Master CRM, with every customer and crew name replaced by a fake',
}
export const CRM_HOME: Shot = {
  src: '/images/showcase/crm-home.webp', width: 1600, height: 1000,
  alt: 'The owner’s dashboard in the Haslett Master CRM, with every name and amount replaced by a fake',
}

export const FIELD_JOB = phone('field-job', 'One job on the crew’s phone: the address, the customer and the scope, all fakes')
export const FIELD_TODAY = phone('field-today', 'Today’s jobs on the crew’s phone')
export const FIELD_MY_CARD = phone('field-my-card', 'A crew member’s scorecard for the last 90 days')

/** The hero wall and the screen strip: Haslett screens, after only. */
export const WALL_A: Shot[] = [
  FIELD_JOB,
  phone('crm-home', 'The owner’s dashboard on a phone'),
  phone('field-jobs', 'The crew’s list of open jobs'),
  phone('crm-leads', 'The lead command center on a phone'),
  FIELD_TODAY,
]
export const WALL_B: Shot[] = [
  phone('crm-score', 'The operating score on a phone'),
  FIELD_MY_CARD,
  phone('crm-calendar', 'The team calendar on a phone'),
  phone('field-calendar', 'The crew’s calendar'),
  phone('crm-scorecard', 'The weekly scorecard on a phone'),
]

export const AFTER_ONLY_NOTE =
  'Haslett Handyman screens: every customer, crew member, address, phone and amount is a fake. The brand stays, by the owner’s choice.'
