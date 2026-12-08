import type { Metadata } from 'next'
import { social } from '@/lib/social'

// Metadata lives here, not in page.tsx. It was put here originally because the
// page was a client component and could not export metadata; the page became a
// server component on 8 Dec 2026, but this stays, because a page-level export
// OVERRIDES a layout's rather than merging with it — so moving a bare
// title+description up there would silently drop the canonical and every OG tag
// below. Before any of this, every page returned the same title and description,
// so they competed with each other and none described what it was.
export const metadata: Metadata = {
  title: 'About JD Kemp',
  description: "One engineer in the Lansing area. I built the software my own service business runs on, I build it for other local businesses, and I take forward-deployed engineering contracts.",
  alternates: { canonical: '/about' },
  ...social('about', {
    title: 'About JD Kemp | JAK Labs',
    description: "One engineer in the Lansing area. I built the software my own service business runs on, I build it for other local businesses, and I take forward-deployed engineering contracts.",
    url: '/about',
    type: 'website',
  }),
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
