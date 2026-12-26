import type { Metadata } from 'next'
import { social } from '@/lib/social'
import { AUDIT_BOOKING_URL, EMAIL, LEGAL_NAME, MAILTO, NAME, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'
import { LegalPage, H2, H3, P, UL, B } from '@/components/legal/Legal'

/**
 * /privacy: the privacy policy JD approved on 2026-12-26 ("approve the privacy
 * and terms and build the pages"), word for word from
 * ~/Claude Files/JAK Labs/Privacy policy and terms - approved text (2026-12-26).md.
 * Required before the MCP connector can be listed in Claude's directory.
 *
 * ⚠️ NAME, EMAIL, PHONE AND THE BOOKING HOST COME FROM business.ts, not retyped
 * (check-contact.mjs fails a hard-coded email or phone anyway).
 *
 * ⚠️ IT SAYS "NO TRACKING COOKIES AND NO ANALYTICS SCRIPTS", and legal.test.ts
 * fails if an analytics or ad tag appears anywhere in src/ while it does. Change
 * this policy first, with JD's approval, then add the tag.
 *
 * ⚠️ CHANGING THE WORDS IS JD'S CALL. Edit the approved text first, then this
 * page, and move UPDATED to the day the new version goes live.
 */

const UPDATED = '2026-12-26'
const BOOKING = new URL(AUDIT_BOOKING_URL)
const BOOKING_LABEL = `${BOOKING.hostname}${BOOKING.pathname}`

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${NAME} collects, uses and protects your information. We never sell it.`,
  alternates: { canonical: '/privacy' },
  ...social('privacy', {
    type: 'website',
    url: '/privacy',
    title: `Privacy Policy | ${NAME}`,
    description: 'What we collect, why, and who sees it. We never sell it.',
  }),
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated={UPDATED}>
      <H2>Who we are</H2>
      <P>
        {NAME} is the trading name of {LEGAL_NAME}, a Michigan company run by JD Kemp, an independent software engineer
        near Lansing. You can reach us at <a href={MAILTO} className="underline">{EMAIL}</a> or{' '}
        <a href={PHONE_HREF} className="underline">{PHONE_DISPLAY}</a>.
      </P>
      <P>
        This policy covers the information we collect through jaklabs.io, the booking page at {BOOKING_LABEL}, and
        requests made to us through AI assistants. It also covers how we use and protect that information.
      </P>
      <P>
        <B>The short version:</B> we collect what you give us so we can reply, hold the call you booked, and do the work
        you hire us for. We never sell it.
      </P>

      <H2>What we collect</H2>
      <H3>When you contact us or ask for the free Operations Audit</H3>
      <UL>
        <li>Your name and email address, and your phone number if you give it</li>
        <li>Your business name, the software you use, and what you want help with, if you tell us</li>
        <li>How you found us, if you choose to say</li>
      </UL>
      <H3>When you book a call on our booking page</H3>
      <UL>
        <li>The time you pick, your name and email address</li>
        <li>Your company, phone number and what you want fixed, if you add them</li>
      </UL>
      <H3>What we record automatically</H3>
      <UL>
        <li>
          <B>Where you arrived from.</B> We record the name of the website that sent you to us (for example, a search
          engine or an AI assistant), but not the full web address. We also record any campaign tag in the link you
          followed.
        </li>
        <li>
          <B>Basic server logs</B> our hosting provider keeps to run and secure the site, which include your IP address.
        </li>
      </UL>
      <P>We don&rsquo;t take payment card details on jaklabs.io.</P>

      <H2>How we use it</H2>
      <UL>
        <li>To reply to your inquiry, and to confirm and remind you of a call you booked</li>
        <li>To scope, price and deliver work you hire us for, and to invoice and keep records</li>
        <li>To understand which ways of finding us actually work, such as search, referrals or AI assistants</li>
        <li>To keep the website and our systems secure and free of spam</li>
        <li>To meet our legal and tax obligations</li>
      </UL>

      <H2>Who we share it with</H2>
      <P>
        <B>We do not sell your information, and we don&rsquo;t share it with anyone for their own marketing.</B>
      </P>
      <P>We share it only where we need to:</P>
      <UL>
        <li>
          <B>Service providers</B> that run our systems for us under their own security terms: website and data hosting,
          email delivery, and our accounting software for invoices.
        </li>
        <li>
          <B>When the law requires it,</B> or to protect our rights or someone&rsquo;s safety.
        </li>
      </UL>

      <H2>Requests through AI assistants</H2>
      <P>
        You can ask an AI assistant, such as Claude or ChatGPT, to look up our services and prices or send us an audit
        request. When you do:
      </P>
      <UL>
        <li>
          <B>We receive only what the assistant sends us for your request:</B> the same details as our contact form, plus
          a note that it came through an assistant.
        </li>
        <li>
          <B>What you tell the assistant itself is covered by that assistant&rsquo;s own privacy policy,</B> not this one.
          We don&rsquo;t see your conversation.
        </li>
        <li>
          <B>We never send your information back to the assistant.</B> It can see our services and published prices,
          which are public. It can&rsquo;t see any client, inquiry or booking.
        </li>
        <li>
          <B>A request is not a booking or a price.</B> JD reads every request and replies by email.
        </li>
      </UL>

      <H2>Client work</H2>
      <P>
        If you hire us, we may work in your own software and accounts with the access you give us. We use that access only
        for the work you asked for, and our signed agreement with you sets out how we handle your data.
      </P>

      <H2>Cookies and browser storage</H2>
      <P data-policy="no-tracking">
        Our website doesn&rsquo;t set advertising or tracking cookies and runs no analytics scripts. To record where you
        arrived from, it uses your browser&rsquo;s session storage, which is cleared when you close the tab.
      </P>

      <H2>How long we keep it</H2>
      <P>
        We keep inquiries and client records for as long as we need them to reply, do and stand behind the work, and to
        keep the business and tax records the law requires. We protect them with access controls, and only the people who
        need them can see them.
      </P>

      <H2>Your choices</H2>
      <UL>
        <li>
          <B>See, correct or delete:</B> ask us for a copy of the information we hold about you, or ask us to correct or
          delete it. We&rsquo;ll do so unless we&rsquo;re required to keep it, for example on an invoice.
        </li>
        <li>
          <B>Stop contact:</B> tell us to stop contacting you at any time.
        </li>
        <li>
          <B>Leave it out:</B> &ldquo;How did you find me?&rdquo; and the other optional fields can be left blank.
        </li>
      </UL>

      <H2>Children</H2>
      <P>Our services and website are for businesses and adults. We don&rsquo;t knowingly collect information from children under 13.</P>

      <H2>Changes to this policy</H2>
      <P>If we change this policy, we&rsquo;ll post the new version here with a new date.</P>

      <H2>Contact us</H2>
      <P>
        {NAME} ({LEGAL_NAME}) · <a href={MAILTO} className="underline">{EMAIL}</a> ·{' '}
        <a href={PHONE_HREF} className="underline">{PHONE_DISPLAY}</a>
      </P>
    </LegalPage>
  )
}
