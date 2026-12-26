import type { Metadata } from 'next'
import { social } from '@/lib/social'
import localFont from 'next/font/local'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SiteChrome } from '@/components/layout/SiteChrome'
import { jsonLd } from '@/lib/jsonLd'
import { EMAIL, PHONE_E164 } from '@/lib/business'
import { ArrivalCapture } from '@/components/layout/ArrivalCapture'

/**
 * Facebook App ID, for fb:app_id.
 *
 * NOT a secret — it is published in the HTML by definition, which is why it
 * lives here rather than in an env var or Secrets Manager.
 *
 * It is also NOT required for link previews, whatever Facebook's sharing
 * debugger says when it lists the property as "missing". The image, title and
 * description all render without it. What it actually buys is attribution:
 * shares of this domain get tied to a Facebook App so they show up in that
 * app's Insights.
 *
 * Empty string means the tag is omitted entirely. That is deliberate — an
 * fb:app_id has to be a real numeric ID for an app you own, and emitting a
 * placeholder or somebody else's number is worse than emitting nothing: it
 * fails validation, or it attributes your shares to a stranger.
 *
 * To turn it on: create an app at developers.facebook.com/apps, copy the App
 * ID, and paste it below. Applied at the root so every page carries it, not
 * just the blog.
 */

/*
 * The site's own type, SELF-HOSTED. Do not restore the Google <link>.
 *
 * Inter and Poppins are font-sans and font-heading in tailwind.config.ts, so
 * they load on EVERY page. They were pulled in by a hand-written
 * <link rel="stylesheet"> to fonts.googleapis.com -- render-blocking, and a
 * third party on the critical path of every visit. It also survived the first
 * pass of this work, because that pass grepped for `next/font/google` and this
 * was a raw tag.
 *
 * Tailwind references these through the CSS variables below rather than by
 * family name -- `sans: ['var(--font-inter)', ...]` -- because a local font gets
 * a generated family name, so the old `sans: ['Inter', ...]` would match nothing
 * and fall through to system-ui with no error anywhere.
 */
const inter = localFont({
  src: [
    { path: '../fonts/Inter/400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/Inter/500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/Inter/600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/Inter/700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = localFont({
  src: [
    { path: '../fonts/Poppins/400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/Poppins/500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/Poppins/600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/Poppins/700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
})

const FB_APP_ID = ''

// ⚠️ ONE STRING, USED TWICE. It was written out twice — the page description
// and the og: description — which is the drift this site keeps paying for; the
// two were identical only because nobody had edited one of them yet.
//
// It ended "Most builds $2,500–$10,000." until 2026-12-13. That sentence was
// not on the page, it was in the SEARCH RESULT: the first thing a stranger read
// about JAK Labs was a price, before the homepage got a word in. JD's call —
// the free Operations Audit comes first and the number comes after. See
// lib/pricing.ts.
const DESC = 'I build the scheduling, quoting and invoicing software that lets a local service business run without its owner. One senior engineer, Lansing, Michigan. Start with a free 30-minute Operations Audit.'

export const metadata: Metadata = {
  metadataBase: new URL('https://jaklabs.io'),
  // A template, so every page gets its own title with the brand appended rather
  // than eight pages sharing one string and competing with each other. Pages
  // that set nothing fall back to `default`.
  title: {
    default: 'Operations Software for Michigan Service Businesses | JAK Labs',
    template: '%s | JAK Labs',
  },
  description: DESC,
  keywords: ['operations software', 'small business software michigan', 'CRM for service business',
             'scheduling software', 'invoicing software', 'Lansing', 'Michigan', 'custom software'],
  alternates: { canonical: '/' },
  ...(FB_APP_ID ? { other: { 'fb:app_id': FB_APP_ID } } : {}),
  // Routed through social() like every other page, so the site card and its alt
  // text live in ONE place. This block used to be written out by hand, which is
  // how /payments came to overwrite it with a card-less copy.
  ...social('image', {
    type: 'website',
    url: 'https://jaklabs.io',
    title: 'Operations Software for Michigan Service Businesses | JAK Labs',
    description: DESC,
  }),
}

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode
}) {
  return (
      <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Sets --svh before paint; see the note on --svh in globals.css. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var w=-1;function s(){var W=innerWidth;if(W===w&&W<768)return;w=W;document.documentElement.style.setProperty('--svh',innerHeight/100+'px')}s();addEventListener('resize',s)})()",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              '@id': 'https://jaklabs.io/#business',
              name: 'JAK Labs',
              legalName: 'Jak Development LLC',
              alternateName: 'JAK Labs',
              url: 'https://jaklabs.io',
              email: EMAIL,
              telephone: PHONE_E164,
              description:
                'Operations software for local service businesses — scheduling, quoting, '
                + 'invoicing and follow-up. One senior engineer based in the Lansing, Michigan area.',
              founder: { '@type': 'Person', name: 'JD Kemp' },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Lansing',
                addressRegion: 'MI',
                addressCountry: 'US',
              },
              areaServed: [
                { '@type': 'State', name: 'Michigan' },
                { '@type': 'City', name: 'Lansing' },
                { '@type': 'City', name: 'East Lansing' },
                { '@type': 'City', name: 'Okemos' },
                { '@type': 'City', name: 'Haslett' },
                { '@type': 'City', name: 'Grand Rapids' },
                { '@type': 'City', name: 'Detroit' },
              ],
              knowsAbout: ['operations software', 'CRM', 'job scheduling', 'invoicing',
                           'small business automation', 'AWS', 'React',
                           'Jobber API', 'Housecall Pro API', 'ServiceTitan API',
                           'GoHighLevel workflows', 'HighLevel API', 'HighLevel MCP server',
                           'QuickBooks Online reconciliation', 'field service management software',
                           'custom integrations for field service software',
                           'connecting ChatGPT and Claude to business software'],
              makesOffer: [
                {
                  '@type': 'Offer',
                  itemOffered: { '@type': 'Service', name: 'Operations Audit' },
                  price: '0',
                  priceCurrency: 'USD',
                  description: 'A free 30-minute review of your site and your process.',
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Custom features and AI for Jobber, Housecall Pro and ServiceTitan',
                    url: 'https://jaklabs.io/connect-ai',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: { '@type': 'Service', name: 'Custom operations software build' },
                  priceCurrency: 'USD',
                  priceSpecification: {
                    '@type': 'PriceSpecification',
                    minPrice: '2500',
                    maxPrice: '10000',
                    priceCurrency: 'USD',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      {/*
        One <head>. There were two, and both shipped to production -- a document
        may have exactly one, and the second existed only to hold the Google
        Fonts <link> that is now gone.
      */}
      <body className="font-sans">
      <SiteChrome><Navbar /></SiteChrome>
      <ArrivalCapture />
      <main>{children}</main>
      <SiteChrome><Footer /></SiteChrome>
      </body>
      </html>
  )
}
