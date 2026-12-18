"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    Layers3,
    Target,
    UsersRound,
    ChartNoAxesColumnIncreasing,
    BookOpen,
    Lightbulb,
} from "lucide-react";

const principles = [
    {
        icon: Layers3,
        title: "Concept-Centric Learning",
        description:
            "Build clear, strong and lasting fundamentals for higher-level problem solving.",
    },
    {
        icon: Target,
        title: "Exam-Focused Preparation",
        description:
            "Structured learning aligned with the latest exam patterns and requirements.",
    },
    {
        icon: UsersRound,
        title: "Personalised Mentorship",
        description:
            "Individual attention, doubt resolution and continuous performance guidance.",
    },
    {
        icon: ChartNoAxesColumnIncreasing,
        title: "Holistic Development",
        description:
            "Build discipline, confidence and a problem-solving mindset for long-term success.",
    },
];

export default function TeachingPhilosophy() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : 24,
        },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="overflow-hidden bg-[#F5F8FD] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-[0.8fr_1.7fr] lg:items-center">

                {/* Left introduction */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.15 }}
                    className="flex h-full flex-col"
                >
                    <motion.p
                        variants={reveal}
                        className="text-sm font-bold uppercase tracking-[0.18em] text-brand-navy"
                    >
                        Our Approach
                        <span className="ml-5 inline-block h-px w-16 bg-brand-navy/50 align-middle" />
                    </motion.p>

                    <motion.h2
                        variants={reveal}
                        className="mt-6 font-heading text-4xl font-semibold leading-[1.1] text-brand-navy sm:text-5xl lg:text-[58px]"
                    >
                        Our Teaching
                        <span className="block italic text-[#245D89]">
                            Philosophy
                        </span>
                    </motion.h2>

                    <motion.p
                        variants={reveal}
                        className="mt-6 max-w-lg text-base leading-8 text-brand-navy sm:text-lg"
                    >
                        A student-centric approach that builds strong
                        fundamentals, sharp problem-solving skills and
                        long-term learning confidence.
                    </motion.p>

                    {/* Academic books image */}
                    <motion.div
                        variants={reveal}
                        className="relative mt-10 hidden h-75 w-full max-w-120 lg:block"
                    >
                        <Image
                            src="/images/teaching-books.png"
                            alt="Academic books representing learning and practice"
                            fill
                            sizes="480px"
                            className="object-contain object-bottom-left"
                        />
                    </motion.div>
                </motion.div>

                {/* Right philosophy diagram */}
                <div className="relative">

                    {/* Four principle cards */}
                    <div className="grid gap-5 sm:grid-cols-2 sm:gap-7">

                        {principles.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.article
                                    key={item.title}
                                    initial={{
                                        opacity: 0,
                                        y: shouldReduceMotion ? 0 : 25,
                                    }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.12,
                                    }}
                                    className="relative flex min-h-62.5 flex-col justify-center rounded-[28px] border border-white bg-white p-7 shadow-[0_12px_40px_rgba(30,70,120,0.07)] sm:min-h-68.75 sm:p-8"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-16.5 w-16.5 shrink-0 items-center justify-center rounded-2xl border border-[#DCE9F8] bg-[#EEF5FD] text-brand-navy">
                                            <Icon
                                                className="h-9 w-9"
                                                strokeWidth={1.7}
                                            />
                                        </div>

                                        <h3 className="pt-1 font-heading text-xl font-semibold leading-tight text-brand-navy sm:text-2xl">
                                            {item.title}
                                        </h3>
                                    </div>

                                    <p className="mt-5 pl-1 text-sm leading-7 text-brand-slate sm:text-base">
                                        {item.description}
                                    </p>

                                    <div className="absolute bottom-8 left-0 h-16 w-1 rounded-r-full bg-[#2D78AC]" />
                                </motion.article>
                            );
                        })}
                    </div>

                    {/* Central education symbol */}
                    <motion.div
                        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-12 border-[#E7F1FC] bg-white p-3 shadow-lg sm:flex"
                    >
                        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-br from-[#2476AE] to-[#102E50] text-white">
                            <BookOpen className="h-14 w-14" strokeWidth={1.5} />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
