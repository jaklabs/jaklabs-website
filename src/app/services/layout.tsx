import type { Metadata } from 'next'
import { social } from '@/lib/social'
import { OFFERS, subtitle } from '@/lib/offers'

// Built from the offer source rather than written out, so a renamed service
// cannot leave the search snippet describing one that no longer exists.
//
// It used to carry the four figures. JD took the prices off the site on
// 2026-12-13 — the snippet is the one place a price reaches someone who has not
// even opened the page, which is the opposite of "meet first, then talk
// numbers". Titles and cadence only now; see lib/pricing.ts.
const DESC = `${OFFERS.aiReliability.title} · ${OFFERS.localSeo.title} · `
  + `${OFFERS.llmSprint.title} · ${OFFERS.opsAutomation.title} · `
  + `Front Office and embedded engineering monthly. Fixed scope, one-time prices, `
  + `quoted after a free 30-minute Operations Audit.`

// The page itself is a client component and cannot export metadata, so it lives
// here. Before this every page on the site returned the same title and
// description, which meant they competed with each other and none of them
// described what it was.
export const metadata: Metadata = {
  title: 'Services',
  description: DESC,
  alternates: { canonical: '/services' },
  ...social('services', {
    title: 'Services | JAK Labs',
    description: DESC,
    url: '/services',
    type: 'website',
  }),
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
