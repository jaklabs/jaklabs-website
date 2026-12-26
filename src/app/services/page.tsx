'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { SCREENS, PRIVACY_NOTE } from '@/lib/screens'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { OFFERS, subtitle } from '@/lib/offers'
import { PRODUCTS, type ProductKey } from '@/lib/products'

// True and checkable. The previous set — 125+ projects, 150+ clients served,
// 100% satisfaction — was invented, and a fabricated number is the cheapest
// possible thing for a prospect to disprove.
const stats = [
    { value: '456', label: 'MICHIGAN SITES AUDITED' },
    { value: '7', label: 'CHECKS, FREE, NO SIGNUP' },
    { value: '1', label: 'ENGINEER ON YOUR PROJECT' },
    { value: '30 MIN', label: 'FREE OPERATIONS AUDIT' },
]

// Four service areas, each its own pillar. The hrefs are anchors into the
// packages below rather than /services/<slug> pages — those never existed and
// every one of them was a dead link.
/**
 * ⚠️ EVERY `subtitle` SAYS "one-time" AND "delivered in", AND BOTH WORDS ARE LOAD-BEARING.
 *
 * This read `$1,500 flat · about a week` until 2026-10-15, and a reader in a
 * Facebook group quoted it back as **"1500 / week (about)"** — he parsed the
 * middot as "per" and the duration as the billing period, then said the pricing
 * sounded "unsure and open to charging more". A one-off audit was being read as
 * a $6,000-a-month retainer.
 *
 * "flat" only denies HOURLY billing; it does not deny a RECURRING one, which is
 * the reading that actually happened. "one-time" denies it, and "delivered in"
 * re-labels the duration as a lead time instead of a billing period. Keep both
 * on every line, including the "From $X" ones — a range is not self-evidently
 * a total.
 *
 * The lesson generalises past this file: a price and a duration side by side
 * are read as a RATE unless something in between forbids it.
 */
const services = [
    { id: 'ai-reliability', title: 'AI Reliability Audit', description: 'Your AI feature reviewed before it ships a wrong or unsafe answer. Eval harness, retrieval gates, a prioritized fix list.', href: '#ai-reliability' },
    { id: 'llm-sprint', title: 'LLM Integration Sprint', description: 'One production-ready AI feature, built end-to-end on your stack and your data — with the gates that keep it honest.', href: '#llm-sprint' },
    { id: 'ops-automation', title: 'Ops-Automation Build', description: 'One manual workflow automated: lead intake to ticketing to invoicing, receipt OCR, accounting sync. The Haslett build.', href: '#ops-automation' },
    { id: 'local-seo', title: 'Local SEO Audit', description: 'Why a local business does not show up, in priority order — technical, local pack and structure. Fixed price, no retainer.', href: '#local-seo' },
    { id: 'front-office', title: 'Front Office', description: 'The follow-up happens without you remembering it — inquiries answered, quotes chased, invoices followed. You approve; you never write it.', href: '#front-office' },
    { id: 'embedded', title: 'Embedded Engineering', description: 'I join your team for a stretch and ship on your real systems. Forward-deployed, monthly, no recruiter.', href: '#embedded' },
]

// The offers ladder: Audit → Build → Retainer.
//
// ⚠️ THE PRICES CAME OFF THIS PAGE ON 2026-12-13, JD's call, and this comment
// used to argue the opposite: "prices are on the page on purpose — the whole
// positioning rests on published pricing, and a prospect who has to book a call
// to learn a number usually just leaves". Worth keeping, because the objection
// is real and the answer to it is structural rather than a change of mind: the
// front door is not a call. The 30-minute Operations Audit and the 7-check
// website review are free, need no signup, and are already how this page asks
// people in. So the ask is not "ring me to hear a number", it is "take the free
// audit and the scope comes out of what it finds" — which is the argument
// lib/pricing.ts already made for Front Office, now applied to all of them.
//
// Everything claimed here is something JD has actually shipped. The telehealth
// platform is BUILT AND OWNED with no live tenant; it is never described as a
// client engagement.
const pricingPlans = [
    {
        id: 'ai-reliability',
        title: 'AI Reliability Audit',
        subtitle: subtitle(OFFERS.aiReliability),
        description: 'You have an AI feature in or near production and no way to know whether it is about to say something wrong.',
        depth:
            'The failure this catches is not a crash. It is a model answering confidently in a case '
            + 'nobody wrote a test for — a refund policy it half-remembers, a dosage it retrieved from '
            + 'the wrong document, a name it filled in because the field was blank. Those do not raise '
            + 'an error and they do not show up in your logs as anything but a successful request. So '
            + 'the week is spent building the thing that WOULD have caught it: a harness that runs your '
            + 'real inputs and scores the answers, gates on retrieval quality, and an honest list of '
            + 'the places where output reaches a person without ever being checked. You keep the '
            + 'harness. It is the part that keeps paying after I have gone.',
        products: ['telehealth'] as ProductKey[],
        color: 'neon-cyan',
        features: [
            { category: 'What I review', items: ['Prompts, retrieval and data flow end to end', 'Failure modes — where it breaks and how quietly', 'What reaches a user without being checked'] },
            { category: 'What you get', items: ['An evaluation-harness design for your system', 'Retrieval-quality gate recommendations', 'A prioritized, plain-English fix list', 'A 45-minute walkthrough'] },
            { category: 'Why me', items: ['I built a PHI-grade reliability layer for a HIPAA telehealth platform', 'Eval + retrieval gates that verify output before it could reach a patient'] },
            { category: 'What happens next', items: ['The fix list is the scope for a build — priced separately, never assumed'] },
        ]
    },
    {
        // Added 2026-09-20, and it REVERSES a deliberate decision — /seo-marketing
        // was 301'd to this page because "ranking for work you cannot take is
        // worse than not ranking". JD now takes it, so the redirect comes off.
        //
        // ⚠️ SOLD AS A ONE-OFF, NEVER A RETAINER. That was the explicit choice:
        // fixed scope and one price, like everything else here. An SEO
        // retainer is the one shape that commits time every month and is hardest
        // to walk back once sold.
        //
        // ⚠️ NO RANKING PROMISES, EVER. "First page" and "#1 for your keyword"
        // are outcomes no one controls, and the FTC treats an unsubstantiated
        // outcome claim as deceptive regardless of intent. Everything under
        // "What you get" is a deliverable; nothing is a result.
        //
        // The proof under "Why me" is all registered in content-engine/facts.toml:
        // 456 sites swept, 154 with no tappable phone number, 217 console errors.
        // That is a real corpus, gathered with tooling on this site, and it is
        // stronger than any testimonial because a reader can run the free audit
        // against their own site and see the same machine work.
        id: 'local-seo',
        title: 'Local SEO Audit',
        subtitle: subtitle(OFFERS.localSeo),
        description: 'You are a local business, you know people search for what you do, and you are not the one they find.',
        depth:
            'I swept 456 Michigan business sites with my own tooling and read every result, so this '
            + 'is not a template report with your domain pasted at the top. 154 of those sites had no '
            + 'tappable phone number on a phone — a customer standing in their kitchen could not call '
            + 'the business without typing the number by hand. That is the kind of thing this finds: '
            + 'the technical floor, the Google Business Profile and local pack that actually decide who '
            + 'shows up locally, and what your page structure tells a search engine you are about. '
            + 'Every item comes back as a specific page and a specific line to change, in an order, '
            + 'worst first — and nothing in it is a promise about a ranking, because nobody controls '
            + 'that and anyone who says otherwise is selling you something.',
        products: ['websiteAudit'] as ProductKey[],
        color: 'neon-cyan',
        features: [
            { category: 'What I check', items: ['The technical floor — speed, mobile, whether Google can index you at all', 'Google Business Profile and the local pack, which is what actually ranks locally', 'Page structure and internal links — what your site says it is about', 'Whether a phone on a phone can tap to call you'] },
            { category: 'What you get', items: ['A prioritized fix list, worst-first, in plain English', 'The specific pages and the specific lines to change', 'A 45-minute walkthrough of why each one matters', 'Everything written so your own developer could do it'] },
            { category: 'Why me', items: ['I swept 456 Michigan business sites with my own tooling and read every result', '154 of them had no tappable phone number on a mobile screen', 'I run a local service business, so I know which of these actually costs a call'] },
            { category: 'What this is not', items: ['Not a retainer, and not a ranking promise — nobody can sell you a position', 'The fixes are quoted separately if you want me to do them, never assumed'] },
        ]
    },
    {
        id: 'llm-sprint',
        title: 'LLM Integration Sprint',
        subtitle: subtitle(OFFERS.llmSprint),
        description: 'You want a real AI feature — a chatbot, document processing, a copilot — and you have no AI engineer in-house.',
        depth:
            'Two to four weeks, one workflow, deployed. The scope is deliberately one thing done '
            + 'properly rather than a platform half-built, because the second shape is how an AI '
            + 'project becomes a demo that never ships. It runs on your stack and your data — not a '
            + 'sandbox that works until it meets reality — and it arrives with the evaluation gates '
            + 'from the audit baked in, so you can tell whether it is still right in March. You own the '
            + 'code and the prompts, and I write down how it works for whoever maintains it next, which '
            + 'may well be you.',
        products: ['telehealth', 'aura'] as ProductKey[],
        color: 'neon-pink',
        featured: true,
        features: [
            { category: 'What gets built', items: ['One production-ready LLM feature, end to end', 'Integrated with your actual stack, not a sandbox', 'Deployed, documented, and handed over'] },
            { category: 'Built in from the start', items: ['Evaluation gates before anything reaches a user', 'Retrieval quality measured, not assumed', 'Controlled agent state — no unbounded loops'] },
            { category: 'Why me', items: ['I ship LLM features into live production, not demos', 'Claude-vision receipt OCR running inside a live CRM', 'The reliability layer is the part I care most about'] },
            { category: 'Fixed scope', items: ['One feature, one price, agreed before I start'] },
        ]
    },
    {
        id: 'ops-automation',
        title: 'Ops-Automation Build',
        subtitle: subtitle(OFFERS.opsAutomation),
        description: 'Your team is drowning in manual work that a system should be doing. This is the build I did for my own business first.',
        depth:
            'This is the build I did for my own company before I sold it to anybody. Inquiries arrive '
            + 'by email, by form and by phone and become tickets with the job details already attached; '
            + 'work orders that no product has a name for get read and scheduled; invoices are raised '
            + 'from completed work rather than from somebody’s memory; receipts are read and filed; the '
            + 'books reconcile. $285K invoiced and 3,648 transactions auto-categorized through it, and '
            + 'about 140 hours of admin removed from my own week. The point is not the '
            + 'automation. It is that the business stops depending on one person being available.',
        products: ['opsPlatform', 'ballast', 'payments'] as ProductKey[],
        color: 'neon-purple',
        features: [
            { category: 'What gets automated', items: ['Lead intake → ticketing → scheduling → invoicing', 'Receipt and document OCR', 'QuickBooks / Plaid sync and clean books', 'The follow-up that only happens when someone remembers'] },
            { category: 'Built on your stack', items: ['Your tools where they work, replaced where they do not', 'AWS, Terraform-managed', 'Yours to keep — no platform lock-in'] },
            { category: 'Why me', items: ['I built exactly this for Haslett Handyman and I still operate it', '$285K invoiced, 99% of it collected or not yet due', '3,648 transactions auto-categorized', '~140 hours of admin removed'] },
            { category: 'Optional after', items: [`${subtitle(OFFERS.support)} — to keep it running, improved and supported`] },
            { category: 'Or have it run for you', items: ['Front Office, below — the follow-up happens without you remembering it'] },
        ]
    },
    {
        id: 'front-office',
        title: 'Front Office',
        subtitle: subtitle(OFFERS.frontOffice),
        description: 'The work your office does between jobs — answering, chasing, following up — happens whether or not anyone remembers it. This runs my own business.',
        depth:
            'The follow-up is the work that only gets done when someone remembers, which means it '
            + 'gets done when things are quiet and not when they are busy — exactly backwards. '
            + 'Inquiries answered, quotes chased, invoices followed up, review requests sent: it runs '
            + 'whether or not anyone is thinking about it. You read every message before it goes; '
            + 'nothing is sent in your name that you have not seen. Priced per business rather than per '
            + 'message, because a handyman fielding forty inquiries a month and a med spa fielding four '
            + 'hundred are not the same job, and a volume table prices the thing by message count when '
            + 'what you are actually buying is \u201cnobody gets missed\u201d.',
        products: ['payments'] as ProductKey[],
        color: 'neon-purple',
        features: [
            { category: 'What gets handled', items: ['Every new inquiry picked up and answered', 'Every quote chased until there is an answer', 'Invoices followed up without you chasing them', 'Replies read and routed, not left sitting in an inbox'] },
            // ⚠️ THIS IS THE DIFFERENTIATOR AND IT IS A DECIDED POSITION, not copy.
            // JD, 2026-11-07: the approval gate stays whole, no auto-approve
            // (foundation-agent/DECISIONS.md). The commoditised tier of this market
            // cannot say it, so it belongs on the page — and if the gate is ever
            // lowered, this block has to come off with it.
            { category: 'You stay in control', items: ['Nothing a customer sees goes out until you have read it', 'You approve from your phone — you never write the message', 'One tap clears a whole morning of them'] },
            { category: 'Why me', items: ['It runs my own business before it runs yours', '93 scheduled automations, 19 of them moving real money', '$285K invoiced through software I wrote and still operate', '~140 hours of admin removed'] },
            { category: 'How it is priced', items: ['Starts with the free 30-minute Operations Audit', 'The scope — and the price — comes out of what that finds', 'Monthly, cancel with notice. The build that sets it up is priced separately'] },
        ]
    },
    {
        id: 'embedded',
        title: 'Embedded Engineering',
        subtitle: 'Monthly retainer · fractional',
        description: 'You need an engineer inside the business for a stretch — not a contractor lobbing code over a wall.',
        depth:
            'Forward-deployed, in the sense the term is actually used: I work inside your business '
            + 'for a stretch, learn the domain the way your staff know it, and ship on your real '
            + 'systems rather than on a sanitised copy. That means standups if you have them, your '
            + 'repository, your deploys and your on-call reality. It suits a team that has more work '
            + 'than engineers and does not want a recruiter, a six-week ramp or a contractor lobbing '
            + 'code over a wall. It starts with the free Operations Audit like everything else, because '
            + 'neither of us should commit a month to the wrong thing.',
        products: ['hoodDev', 'opsPlatform'] as ProductKey[],
        color: 'neon-purple',
        features: [
            { category: 'How it works', items: ['I embed with your team for a defined period', 'I learn your domain and your data before I build', 'I ship on your real systems, and I support what I ship'] },
            { category: 'What it suits', items: ['A backlog nobody has time to own', 'An AI or automation project that keeps stalling', 'A team with real ops and no in-house AI engineering'] },
            { category: 'Why me', items: ['I run a business as well as building software, so I speak both', 'One senior engineer — the person you talk to writes the code'] },
            { category: 'Terms', items: ['Monthly, cancel with notice, scope agreed each cycle'] },
        ]
    },
]

function ServiceRow({ service, index, hoveredService, setHoveredService, servicesInView }: { service: typeof services[0]; index: number; hoveredService: string | null; setHoveredService: (id: string | null) => void; servicesInView: boolean }) {
    const rowRef = useRef(null)
    const isInView = useInView(rowRef, { once: false, margin: '-40% 0px -40% 0px' })
    const [isMobile, setIsMobile] = useState(false)
    useEffect(() => { const checkMobile = () => setIsMobile(window.innerWidth < 768); checkMobile(); window.addEventListener('resize', checkMobile); return () => window.removeEventListener('resize', checkMobile) }, [])
    const isActive = isMobile ? isInView : hoveredService === service.id

    return (
        <motion.div ref={rowRef} initial={{ opacity: 0, y: 20 }} animate={servicesInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }}>
            <Link href={service.href} onMouseEnter={() => setHoveredService(service.id)} onMouseLeave={() => setHoveredService(null)} className="block group">
                <div className={`relative py-8 px-6 border-b border-white/10 transition-all duration-500 ease-out ${isActive ? 'bg-gradient-to-r from-neon-purple/20 via-neon-pink/10 to-transparent shadow-[0_0_60px_rgba(191,90,242,0.3)]' : 'bg-transparent'}`}>
                    <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-500 ${isActive ? 'bg-gradient-to-b from-neon-purple via-neon-pink to-neon-cyan shadow-[0_0_20px_rgba(191,90,242,0.8)]' : 'bg-transparent'}`} />
                    <div className="flex items-center justify-between">
                        <div className="flex-1">
                            <h3 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-2 transition-all duration-500 ${isActive ? 'text-white' : 'text-white/70'}`}>{service.title}</h3>
                            <p className={`text-sm md:text-base max-w-2xl transition-all duration-500 ${isActive ? 'text-white/80' : 'text-white/40'}`}>{service.description}</p>
                        </div>
                        <div className={`ml-4 p-4 rounded-full transition-all duration-500 ${isActive ? 'bg-neon-purple shadow-[0_0_30px_rgba(191,90,242,0.6)] scale-110' : 'bg-white/5'}`}>
                            <ArrowUpRight className={`w-6 h-6 md:w-8 md:h-8 transition-all duration-500 ${isActive ? 'text-white rotate-45' : 'text-white/40'}`} />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}

// The two cards and the parallax panel below showed stock photos until 20 Dec
// 2026. They now show the software itself (customer data changed, see
// lib/screens.ts): a page selling builds should show a build.
function PhotoCard({ image, alt, label, isRight = false }: { image: string; alt: string; label: string; isRight?: boolean }) {
    const cardRef = useRef(null)
    const isInView = useInView(cardRef, { once: false, margin: '-30% 0px -30% 0px' })
    const [isHovered, setIsHovered] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    useEffect(() => { const checkMobile = () => setIsMobile(window.innerWidth < 768); checkMobile(); window.addEventListener('resize', checkMobile); return () => window.removeEventListener('resize', checkMobile) }, [])
    const isActive = isMobile ? isInView : isHovered

    return (
        <motion.div ref={cardRef} initial={{ opacity: 0, x: isRight ? 50 : -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative overflow-hidden cursor-pointer" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <div className="relative aspect-[4/3] overflow-hidden">
                <motion.div animate={{ scale: isActive ? 1.1 : 1 }} transition={{ duration: 0.6, ease: 'easeOut' as const }} className="absolute inset-0">
                    <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-left-top" />
                </motion.div>
                <motion.div animate={{ opacity: isActive ? 0.3 : 0.6 }} transition={{ duration: 0.4 }} className="absolute inset-0 bg-black" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.h3 animate={{ scale: isActive ? 1.1 : 1, opacity: isActive ? 1 : 0.7 }} transition={{ duration: 0.4 }} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wider">{label}</motion.h3>
                </div>
                <motion.div animate={{ opacity: isActive ? 1 : 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 shadow-[inset_0_0_60px_rgba(191,90,242,0.3)] pointer-events-none" />
            </div>
        </motion.div>
    )
}

function PricingCard({ plan, index }: { plan: typeof pricingPlans[0]; index: number }) {
    const cardRef = useRef(null)
    const isInView = useInView(cardRef, { once: false, margin: '-20% 0px -20% 0px' })
    const [isHovered, setIsHovered] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    useEffect(() => { const checkMobile = () => setIsMobile(window.innerWidth < 1024); checkMobile(); window.addEventListener('resize', checkMobile); return () => window.removeEventListener('resize', checkMobile) }, [])
    const isActive = isMobile ? isInView : isHovered

    const colorClasses = {
        'neon-purple': { border: 'border-neon-purple/50', glow: 'shadow-[0_0_60px_rgba(191,90,242,0.3)]', text: 'text-neon-purple', bg: 'bg-neon-purple' },
        'neon-pink': { border: 'border-neon-pink/50', glow: 'shadow-[0_0_60px_rgba(255,45,146,0.3)]', text: 'text-neon-pink', bg: 'bg-neon-pink' },
        'neon-cyan': { border: 'border-neon-cyan/50', glow: 'shadow-[0_0_60px_rgba(0,255,255,0.3)]', text: 'text-neon-cyan', bg: 'bg-neon-cyan' },
    }
    const colors = colorClasses[plan.color as keyof typeof colorClasses]

    return (
        <motion.div id={plan.id} ref={cardRef} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.15 }} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} className={`relative rounded-2xl border transition-all duration-500 bg-secondary/50 ${isActive ? `${colors.border} ${colors.glow} scale-[1.02]` : 'border-white/10'} ${plan.featured ? 'lg:-mt-4 lg:mb-4' : ''}`}>
            {/* "Most Popular" removed 19 Dec 2026: no sales data behind it, so it was an invented claim. Restore only from real numbers. */}
            <div className="p-6 md:p-8 mobile-center">
                <div className="text-center mb-6 pb-6 border-b border-white/10">
                    <h3 className={`text-2xl md:text-3xl font-bold mb-2 transition-colors duration-300 ${isActive ? colors.text : 'text-white'}`}>{plan.title}</h3>
                    <p className="text-sm text-white/50 uppercase tracking-wider mb-3">{plan.subtitle}</p>
                    <p className="text-white/60 text-sm">{plan.description}</p>
                </div>

                {/* ⚠️ THE LONG PARAGRAPH IS THE POINT, NOT FILLER. JD, 13 Dec:
                    "talk more in depth about the services". The bullets below
                    say what you GET; this says what the work actually is and
                    what failure it is aimed at, which is the thing a buyer is
                    trying to work out and the thing bullet lists are worst at.
                    Left-aligned on purpose — centered prose at this length is
                    unreadable, and `mobile-center` on the wrapper would
                    otherwise center it on a phone. */}
                <p className="mb-8 text-left text-sm leading-relaxed text-white/60">{plan.depth}</p>
                <div className="space-y-6 mb-8">
                    {plan.features.map((feature, idx) => (
                        <div key={idx}>
                            <h4 className={`font-semibold mb-3 ${colors.text}`}>{feature.category}</h4>
                            {/* The marker is pinned and only the TEXT centres (flex-1).
                                Centring the whole row instead put every row's left edge
                                somewhere different and the bullets came out as a staircase. */}
                            <ul className="space-y-2">
                                {feature.items.map((item, itemIdx) => (
                                    <li key={itemIdx} className="flex items-start gap-2 text-sm text-white/70"><span className={`mt-1 shrink-0 ${colors.text}`}>✦</span><span className="flex-1">{item}</span></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                {/* What already exists that touches this service. A buyer
                    reading about a build should be able to see the thing I
                    built, and each product carries its own status from
                    lib/products.ts rather than a word invented here. */}
                {plan.products.length > 0 && (
                    <div className="mb-6 border-t border-white/10 pt-6 text-left">
                        <h4 className={`mb-3 font-semibold ${colors.text}`}>Already built</h4>
                        <ul className="space-y-3">
                            {plan.products.map((key) => (
                                <li key={key}>
                                    <Link href={PRODUCTS[key].href} className="group flex items-start gap-2 text-sm">
                                        <span className={`mt-1 shrink-0 ${colors.text}`}>&rarr;</span>
                                        <span className="flex-1">
                                            <span className="font-medium text-white group-hover:underline">{PRODUCTS[key].name}</span>
                                            <span className="text-white/40"> — {PRODUCTS[key].status}</span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <Link href="/contact" className={`block w-full py-4 rounded-xl font-medium text-center transition-all duration-300 ${isActive ? `${colors.bg} text-white shadow-lg` : 'bg-white/5 text-white hover:bg-white/10'}`}>Start with the free Operations Audit</Link>
            </div>
        </motion.div>
    )
}

function PricingSection() {
    const textRef = useRef(null)
    const { scrollYProgress } = useScroll({ target: textRef, offset: ['start end', 'end start'] })
    const text1X = useTransform(scrollYProgress, [0, 1], [-200, 200])
    const text2X = useTransform(scrollYProgress, [0, 1], [200, -200])
    const text3X = useTransform(scrollYProgress, [0, 1], [-100, 100])

    return (
        <section className="section-padding overflow-hidden">
            <div ref={textRef} className="mb-16 space-y-2">
                <motion.div style={{ x: text1X }} className="whitespace-nowrap"><span className="text-5xl md:text-7xl lg:text-8xl font-bold text-white/10">AI RELIABILITY • EVAL HARNESSES • RETRIEVAL GATES •</span></motion.div>
                <motion.div style={{ x: text2X }} className="whitespace-nowrap"><span className="text-5xl md:text-7xl lg:text-8xl font-bold text-gradient-neon">LLM FEATURES • OPS AUTOMATION • EMBEDDED •</span></motion.div>
                <motion.div style={{ x: text3X }} className="whitespace-nowrap"><span className="text-5xl md:text-7xl lg:text-8xl font-bold text-white/10">SHIPPED • MEASURED • YOURS TO KEEP •</span></motion.div>
            </div>
            <div className="container-custom">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
                    <p className="subheading mb-4">TAILORED SOLUTIONS</p>
                    <h2 className="heading-lg mb-4">My <span className="text-gradient-neon">Service Packages</span></h2>
                    <p className="text-white/60 max-w-2xl mx-auto">Every niche has different needs. I start with a free 30-minute Operations Audit — I walk your site and your process the way a customer would, and create a custom solution that drives real results.</p>
                </motion.div>
                <div className="grid md:grid-cols-2 gap-6 lg:gap-8" id="packages">
                    {pricingPlans.map((plan, index) => (<PricingCard key={plan.id} plan={plan} index={index} />))}
                </div>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="text-center mt-12 p-6 rounded-2xl bg-secondary/50 border border-white/10">
                    <p className="text-white/80 mb-2"><span className="text-neon-purple font-semibold">Strategy Note:</span> Software should be the last resort, not the first.</p>
                    <p className="text-white/60 text-sm">Instead of one-size-fits-all packages, I start by finding out whether you need software at all, and what it would actually cost. If a reminder and a template solve it, that is what I will tell you. Otherwise we scope the real needs and build a custom solution that actually moves the needle for your business.</p>
                </motion.div>
            </div>
        </section>
    )
}

function StrategyAnalyticsSection() {
    const textRef = useRef(null)
    const { scrollYProgress } = useScroll({ target: textRef, offset: ['start end', 'end start'] })
    const textX = useTransform(scrollYProgress, [0, 1], [200, -200])

    return (
        <section className="section-padding bg-secondary/30">
            <div className="container-custom">
                <div className="grid md:grid-cols-2 gap-4 md:gap-8 mb-16">
                    <PhotoCard image={SCREENS.crmDashboard.src} alt={SCREENS.crmDashboard.alt} label="THE OFFICE" isRight={false} />
                    <PhotoCard image={SCREENS.crmScorePillars.src} alt={SCREENS.crmScorePillars.alt} label="THE NUMBERS" isRight={true} />
                </div>
                <p className="-mt-12 mb-16 text-sm text-white/45">Screens from the system I built for my own handyman company. {PRIVACY_NOTE}</p>
                <div ref={textRef} className="overflow-hidden py-16">
                    <motion.div style={{ x: textX }} className="whitespace-nowrap">
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold">
                            <span className="text-white/90">TRANSFORMING IDEAS INTO </span>
                            <span className="text-gradient-neon">DIGITAL EXCELLENCE</span>
                            <span className="text-white/90"> — WHERE STRATEGY MEETS </span>
                            <span className="text-gradient-neon">INNOVATION</span>
                        </h2>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default function ServicesPage() {
    const heroRef = useRef(null)
    const statsRef = useRef(null)
    const teamRef = useRef<HTMLDivElement>(null)
    const servicesRef = useRef(null)
    const heroInView = useInView(heroRef, { once: true })
    const statsInView = useInView(statsRef, { once: true, margin: '-100px' })
    const servicesInView = useInView(servicesRef, { once: true, margin: '-100px' })
    const { scrollYProgress } = useScroll({ target: teamRef, offset: ['start end', 'end start'] })
    const teamY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [hoveredService, setHoveredService] = useState<string | null>(null)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => { setMousePosition({ x: (e.clientX / window.innerWidth - 0.5) * 20, y: (e.clientY / window.innerHeight - 0.5) * 20 }) }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <>
            {/* Hero Section with gradient background and floating neon orbs */}
            <section ref={heroRef} className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                {/* Animated background gradient - matches homepage */}
                <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background" />

                {/* Floating neon orbs */}
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-2xl"
                    />
                    <motion.div
                        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-1/3 right-1/4 w-80 h-80 bg-neon-pink/20 rounded-full blur-2xl"
                    />
                    <motion.div
                        animate={{ x: [0, 25, 0], y: [0, 25, 0] }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-neon-cyan/15 rounded-full blur-2xl"
                    />
                </div>

                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

                <div className="container-custom relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="subheading mb-4">WHAT WE DO</motion.p>

                        {/* OUR SERVICES title with gradient color and pulsing glow */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={heroInView ? {
                                opacity: 1,
                                y: 0,
                                textShadow: [
                                    "0 0 20px rgba(168,85,247,0.5), 0 0 40px rgba(168,85,247,0.3), 0 0 60px rgba(168,85,247,0.2)",
                                    "0 0 40px rgba(168,85,247,0.8), 0 0 80px rgba(168,85,247,0.5), 0 0 120px rgba(168,85,247,0.3)",
                                    "0 0 20px rgba(168,85,247,0.5), 0 0 40px rgba(168,85,247,0.3), 0 0 60px rgba(168,85,247,0.2)"
                                ]
                            } : {}}
                            transition={{
                                duration: 0.6,
                                delay: 0.1,
                                textShadow: {
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }
                            }}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                        >
                            <span className="text-gradient-neon">OUR SERVICES</span>
                        </motion.h1>
                    </div>
                </div>
            </section>

            <section ref={statsRef} className="py-16 border-b border-white/10">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={statsInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }} className="text-center">
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                                <div className="text-xs md:text-sm text-white/50 tracking-wider">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="text-center lg:text-left">
                            <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">BUILD BRAND AND UNLOCKING <span className="text-gradient-neon">YOUR BUSINESS POTENTIALS</span></motion.h2>
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="flex justify-center lg:justify-start">
                                <Link href="/contact" className="btn-primary group">VIEW MORE SERVICES<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Link>
                            </motion.div>
                        </div>
                        <div ref={teamRef} className="relative overflow-hidden rounded-2xl h-[400px] md:h-[500px]">
                            <motion.div style={{ y: teamY, x: mousePosition.x }} className="absolute inset-0">
                                <Image src={SCREENS.crmOperatingScore.src} alt={SCREENS.crmOperatingScore.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-left-top scale-110" />
                            </motion.div>
                            <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-8 overflow-hidden border-y border-white/10">
                <motion.div animate={{ x: [0, -1500] }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }} className="whitespace-nowrap flex gap-8">
                    {[...Array(10)].map((_, i) => (
                        <span key={i} className="text-2xl md:text-3xl font-bold tracking-widest flex items-center gap-8">
              <span className="text-neon-purple">DIGITAL MARKETING</span><span className="text-white/30">•</span>
              <span className="text-neon-pink">APP DEVELOPMENT</span><span className="text-white/30">•</span>
              <span className="text-neon-cyan">CONSULTING</span><span className="text-white/30">•</span>
              <span className="text-neon-blue">TECHNOLOGY</span><span className="text-white/30">•</span>
            </span>
                    ))}
                </motion.div>
            </section>

            <section ref={servicesRef} className="section-padding">
                <div className="container-custom">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={servicesInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16 text-center">
                        <p className="subheading mb-4">WHAT WE OFFER</p>
                        <h2 className="heading-lg">My <span className="text-gradient-neon">Services</span></h2>
                    </motion.div>
                    <div className="space-y-0">
                        {services.map((service, index) => (<ServiceRow key={service.id} service={service} index={index} hoveredService={hoveredService} setHoveredService={setHoveredService} servicesInView={servicesInView} />))}
                    </div>
                </div>
            </section>

            <StrategyAnalyticsSection />
            <PricingSection />

            <section className="section-padding bg-secondary/30">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto">
                        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="heading-lg mb-6">Ready to Transform <span className="text-gradient-neon">Your Business</span>?</motion.h2>
                        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="text-white/60 text-lg mb-8">Let&apos;s discuss how I can help, and what it would cost.</motion.p>
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact" className="btn-primary group">Get in Touch<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Link>
                            {/* The pillar page. Linked from here because someone reading the
                                price ladder and not seeing themselves in it is exactly who
                                that page is written for — the owner who wants AI doing a job
                                rather than a named engagement. */}
                            <Link href="/ai-for-small-business" className="btn-secondary group">AI for small business<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Link>
                            <Link href="/ai-booking" className="btn-secondary group">Get booked by AI<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Link>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    )
}
