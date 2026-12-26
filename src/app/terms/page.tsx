import type { Metadata } from 'next'
import Link from 'next/link'
import { social } from '@/lib/social'
import { AUDIT_BOOKING_URL, EMAIL, LEGAL_NAME, MAILTO, NAME, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { LegalPage, H2, P, UL, B } from '@/components/legal/Legal'

/**
 * /terms: the terms of service JD approved on 2026-12-26 ("approve the privacy
 * and terms and build the pages"), word for word from
 * ~/Claude Files/JAK Labs/Privacy policy and terms - approved text (2026-12-26).md.
 * Defaults JD accepted: Ingham County courts; a signed agreement wins over
 * this page; email and phone, no mailing address.
 *
 * ⚠️ CHANGING THE WORDS IS JD'S CALL. Edit the approved text first, then this
 * page, and move UPDATED to the day the new version goes live.
 */

const UPDATED = '2026-12-26'
const BOOKING = new URL(AUDIT_BOOKING_URL)
const BOOKING_LABEL = `${BOOKING.hostname}${BOOKING.pathname}`

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `The terms for using ${NAME}'s website, booking page and AI-assistant connector.`,
  alternates: { canonical: '/terms' },
  ...social('terms', {
    type: 'website',
    url: '/terms',
    title: `Terms of Service | ${NAME}`,
    description: 'Using jaklabs.io, the booking page and the AI connector.',
  }),
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated={UPDATED}>
      <P>
        These terms apply when you use jaklabs.io, the booking page at {BOOKING_LABEL}, or our services through an AI
        assistant such as Claude or ChatGPT. By using any of them, you agree to these terms.
      </P>
      <P>
        <B>The short version:</B> use the site honestly. Custom work is scoped and priced after a free audit. Paid work is
        governed by the agreement you sign, not by this page.
      </P>

      <H2>Who we are</H2>
      <P>
        {NAME} is the trading name of {LEGAL_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), a Michigan company run by JD
        Kemp. You can reach us at <a href={MAILTO} className="underline">{EMAIL}</a> or{' '}
        <a href={PHONE_HREF} className="underline">{PHONE_DISPLAY}</a>.
      </P>

      <H2>Paid work is covered by your signed agreement</H2>
      <P>
        These terms cover the website, the booking page and the AI-assistant connector.{' '}
        <B>Work you hire us for is covered by the proposal or agreement you sign for it.</B> If anything here conflicts
        with a signed agreement, the signed agreement wins.
      </P>

      <H2>Prices and the free audit</H2>
      <UL>
        <li>
          <B>Only the managed-AI plans have published prices,</B> shown at{' '}
          <Link href="/managed-ai" className="underline">jaklabs.io/managed-ai</Link>. Your own AI and app subscriptions
          are separate and paid by you directly.
        </li>
        <li>
          <B>Custom builds are scoped and priced after the free 30-minute Operations Audit,</B> in a written proposal.
        </li>
        <li>
          <B>The audit is free and commits you to nothing.</B> Booking it, or sending a request for it, doesn&rsquo;t
          commit you or us to any work.
        </li>
      </UL>

      <H2>Booking a call</H2>
      <P>
        If you book a time on our booking page, please give your own details and let us know if you can&rsquo;t make it.
        We may move or cancel a call if something comes up, and we&rsquo;ll tell you by email.
      </P>

      <H2>Requests through AI assistants</H2>
      <P>You can ask an AI assistant to look up our services and prices or send us an audit request.</P>
      <UL>
        <li>
          <B>Only ask it to send a request with details that are yours,</B> or that you have permission to share.
        </li>
        <li>
          <B>A request through an assistant books nothing.</B> JD reads it and replies by email to arrange a time.
        </li>
        <li>
          <B>We aren&rsquo;t responsible for what an AI assistant says.</B> If it describes our services or prices
          differently from our website or your signed agreement, our website and your agreement are what count.
        </li>
        <li>
          <B>Your conversation with the assistant is covered by the assistant&rsquo;s own terms and privacy policy,</B> not
          ours.
        </li>
      </UL>

      <H2>Using the site fairly</H2>
      <P>Please don&rsquo;t:</P>
      <UL>
        <li>send false, misleading or someone else&rsquo;s information in a form, booking or request</li>
        <li>send spam, sales pitches or automated submissions through our forms, booking page or connector</li>
        <li>try to break, overload or get around the security of the site, the booking page or the connector</li>
        <li>copy our content for commercial use without asking</li>
      </UL>
      <P>We may block or ignore requests that break these rules.</P>

      <H2>Our content</H2>
      <P>
        The text, images and design of this site belong to {LEGAL_NAME} or are used with permission. You&rsquo;re welcome
        to share links to our pages.
      </P>

      <H2>Accuracy and links</H2>
      <P>
        We work to keep the site accurate, but services, prices and availability can change. The site links to other
        websites we don&rsquo;t control, and we aren&rsquo;t responsible for their content. Names of other companies&rsquo;
        products, such as Jobber, Housecall Pro, ServiceTitan and GoHighLevel, belong to their owners, and we aren&rsquo;t
        affiliated with them.
      </P>

      <H2>Disclaimer</H2>
      <P>
        The website, the booking page and the connector are provided &ldquo;as is&rdquo;. To the extent the law allows, we
        make no promises about them beyond what these terms say. This doesn&rsquo;t affect anything in a signed agreement
        for paid work.
      </P>

      <H2>Limitation of liability</H2>
      <P>
        To the extent the law allows, we aren&rsquo;t liable for indirect or consequential losses from using the website,
        the booking page or the connector, such as lost time or lost data. Nothing here limits our responsibility under a
        signed agreement, or anything the law doesn&rsquo;t allow us to limit.
      </P>

      <H2>Governing law</H2>
      <P>
        These terms are governed by the laws of the State of Michigan. Any dispute about them will be handled in the courts
        of Ingham County, Michigan.
      </P>

      <H2>Privacy</H2>
      <P>
        How we collect and use your information is explained in our Privacy Policy at{' '}
        <Link href="/privacy" className="underline">jaklabs.io/privacy</Link>.
      </P>

      <H2>Changes to these terms</H2>
      <P>
        If we change these terms, we&rsquo;ll post the new version here with a new date. Using the site after a change
        means you accept the new terms.
      </P>

      <H2>Contact us</H2>
      <P>
        {NAME} ({LEGAL_NAME}) · <a href={MAILTO} className="underline">{EMAIL}</a> ·{' '}
        <a href={PHONE_HREF} className="underline">{PHONE_DISPLAY}</a>
      </P>
    </LegalPage>
  )
}
