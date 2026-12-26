'use client'

import { useEffect } from 'react'
import { captureArrival } from '@/lib/arrival'

/**
 * Records the first external referrer and utm_source of the tab, on whatever
 * page the visitor lands, so /contact can send them however many pages later.
 * Renders nothing; measurement never breaks the page. See lib/arrival.ts.
 */
export function ArrivalCapture() {
  useEffect(() => {
    try {
      let store: Storage | null = null
      try { store = window.sessionStorage } catch { /* private window */ }
      captureArrival({ referrer: document.referrer, search: window.location.search, host: window.location.hostname }, store)
    } catch { /* nothing to record */ }
  }, [])
  return null
}
