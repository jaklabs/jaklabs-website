'use client'

import { useEffect } from 'react'
import { markCampaign } from '@/lib/campaign'

/**
 * Records which city page a visitor arrived on, so the enquiry they send later
 * says where it came from.
 *
 * Renders nothing. It exists because the city pages are server components — the
 * right call, they are pure content and should not ship a bundle — and
 * sessionStorage needs a browser. This is the smallest possible island: one
 * effect, no state, no markup, no layout shift.
 *
 * ⚠️ IT IS NOT THE ONLY ATTRIBUTION PATH AND MUST NOT BE THE ONLY ONE. The CTA
 * buttons also carry `?c=` on the href. Belt and braces on purpose: this covers
 * the visitor who browses before enquiring, the href covers the visitor whose
 * browser refused sessionStorage (private windows throw rather than returning
 * null, which `safe()` in lib/campaign.ts handles by giving up quietly). Either
 * one failing still records the city; both would have to fail to lose it.
 */
export function CityAttribution({ code }: { code: string }) {
  useEffect(() => { markCampaign(code) }, [code])
  return null
}
