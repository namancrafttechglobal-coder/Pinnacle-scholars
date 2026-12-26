"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    GraduationCap,
    BookOpen,
    ChartNoAxesColumnIncreasing,
    ArrowRight,
    Phone,
} from "lucide-react";

const features = [
    {
        icon: GraduationCap,
        title: "Expert",
        subtitle: "Guidance",
    },
    {
        icon: BookOpen,
        title: "Focused",
        subtitle: "Learning",
    },
    {
        icon: ChartNoAxesColumnIncreasing,
        title: "Better",
        subtitle: "Results",
    },
];

export default function ClosingCTA() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-background px-5 py-14 sm:px-8 lg:px-12">
            <motion.div
                // initial={{
                //     opacity: 0,
                //     y: shouldReduceMotion ? 0 : 25,
                // }}
                // whileInView={{ opacity: 1, y: 0 }}
                // viewport={{ once: true, amount: 0.2 }}
                // transition={{ duration: 0.7 }}
                animate='visible'
                className="relative mx-auto max-w-[1700px] overflow-hidden rounded-[30px] bg-[#082B50] px-7 py-12 sm:px-12 lg:min-h-132.5 lg:px-16 lg:py-14"
            >
                {/* Student image */}
                <div className="absolute inset-y-0 right-0 hidden w-[55%] lg:block">
                    <Image
                        src="/images/test-cta.png"
                        alt="Student studying with a laptop"
                        fill
                        loading="lazy"
                        sizes="55vw"
                        className="object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-linear-to-r from-[#082B50] via-[#082B50]/30 to-transparent" />
                    <div className="absolute inset-y-0 left-0 w-24 bg-[#3B82F6]/70 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
                </div>

                {/* CTA content */}
                <div className="relative z-10 max-w-3xl lg:w-[58%]">
                    <div className="flex items-center gap-4">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-white-text sm:text-sm">
                            Be a Part of Our Journey
                        </p>
                        <span className="h-px w-20 bg-linear-to-r from-background/80 to-transparent" />
                    </div>

                    <h2 className="mt-7 font-heading text-4xl font-semibold leading-[1.15] text-white-text sm:text-5xl xl:text-6xl">
                        Your Journey Could Be the Next{" "}
                        <span className="italic text-secondary-text">
                            Success Story.
                        </span>
                    </h2>

                    <p className="mt-5 sm:mt-6 max-w-2xl text-base leading-7 text-light-text sm:text-lg">
                        Join our academic community and get the right guidance,
                        structured learning and continuous support to achieve your goals.
                    </p>

                    {/* Feature highlights */}
                    <div className="mt-8 sm:mt-9 flex flex-wrap gap-5 sm:gap-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div key={feature.title} className="flex items-center gap-3">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-white-text">
                                        <Icon className="h-8 w-8" strokeWidth={1.7} />
                                    </div>

                                    <p className="text-sm font-semibold leading-5 text-white-text sm:text-base">
                                        {feature.title}
                                        <br />
                                        {feature.subtitle}
                                    </p>

                                    {index !== features.length - 1 && (
                                        <span className="ml-2 hidden h-12 w-px bg-secondary/30 sm:block" />
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* CTA buttons */}
                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="/courses"
                            className="group inline-flex items-center gap-4 rounded-full bg-secondary px-7 py-4 text-sm font-bold text-primary-text transition hover:-translate-y-1 hover:bg-secondary/90"
                        >
                            Explore Our Programmes
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 rounded-full border border-border/80 px-7 py-4 text-sm font-semibold text-white-text transition hover:bg-white-text hover:text-primary-text"
                        >
                            <Phone className="h-5 w-5" />
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
