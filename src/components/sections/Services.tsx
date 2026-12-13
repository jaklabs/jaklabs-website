'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ScanEye, BrainCircuit, Workflow, Blocks, ArrowRight, ArrowUpRight } from 'lucide-react'

const services = [
    {
        icon: ScanEye,
        title: 'AI Reliability Audit',
        description: 'Your AI feature reviewed before it ships a wrong answer — eval harness, retrieval gates, a prioritised fix list. About a week, start to finish.',
        features: ['Eval harness', 'Retrieval gates', 'Prioritised fix list'],
        gradient: 'from-neon-purple to-neon-pink',
        glowColor: 'shadow-[0_0_30px_rgba(168,85,247,0.3),0_0_60px_rgba(168,85,247,0.1)]',
        hoverGlow: 'hover:shadow-[0_0_40px_rgba(168,85,247,0.4),0_0_80px_rgba(168,85,247,0.2)]',
        iconBg: 'bg-neon-purple/10 group-hover:bg-neon-purple/20',
        iconColor: 'text-neon-purple',
        borderColor: 'border-neon-purple/20',
        number: '01',
    },
    {
        icon: BrainCircuit,
        title: 'LLM Integration Sprint',
        description: 'One production-ready AI feature built end to end on your stack, with the evaluation gates that keep it honest. Two to four weeks.',
        features: ['One feature, end to end', 'Your stack', 'Deployed and handed over'],
        gradient: 'from-neon-pink to-neon-cyan',
        glowColor: 'shadow-[0_0_30px_rgba(255,45,146,0.3),0_0_60px_rgba(255,45,146,0.1)]',
        hoverGlow: 'hover:shadow-[0_0_40px_rgba(255,45,146,0.4),0_0_80px_rgba(255,45,146,0.2)]',
        iconBg: 'bg-neon-pink/10 group-hover:bg-neon-pink/20',
        iconColor: 'text-neon-pink',
        borderColor: 'border-neon-pink/20',
        number: '02',
    },
    {
        icon: Workflow,
        title: 'Ops-Automation Build',
        description: 'One manual workflow automated — intake to ticketing to invoicing, OCR, accounting sync. The build I did for my own business first.',
        features: ['Intake to invoice', 'Receipt OCR', 'Accounting sync'],
        gradient: 'from-neon-cyan to-neon-blue',
        glowColor: 'shadow-[0_0_30px_rgba(0,255,255,0.3),0_0_60px_rgba(0,255,255,0.1)]',
        hoverGlow: 'hover:shadow-[0_0_40px_rgba(0,255,255,0.4),0_0_80px_rgba(0,255,255,0.2)]',
        iconBg: 'bg-neon-cyan/10 group-hover:bg-neon-cyan/20',
        iconColor: 'text-neon-cyan',
        borderColor: 'border-neon-cyan/20',
        number: '03',
    },
    {
        icon: Blocks,
        title: 'Embedded Engineering',
        description: 'I join your team for a stretch, learn your domain, and ship on your real systems. Forward-deployed — and the free Operations Audit is how it starts.',
        features: ['Your team', 'Your systems', 'Starts with the free audit'],
        gradient: 'from-neon-blue to-neon-purple',
        glowColor: 'shadow-[0_0_30px_rgba(0,136,255,0.3),0_0_60px_rgba(0,136,255,0.1)]',
        hoverGlow: 'hover:shadow-[0_0_40px_rgba(0,136,255,0.4),0_0_80px_rgba(0,136,255,0.2)]',
        iconBg: 'bg-neon-blue/10 group-hover:bg-neon-blue/20',
        iconColor: 'text-neon-blue',
        borderColor: 'border-neon-blue/20',
        number: '04',
    },
]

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
                        Services That{' '}
                        <span className="text-gradient-neon">Drive Results</span>
                    </h2>

                    <p className="text-lg text-white/50 max-w-xl mx-auto">
                        Four service areas, no price tags. Start with the free Operations Audit — thirty minutes, no charge, and I will
                        tell you if you do not need me. We scope the work on that call and talk numbers once I know what the job is.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{
                                duration: 0.5,
                                delay: 0.2 + index * 0.15,
                                ease: [0.25, 0.46, 0.45, 0.94]
                            }}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                            className="group"
                        >
                            <div className={`relative h-full p-5 md:p-8 rounded-2xl bg-secondary/50 border ${service.borderColor} backdrop-blur-sm text-center transition-all duration-500 ${service.glowColor} ${service.hoverGlow}`}>
                                {/* Number badge */}
                                <span className={`absolute top-4 right-4 md:top-6 md:right-6 text-5xl md:text-6xl font-bold bg-gradient-to-br ${service.gradient} bg-clip-text text-transparent opacity-10 group-hover:opacity-20 transition-opacity`}>
                  {service.number}
                </span>

                                {/* Icon
                                    ⚠️ THE TILE SIZE IS DELIBERATELY UNCHANGED (w-12 on
                                    mobile). Everything here is transform and opacity, which
                                    cost no layout height — check:mobile's 7,200px budget has
                                    only ~84px of headroom on this page.

                                    The tile tilts and the glyph counter-rotates by the same
                                    amount, so the icon stays upright while its plate leans.
                                    Driven by `group-hover` (the card), not the icon's own
                                    hover: the old motion.div wiggled only when the pointer
                                    landed on the 48px tile, which on a card this size almost
                                    never happened. */}
                                <div className="relative w-12 h-12 md:w-14 md:h-14 mx-auto mb-4 md:mb-6">
                                    <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 blur-md group-hover:opacity-50 transition-opacity duration-500`} />
                                    <div className={`relative w-full h-full rounded-xl ${service.iconBg} border ${service.borderColor} flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:-rotate-[10deg]`}>
                                        <service.icon
                                            className={`w-7 h-7 ${service.iconColor} transition-transform duration-500 group-hover:rotate-[10deg]`}
                                            strokeWidth={1.75}
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 group-hover:text-white transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-sm md:text-base text-white/50 mb-4 md:mb-6 group-hover:text-white/70 transition-colors">
                                    {service.description}
                                </p>

                                {/* Features */}
                                <div className="flex flex-wrap justify-center gap-2 mb-4 md:mb-6">
                                    {service.features.map((feature, idx) => (
                                        <motion.span
                                            key={idx}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                            transition={{ duration: 0.3, delay: 0.4 + index * 0.15 + idx * 0.1 }}
                                            className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-white/60 border border-white/5 group-hover:border-white/10 transition-colors"
                                        >
                                            {feature}
                                        </motion.span>
                                    ))}
                                </div>

                                {/* Link */}
                                <div className={`inline-flex items-center text-sm font-medium bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent opacity-0 group-hover:opacity-100 transition-opacity`}>
                                    Learn more
                                    <ArrowUpRight className={`ml-1 w-4 h-4 ${service.iconColor}`} />
                                </div>

                                {/* Bottom gradient line */}
                                <div className={`absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r ${service.gradient} opacity-30 group-hover:opacity-70 transition-opacity`} />
                            </div>
                        </motion.div>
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
