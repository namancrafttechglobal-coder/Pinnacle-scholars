"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    Trophy,
    ChartNoAxesColumnIncreasing,
    GraduationCap,
} from "lucide-react";

const highlights = [
    {
        icon: Trophy,
        title: "Qualified",
        subtitle: "Students",
    },
    {
        icon: ChartNoAxesColumnIncreasing,
        title: "Consistent",
        subtitle: "Performance",
    },
    {
        icon: GraduationCap,
        title: "Across",
        subtitle: "Examinations",
    },
];

export default function ResultsPageHero() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="relative overflow-hidden bg-background">
            <div className="relative mx-auto grid min-h-162.5 max-w-[1800px] items-center lg:grid-cols-[0.95fr_1.05fr]">

                {/* Left content */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : -25,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    className="relative z-10 px-6 py-16 sm:px-10 lg:py-20 lg:pl-16 xl:pl-20"
                >

                    <div className="max-w-3xl">
                        <div className="flex items-center gap-4">
                            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-navy">
                                Our Results
                            </p>
                            <span className="h-px w-24 bg-gradient-to-r from-brand-navy/70 to-transparent" />
                        </div>

                        <h1 className="mt-10 font-heading text-4xl font-semibold leading-[1.12] text-brand-navy sm:text-5xl xl:text-7xl">
                            Results that Reflect Our{" "}
                            <span className="italic text-[#245D89]">
                                Commitment.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-2xl text-base leading-7 text-brand-navy sm:text-lg sm:leading-8">
                            The achievements of our students are a testament to our
                            focused teaching, personal guidance and consistent support.
                        </p>

                        {/* Achievement highlights */}
                        <div className="mt-10 grid max-w-2xl grid-cols-3 divide-x divide-[#B8D0E8]">
                            {highlights.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className="flex flex-col items-center px-2 text-center sm:px-5"
                                    >
                                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E0EDFA] text-[#174B78]">
                                            <Icon className="h-9 w-9" strokeWidth={1.7} />
                                        </div>

                                        <p className="mt-4 text-sm font-bold leading-5 text-brand-navy sm:text-base">
                                            {item.title}
                                            <br />
                                            {item.subtitle}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>

                {/* Right image */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : 30,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative hidden h-full min-h-162.5 lg:block"
                >
                    <div className="absolute inset-0 overflow-hidden [clip-path:ellipse(85%_85%_at_75%_50%)]">
                        <Image
                            src="/images/result-hero.png"
                            alt="Students celebrating their academic achievements"
                            fill
                            preload
                            sizes="55vw"
                            className="object-cover object-center"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
