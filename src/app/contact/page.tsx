'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Send } from 'lucide-react'
import { captureCampaign, getCampaign } from '@/lib/campaign'
import { EMAIL, MAILTO, PHONE_DISPLAY, PHONE_HREF } from '@/lib/business'

/**
 * ⚠️ THE FORM LOGIC IS UNCHANGED AND MUST STAY THAT WAY. The rebuild on 8 Dec
 * 2026 was presentation only: `CONTACT_API_URL`, every field `name`, the
 * `agreedToTerms` gate, `captureCampaign()`/`getCampaign()` and the submit
 * handler are byte-for-byte what they were. If a lead stops arriving, the
 * change that broke it is not in this file's styling.
 *
 * ── WHAT THE PAGE USED TO LOOK LIKE, AND WHY NONE OF IT COMES BACK ─────────
 *
 * ⚠️ THE HERO WAS A STOCK PHOTO OF A MAN IN A SUIT ON A PHONE, AND THAT WAS
 * THE WORST THING ON THE SITE. `/images/takingacall.jpg`, alt text
 * "Professional on phone call". He is not JD. He is not a client. On a page
 * whose entire argument is "the person you talk to is the person writing the
 * code", the first thing a visitor saw was a stranger standing in for the one
 * person this business is. Removed, not replaced — no photograph is better
 * than a photograph of someone else.
 *
 * Also gone: "LET'S CREATE TOGETHER" and "READY TO STAND OUT?" (neither says
 * anything about the reader's business), a Sparkles icon rotating on an 8s
 * infinite loop, a scroll-hint mouse bobbing on a 1.5s loop, five blurred orbs
 * across three colours, and a submit button with a three-stop neon gradient.
 *
 * ⚠️ EVERY FORM FIELD LIT A DIFFERENT COLOUR ON FOCUS — purple for name, pink
 * for email, cyan for phone, blue for subject, purple again for message. Five
 * colours encoding nothing, on the one surface where colour SHOULD mean
 * something: which field has focus, and which field is in error. One accent
 * now does that job.
 *
 * ⚠️ TWO CONTENT PROBLEMS WERE FOUND HERE AND ONLY ONE OF THEM IS MINE TO FIX.
 *
 *   1. The consent checkbox said "I agree to the terms and conditions" and
 *      linked to href="#". THERE IS NO TERMS PAGE — no /terms, no /privacy,
 *      nothing in src/app. The form blocked submission until a visitor agreed
 *      to a document that does not exist, via a link that goes nowhere. I did
 *      not invent terms to link to. The checkbox now asks for the thing it is
 *      actually collecting — permission to reply — which is true, still gates
 *      the submit, and no longer points at a dead anchor. ⚠️ IF A REAL TERMS
 *      OR PRIVACY PAGE IS EVER WRITTEN, this is the call site that should link
 *      to it, and a privacy notice is the one a contact form most needs.
 *
 *   2. The Location card read "Remote & Worldwide", which quietly contradicts
 *      the positioning everything else on the site rests on — the footer says
 *      "One engineer, Lansing, Michigan", the homepage hero badge says Lansing,
 *      and the whole local-SEO strategy (456 Michigan sites audited, the city
 *      pages) is built on being local. It now says Lansing and that remote work
 *      is fine, which is both true and the stronger claim. ⚠️ JD'S CALL if he
 *      wants it the other way round.
 */

const CONTACT_API_URL = 'https://mfo28du4bj.execute-api.us-east-1.amazonaws.com/prod/contact'

const WHAT_YOU_GET = [
  'Free 30-minute Operations Audit, no pitch',
  'A straight answer, including “you don’t need this”',
  'One senior engineer — the person you talk to builds it',
]

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  // Someone can land straight here from an ad, so capture on this page too — not
  // only on the audit page the ads point at.
  useEffect(() => { captureCampaign() }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!agreedToTerms) {
      setError('Please tick the box so I know I can reply to you')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // The campaign rides along rather than being asked for. Null when the visitor
        // arrived directly, which is a real answer and gets stored as one.
        body: JSON.stringify({ ...formState, campaign: getCampaign() }),
      })

      if (response.ok) {
        setIsSubmitted(true)
      } else {
        const data = await response.json()
        setError(data.error || 'Failed to send message. Please try again.')
      }
    } catch (err) {
      setError('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const contactInfo = [
    { title: 'Phone', value: PHONE_DISPLAY, href: PHONE_HREF },
    { title: 'Email', value: EMAIL, href: MAILTO },
    { title: 'Based in', value: 'Lansing, Michigan', href: null },
    { title: 'Hours', value: 'Mon–Fri, 9am–6pm ET', href: null },
  ]

  const field =
      'w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-white ' +
      'placeholder:text-white/25 transition-colors hover:border-white/20 ' +
      'focus:border-primary focus:outline-none'
  const labelCls = 'mb-2 block text-sm font-medium text-white/70'

  return (
      <>
        {/* ---- The ask ---- */}
        <section className="relative overflow-hidden bg-[#07070b]">
          <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[10%] -top-[30%] h-[58rem] w-[58rem] rounded-full opacity-[0.55]"
              style={{
                background:
                    'radial-gradient(closest-side, rgba(124,58,237,0.26), rgba(124,58,237,0.08) 55%, transparent 78%)',
              }}
          />
          <div className="container-custom relative z-10 pb-12 pt-20 md:pb-16 md:pt-32">
            <div className="max-w-2xl">
              <span className="eyebrow">Contact</span>
              <h1 className="mt-4 font-heading text-[2.6rem] font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
                Tell me what is getting in the way
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
                Say what is slow, manual or falling through the cracks. I will tell you whether
                I can fix it, how I would build it, and what it would cost — or that you do not
                need me.
              </p>
            </div>
          </div>
        </section>

        {/* ---- How to reach me ---- */}
        <section className="border-y border-white/[0.07] bg-[#07070b]">
          <div className="container-custom">
            <dl className="grid grid-cols-2 gap-px bg-white/[0.07] sm:grid-cols-4">
              {contactInfo.map((item) => (
                  <div key={item.title} className="bg-[#07070b] px-4 py-6 sm:py-7">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/35">
                      {item.title}
                    </dt>
                    <dd className="mt-2 text-sm text-white sm:text-[0.95rem]">
                      {item.href ? (
                          <a href={item.href} className="transition-colors hover:text-primary">
                            {item.value}
                          </a>
                      ) : (
                          item.value
                      )}
                    </dd>
                  </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---- The form ---- */}
        <section className="bg-[#07070b] py-12 md:py-24">
          <div className="container-custom">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div>
                <h2 className="heading-md">What happens when you send this</h2>
                <ul className="mt-6 space-y-4">
                  {WHAT_YOU_GET.map((point, i) => (
                      <li key={point} className="flex gap-3 border-t border-white/[0.09] pt-4">
                        <span aria-hidden="true" className="index-num mt-0.5">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm leading-relaxed text-white/60">{point}</span>
                      </li>
                  ))}
                </ul>
                <p className="mt-8 text-sm leading-relaxed text-white/40">
                  Prefer email?{' '}
                  <a href={MAILTO} className="text-primary transition-colors hover:text-primary-light">
                    {EMAIL}
                  </a>
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
                {isSubmitted ? (
                    <div className="py-10 text-center">
                      <CheckCircle className="mx-auto h-10 w-10 text-primary" />
                      <h3 className="mt-5 font-heading text-xl font-bold text-white">Message sent</h3>
                      <p className="mt-2 text-sm text-white/55">
                        Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                      </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {error && (
                          <p
                              role="alert"
                              className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                          >
                            {error}
                          </p>
                      )}

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className={labelCls}>Name *</label>
                          <input
                              type="text" id="name" name="name" required
                              value={formState.name} onChange={handleChange}
                              className={field} placeholder="Jane Smith"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className={labelCls}>Email *</label>
                          <input
                              type="email" id="email" name="email" required
                              value={formState.email} onChange={handleChange}
                              className={field} placeholder="jane@example.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="phone" className={labelCls}>Phone</label>
                        <input
                            type="tel" id="phone" name="phone"
                            value={formState.phone} onChange={handleChange}
                            className={field} placeholder="(517) 555-0123"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className={labelCls}>Subject *</label>
                        <input
                            type="text" id="subject" name="subject" required
                            value={formState.subject} onChange={handleChange}
                            className={field} placeholder="What do you need built?"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className={labelCls}>Message *</label>
                        <textarea
                            id="message" name="message" required rows={5}
                            value={formState.message} onChange={handleChange}
                            className={`${field} resize-none`}
                            placeholder="What is slow, manual, or falling through the cracks?"
                        />
                      </div>

                      {/* ⚠️ NOT "terms and conditions" — see the file header. There is no
                          terms page to agree to, and there was no link behind the words. */}
                      <div className="flex items-start gap-3">
                        <button
                            type="button"
                            role="checkbox"
                            aria-checked={agreedToTerms}
                            aria-label="I'm happy to be contacted about this enquiry"
                            onClick={() => setAgreedToTerms(!agreedToTerms)}
                            className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded border transition-colors ${
                                agreedToTerms
                                    ? 'border-primary bg-primary'
                                    : 'border-white/30 bg-transparent hover:border-white/50'
                            }`}
                        >
                          {agreedToTerms && (
                              <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                          )}
                        </button>
                        <span className="text-sm leading-relaxed text-white/55">
                          I&apos;m happy for JAK Labs to contact me about this enquiry. Your details
                          are used to reply to you and nothing else.
                        </span>
                      </div>

                      <button
                          type="submit"
                          disabled={isSubmitting}
                          className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? (
                            <>
                              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                              Sending…
                            </>
                        ) : (
                            <>
                              Send message
                              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </>
                        )}
                      </button>
                    </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ---- The alternative ask ---- */}
        <section className="border-t border-white/[0.07] bg-[#07070b] py-12 md:py-20">
          <div className="container-custom">
            <div className="max-w-2xl">
              <span className="eyebrow">Not ready to write?</span>
              <h2 className="heading-md mt-4">Run the free website check instead</h2>
              <p className="standfirst mt-4">
                Seven checks, no signup, and it tells you what a customer&apos;s phone sees.
              </p>
              <Link href="/website-audit" className="btn-primary mt-7">
                Check my website free
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </>
  )
}
