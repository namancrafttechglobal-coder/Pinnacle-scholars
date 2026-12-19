'use client'

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    GraduationCap,
    ArrowRight,
    Phone,
    Target,
    Layers3,
    ChartNoAxesColumnIncreasing,
} from "lucide-react";

const features = [
    { icon: Target, title: "Personalised", subtitle: "Guidance" },
    { icon: Layers3, title: "Structured", subtitle: "Preparation" },
    {
        icon: ChartNoAxesColumnIncreasing,
        title: "Goal-Focused",
        subtitle: "Learning",
    },
];

export default function CTASection() {
    const shouldReduceMotion = useReducedMotion();

    const fadeUp = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="bg-secondary px-4 py-10 sm:px-8 lg:px-12 lg:py-13">
            <div className="relative isolate mx-auto flex min-h-145 max-w-360 items-center overflow-hidden rounded-[28px] bg-primary sm:min-h-155 lg:min-h-160">

                {/* Student background image */}
                <div
                    className="absolute inset-0 -z-20 bg-cover bg-center lg:bg-position-[center_35%]"
                    style={{
                        backgroundImage: "url('/images/cta.png')",
                    }}
                />

                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/95 to-primary/20" />

                <div className="relative z-10 grid w-full items-center gap-12 px-7 py-16 sm:px-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-16 lg:py-20">

                    {/* Left content */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ staggerChildren: 0.15 }}
                        className="max-w-175"
                    >
                        <motion.div variants={fadeUp}>
                            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/10 bg-silver/20 px-5 py-3 text-sm font-medium text-light-text">
                                <GraduationCap className="h-5 w-5" />
                                Take the Next Step
                            </span>
                        </motion.div>

                        <motion.h2
                            variants={fadeUp}
                            className="mt-7 font-heading text-3xl font-semibold leading-[1.12] text-white-text sm:text-5xl lg:text-6xl"
                        >
                            Ready to achieve
                            <br />
                            your{" "}
                            <span className="italic text-light-text">
                                academic goals?
                            </span>
                        </motion.h2>

                        <motion.p
                            variants={fadeUp}
                            className="mt-7 max-w-162.5 text-sm leading-7 text-white-text/80 sm:text-lg"
                        >
                            Get the right guidance, structured preparation
                            and a supportive learning environment to move
                            closer to your dream.
                        </motion.p>

                        <motion.div
                            variants={fadeUp}
                            className="mt-9 flex flex-col gap-4 sm:flex-row"
                        >
                            <Link
                                href="/contact"
                                className="group inline-flex h-12 sm:h-14 items-center justify-center gap-3 rounded-2xl bg-background/90 px-7 font-semibold text-primary-text transition hover:bg-background"
                            >
                                Enquire Now
                                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex h-12 sm:h-14 items-center justify-center gap-3 rounded-2xl border border-border/80 px-7 font-semibold text-white-text transition hover:bg-background/90 hover:text-primary-text"
                            >
                                <Phone className="h-5 w-5" />
                                Talk to a Counsellor
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Right feature cards */}
                    <motion.div
                        initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="hidden flex-col items-end gap-5 lg:flex"
                    >
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="flex w-67.5 items-center gap-4 rounded-3xl border border-border/30 bg-primary/50 p-4 text-white-text shadow-xl backdrop-blur-md"
                                >
                                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-silver/20 text-light-text">
                                        <Icon className="h-8 w-8" />
                                    </span>

                                    <span className="text-lg font-semibold leading-7">
                                        {feature.title}
                                        <span className="block">
                                            {feature.subtitle}
                                        </span>
                                    </span>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
