
"use client";

import {
    Layers3,
    Target,
    ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const highlightIcons = [
    Layers3,
    Target,
    ChartNoAxesColumnIncreasing,
];

export default function CourseHighlights({ highlights = [] }) {
    const shouldReduceMotion = useReducedMotion();

    if (!highlights.length) return null;

    return (
        <section className="relative isolate overflow-hidden bg-background py-20 md:py-24">

            {/* Decorative Background Shapes */}
            <div className="pointer-events-none absolute -right-32 -top-40 -z-10 size-105 rounded-full bg-[#E5EEFC]/70" />
            <div className="pointer-events-none absolute -bottom-64 -left-40 -z-10 size-120 rounded-full bg-[#E5EEFC]/70" />

            <div className="container mx-auto px-5 sm:px-8">

                {/* Section Heading */}
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 max-w-5xl"
                >
                    <div className="mb-3 flex items-center gap-5">
                        <span className="text-sm font-bold uppercase tracking-wider text-brand-navy">
                            Subject Highlights
                        </span>

                        <span className="h-px w-16 bg-brand-navy/70" />
                    </div>

                    <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-5xl">
                        Focused Learning for{" "}
                        <span className="italic text-blue-600">
                            Better Results
                        </span>
                    </h2>

                    <p className="mt-4 max-w-4xl text-base leading-8 text-[#526174] sm:text-lg">
                        A subject-wise, concept-driven approach to build
                        strong fundamentals and exam confidence.
                    </p>
                </motion.div>

                {/* Highlight Cards */}
                <div className="grid gap-5 lg:grid-cols-3">
                    {highlights.map((highlight, index) => {
                        const Icon =
                            highlightIcons[index % highlightIcons.length];

                        return (
                            <motion.article
                                key={`${highlight}-${index}`}
                                initial={
                                    shouldReduceMotion
                                        ? { opacity: 1 }
                                        : { opacity: 0, y: 24 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.12,
                                }}
                                className="group flex min-h-47.5 items-center gap-5 rounded-[24px] border border-[#E1E9F3] border-b-4 border-b-primary bg-white/90 p-6 shadow-[0_5px_18px_rgba(16,39,70,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(16,39,70,0.09)] sm:gap-6 sm:p-7"
                            >
                                {/* Icon */}
                                <div className="flex size-22 shrink-0 items-center justify-center rounded-[22px] bg-[#EAF1FD] text-brand-navy transition-colors duration-300 group-hover:bg-[#DCE8FC] sm:size-26.5">
                                    <Icon
                                        size={46}
                                        strokeWidth={1.8}
                                        className="sm:size-13"
                                    />
                                </div>

                                {/* Vertical Divider */}
                                <div className="h-24 w-px shrink-0 bg-[#D8E0EA]" />

                                {/* Content */}
                                <div className="min-w-0">
                                    <h3 className="font-heading text-lg font-semibold leading-snug text-brand-navy sm:text-xl">
                                        {highlight}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#526174]">
                                        {[
                                            "In-depth coverage of core concepts with focused subject-wise learning.",
                                            "Build a strong foundation with simplified explanations and examples.",
                                            "Regular practice, revision and test-based preparation.",
                                        ][index % 3]}
                                    </p>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
