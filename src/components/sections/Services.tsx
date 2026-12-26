'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ScanEye, BrainCircuit, Workflow, Blocks, ArrowRight, ArrowUpRight } from 'lucide-react'

const services = [
    {
        icon: ScanEye,
        title: 'AI Reliability Audit',
        description: 'Your AI feature reviewed before it ships a wrong answer — eval harness, retrieval gates, a prioritized fix list. About a week, start to finish.',
        features: ['Eval harness', 'Retrieval gates', 'Prioritized fix list'],
        gradient: 'from-neon-purple to-neon-pink',
        glowColor: 'shadow-[0_0_30px_rgba(168,85,247,0.3),0_0_60px_rgba(168,85,247,0.1)]',
        activeGlow: 'shadow-[0_0_40px_rgba(168,85,247,0.4),0_0_80px_rgba(168,85,247,0.2)]',
        iconBg: 'bg-neon-purple/10 group-hover:bg-neon-purple/20',
        iconColor: 'text-neon-purple',
        borderColor: 'border-neon-purple/20',
        activeBorder: 'border-neon-purple/50',
        number: '01',
        href: '/services#ai-reliability',
    },
    {
        icon: BrainCircuit,
        title: 'LLM Integration Sprint',
        description: 'One production-ready AI feature built end to end on your stack, with the evaluation gates that keep it honest. Two to four weeks.',
        features: ['One feature, end to end', 'Your stack', 'Deployed and handed over'],
        gradient: 'from-neon-pink to-neon-cyan',
        glowColor: 'shadow-[0_0_30px_rgba(255,45,146,0.3),0_0_60px_rgba(255,45,146,0.1)]',
        activeGlow: 'shadow-[0_0_40px_rgba(255,45,146,0.4),0_0_80px_rgba(255,45,146,0.2)]',
        iconBg: 'bg-neon-pink/10 group-hover:bg-neon-pink/20',
        iconColor: 'text-neon-pink',
        borderColor: 'border-neon-pink/20',
        activeBorder: 'border-neon-pink/50',
        number: '02',
        href: '/services#llm-sprint',
    },
    {
        icon: Workflow,
        title: 'Ops-Automation Build',
        description: 'One manual workflow automated — intake to ticketing to invoicing, OCR, accounting sync. The build I did for my own business first.',
        features: ['Intake to invoice', 'Receipt OCR', 'Accounting sync'],
        gradient: 'from-neon-cyan to-neon-blue',
        glowColor: 'shadow-[0_0_30px_rgba(0,255,255,0.3),0_0_60px_rgba(0,255,255,0.1)]',
        activeGlow: 'shadow-[0_0_40px_rgba(0,255,255,0.4),0_0_80px_rgba(0,255,255,0.2)]',
        iconBg: 'bg-neon-cyan/10 group-hover:bg-neon-cyan/20',
        iconColor: 'text-neon-cyan',
        borderColor: 'border-neon-cyan/20',
        activeBorder: 'border-neon-cyan/50',
        number: '03',
        href: '/services#ops-automation',
    },
    {
        icon: Blocks,
        title: 'Embedded Engineering',
        description: 'I join your team for a stretch, learn your domain, and ship on your real systems. Forward-deployed — and the free Operations Audit is how it starts.',
        features: ['Your team', 'Your systems', 'Starts with the free audit'],
        gradient: 'from-neon-blue to-neon-purple',
        glowColor: 'shadow-[0_0_30px_rgba(0,136,255,0.3),0_0_60px_rgba(0,136,255,0.1)]',
        activeGlow: 'shadow-[0_0_40px_rgba(0,136,255,0.4),0_0_80px_rgba(0,136,255,0.2)]',
        iconBg: 'bg-neon-blue/10 group-hover:bg-neon-blue/20',
        iconColor: 'text-neon-blue',
        borderColor: 'border-neon-blue/20',
        activeBorder: 'border-neon-blue/50',
        number: '04',
        href: '/services#embedded',
    },
]

/** One service card.
 *
 * ⚠️ THE LIGHT-UP IS DRIVEN BY `isActive`, NOT BY `group-hover`, AND ON A PHONE
 * `isActive` MEANS "SCROLLED PAST", NOT "PRESSED" (JD, 2026-12-13).
 *
 * A hover state is a desktop state. On the device most visitors use there is no
 * pointer, so `:hover` resolves on TAP and then sticks until something else is
 * tapped — which is why the icons only ever lit up for a phone visitor who
 * pressed a card, and stayed lit afterwards. The card was built on a desktop
 * and the effect was invisible on a phone, which is the same way five grids on
 * this page once collapsed to one column without anyone noticing.
 *
 * `isMobile ? isInView : isHovered` is the shape /services already uses for its
 * pricing cards — same breakpoint (1024), same `once: false` so it lights and
 * dims as you scroll by, same reason. Copied on purpose rather than invented.
 */
function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
    const cardRef = useRef(null)
    // once: false, and a band in the middle of the viewport: the card lights as
    // it arrives and goes quiet as it leaves, so scrolling the section reads as
    // one thing after another rather than everything on at once.
    const isInView = useInView(cardRef, { once: false, margin: '-25% 0px -25% 0px' })
    const [isHovered, setIsHovered] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 1024)
        check()
        window.addEventListener('resize', check)
        return () => window.removeEventListener('resize', check)
    }, [])
    const isActive = isMobile ? isInView : isHovered

    const Icon = service.icon

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* ⚠️ THE WHOLE CARD IS THE LINK. "Learn more" sat at the foot of
                every card as plain text and went NOWHERE — four cards that read
                as clickable and were not. The anchors it points at already
                existed on /services. */}
            <Link
                href={service.href}
                className={`relative flex h-full flex-col p-5 md:p-8 rounded-2xl bg-secondary/50 border backdrop-blur-sm text-center transition-all duration-500 ${isActive ? `${service.activeBorder} ${service.activeGlow}` : `${service.borderColor} ${service.glowColor}`}`}
            >
                {/* Number badge */}
                <span className={`absolute top-4 right-4 md:top-6 md:right-6 text-5xl md:text-6xl font-bold bg-gradient-to-br ${service.gradient} bg-clip-text text-transparent transition-opacity duration-500 ${isActive ? 'opacity-25' : 'opacity-10'}`}>
                    {service.number}
                </span>

                {/* Icon — the tile tilts and the glyph counter-rotates by the
                    same angle, so it stays upright while its plate leans.
                    Transform and opacity only: no layout height, which the
                    7,350px mobile budget has about 100px of room for. */}
                <div className="relative w-12 h-12 md:w-14 md:h-14 mx-auto mb-4 md:mb-6">
                    <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${service.gradient} blur-md transition-opacity duration-500 ${isActive ? 'opacity-50' : 'opacity-0'}`} />
                    <div className={`relative w-full h-full rounded-xl ${service.iconBg} border ${service.borderColor} flex items-center justify-center transition-transform duration-500 ${isActive ? 'scale-110 -rotate-[10deg]' : ''}`}>
                        <Icon className={`w-7 h-7 ${service.iconColor} transition-transform duration-500 ${isActive ? 'rotate-[10deg]' : ''}`} strokeWidth={1.75} />
                    </div>
                </div>

                <h3 className={`text-xl md:text-2xl font-bold mb-2 md:mb-3 transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/90'}`}>
                    {service.title}
                </h3>

                <p className={`text-sm md:text-base mb-4 md:mb-6 transition-colors duration-300 ${isActive ? 'text-white/70' : 'text-white/50'}`}>
                    {service.description}
                </p>

                <div className="flex flex-wrap justify-center gap-2 mb-4 md:mb-6">
                    {service.features.map((feature) => (
                        <span
                            key={feature}
                            className={`text-xs px-3 py-1.5 rounded-full bg-white/5 text-white/60 border transition-colors duration-300 ${isActive ? 'border-white/15' : 'border-white/5'}`}
                        >
                            {feature}
                        </span>
                    ))}
                </div>

                {/* mt-auto: the cards are different heights and this keeps the
                    four links on one line across the row. */}
                <div className={`mt-auto inline-flex items-center justify-center text-sm font-medium bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                    Learn more
                    <ArrowUpRight className={`ml-1 w-4 h-4 ${service.iconColor} transition-transform duration-300 ${isActive ? 'translate-x-0.5 -translate-y-0.5' : ''}`} />
                </div>

                <div className={`absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r ${service.gradient} transition-opacity duration-500 ${isActive ? 'opacity-70' : 'opacity-30'}`} />
            </Link>
        </motion.div>
    )
}

export function Services() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section ref={ref} className="section-padding relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/50 to-background" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon-purple/5 rounded-full blur-3xl" />

            <div className="container-custom relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-20"
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-sm font-medium mb-6"
                    >
                        What I Do
                    </motion.span>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                        What I build,{' '}
                        <span className="text-gradient-neon">and how we start</span>
                    </h2>

                    <p className="text-lg text-white/50 max-w-xl mx-auto">
                        Four ways to work with me, and every one starts with a free 30-minute Operations Audit. If you do not
                        need me, I will say so on that call. If you do, you get a written scope and one fixed price before any work starts.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={service.title} service={service} index={index} />
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-16"
                >
                    {/* ⚠️ TWO LINKS, NOT A NEW SECTION, AND SIZED TO FIT ONE LINE.
                        The homepage lost WhyChooseUs in October specifically to
                        cut mobile height — it was 1.5 phone screens — so a whole
                        band advertising /ai-for-small-business would undo a
                        decision JD made on purpose.

                        ⚠️ THE SMALLER PADDING AND `All Services` RATHER THAN
                        `View All Services` ARE LOAD-BEARING, NOT TIDYING. Two
                        full-size buttons WRAP at 393px, and the wrap cost 66px
                        — measured, against the 84px of headroom the page had
                        under check:mobile's 7,200px budget. That would have left
                        18px, so the next person to edit any copy on this page
                        would fail the build and have no reason to suspect this
                        link. Narrower gap and padding below `sm:` keeps them on
                        one line; re-run `npm run check:mobile` if you change
                        either label. */}
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                        <Link
                            href="/services"
                            className="inline-flex items-center gap-1.5 px-4 sm:px-6 py-3 rounded-lg border border-white/10 text-sm sm:text-base text-white/80 hover:text-white hover:border-neon-purple/50 hover:bg-neon-purple/5 transition-all group"
                        >
                            All Services
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/ai-for-small-business"
                            className="inline-flex items-center gap-1.5 px-4 sm:px-6 py-3 rounded-lg border border-neon-purple/30 text-sm sm:text-base text-white/80 hover:text-white hover:border-neon-purple/60 hover:bg-neon-purple/5 transition-all group"
                        >
                            AI for small business
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
