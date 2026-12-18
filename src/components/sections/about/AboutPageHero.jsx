
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    GraduationCap,
    Globe2,
    UsersRound,
    Layers3,
} from "lucide-react";

const highlights = [
    { icon: GraduationCap, label: "Competitive", sublabel: "Exam Preparation" },
    { icon: Globe2, label: "Study Abroad", sublabel: "Guidance" },
    { icon: UsersRound, label: "Experienced", sublabel: "Faculty" },
    { icon: Layers3, label: "Student-First", sublabel: "Approach" },
];

export default function AboutPageHero() {
    const shouldReduceMotion = useReducedMotion();

    const fadeUp = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="relative isolate overflow-hidden bg-background">
            <div className="relative mx-auto min-h-175 max-w-[1600px] overflow-hidden">

                {/* Building image - rendered only once */}
                <motion.div
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 35 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-y-0 right-0 hidden w-[62%] lg:block"
                >
                    <Image
                        src="/images/about-institute.png"
                        alt="Modern educational institute building"
                        fill
                        priority
                        sizes="62vw"
                        className="object-cover object-[right_center]"
                    />
                </motion.div>

                {/* Blue diagonal accent */}
                <div className="absolute inset-y-0 right-0 hidden w-[62%] bg-background lg:block [clip-path:polygon(33%_0,36%_0,4%_100%,0_100%)]" />

                {/* Left content panel */}
                <div className="relative z-10 flex min-h-175 w-full flex-col justify-center bg-background px-6 py-12 sm:px-10 lg:w-[62%] lg:px-12 lg:py-16 lg:[clip-path:polygon(0_0,100%_0,85%_100%,0_100%)] xl:px-16">

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        transition={{ staggerChildren: 0.12 }}
                        className="max-w-197.5"
                    >
                        <motion.div variants={fadeUp}>
                            <div
                                className="inline-flex items-center gap-4 text-sm font-medium text-primary hover:text-accent"
                            >
                                About Us
                                <span className="h-px w-16 bg-[#174B78]/60" />
                            </div>
                        </motion.div>

                        <motion.p
                            variants={fadeUp}
                            className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-brand-navy"
                        >
                            Institute Introduction
                        </motion.p>

                        <motion.h1
                            variants={fadeUp}
                            className="mt-6 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-brand-slate sm:text-5xl lg:text-[58px] xl:text-[68px]"
                        >
                            A learning institute
                            <br className="hidden sm:block" />
                            {" "}for{" "}
                            <span className="italic text-primary">
                                ambitious minds.
                            </span>
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            className="mt-7 max-w-162.5 text-base leading-8 text-brand-slate sm:text-lg"
                        >
                            A dedicated institute for competitive exam
                            preparation and global education guidance,
                            focused on academic excellence, conceptual
                            clarity and holistic student growth.
                        </motion.p>

                        <motion.div
                            variants={fadeUp}
                            className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-0"
                        >
                            {highlights.map(({ icon: Icon, label, sublabel }, index) => (
                                <div
                                    key={label}
                                    className={`flex flex-col items-start gap-3 px-2 sm:px-4 ${
                                        index > 0 ? "sm:border-l sm:border-brand-navy/15" : ""
                                    }`}
                                >
                                    <div className="flex h-15.5 w-15.5 items-center justify-center rounded-2xl border border-brand-navy/10 bg-white shadow-sm">
                                        <Icon
                                            className="h-8 w-8 text-brand-navy"
                                            strokeWidth={1.5}
                                        />
                                    </div>

                                    <p className="text-sm font-semibold leading-6 text-brand-navy">
                                        {label}
                                        <span className="block">{sublabel}</span>
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom wave */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-12 w-full bg-background [clip-path:polygon(0_25%,12%_75%,28%_35%,43%_80%,60%_30%,75%_65%,100%_25%,100%_100%,0_100%)] sm:h-16" />
        </section>
    );
}
