"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    GraduationCap,
    ChartNoAxesColumnIncreasing,
    UsersRound,
    Trophy,
} from "lucide-react";

const approachFeatures = [
    {
        icon: GraduationCap,
        title: "Expert Faculty",
        description: "Learn from experienced and dedicated educators.",
    },
    {
        icon: ChartNoAxesColumnIncreasing,
        title: "Strategic Preparation",
        description: "Prepare with proven strategies and study plans.",
    },
    {
        icon: UsersRound,
        title: "Personalised Support",
        description: "Get individual guidance at every step.",
    },
    {
        icon: Trophy,
        title: "Result-Oriented Focus",
        description: "Turn your hard work into outstanding results.",
    },
];

export default function AcademicApproach() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : 24,
        },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="overflow-hidden bg-background py-15 lg:py-25">
            <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12 lg:px-12">

                {/* Classroom image */}
                <motion.div
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -35 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                    className="relative min-h-110 overflow-hidden rounded-[36px] bg-background sm:min-h-135 lg:min-h-162.5 lg:rounded-r-[120px] lg:rounded-l-[36px]"
                >
                    <Image
                        src="/images/classroom.png"
                        alt="Students learning together in a classroom"
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-center"
                    />

                    {/* Quote card */}
                    <div className="absolute bottom-6 left-5 max-w-85 rounded-[24px] border border-border/20 bg-primary/90 p-6 text-white-text shadow-xl backdrop-blur-md sm:bottom-10 sm:left-10 sm:p-8">
                        <span className="font-heading text-5xl leading-none text-light-text">
                            “
                        </span>

                        <p className="font-heading text-2xl italic leading-tight sm:text-3xl">
                            Learn Deeper,
                            <br />
                            Achieve Higher.
                        </p>

                        <div className="mt-5 h-px w-36 bg-secondary/50" />
                    </div>
                </motion.div>

                {/* Content */}
                <div>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ staggerChildren: 0.14 }}
                    >
                        <motion.p
                            variants={reveal}
                            className="text-sm font-bold uppercase tracking-[0.18em] text-primary-text"
                        >
                            Our Academic Approach
                            <span className="ml-5 inline-block h-px w-16 bg-primary-text/50 align-middle" />
                        </motion.p>

                        <motion.h2
                            variants={reveal}
                            className="mt-5 sm:mt-6 font-heading text-4xl font-semibold leading-[1.08] text-primary-text sm:text-5xl lg:text-[60px]"
                        >
                            Our Academic
                            <span className="block italic text-secondary-text">
                                Approach
                            </span>
                        </motion.h2>

                        <motion.p
                            variants={reveal}
                            className="mt-5 sm:mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
                        >
                            A structured and student-focused approach that
                            combines expert teaching, strategic preparation
                            and continuous support.
                        </motion.p>
                    </motion.div>

                    {/* Feature cards */}
                    <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5">
                        {approachFeatures.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.article
                                    key={item.title}
                                    initial={{
                                        opacity: 0,
                                        y: shouldReduceMotion ? 0 : 22,
                                    }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.55,
                                        delay: index * 0.1,
                                    }}
                                    className="flex min-h-36.25 items-start gap-4 rounded-[24px] border border-border bg-background p-5 shadow-[0_8px_30px_rgba(30,70,120,0.05)] sm:p-6"
                                >
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-muted text-primary-text shadow-md">
                                        <Icon className="h-8 w-8" strokeWidth={1.7} />
                                    </div>

                                    <div>
                                        <h3 className="font-heading text-lg font-semibold leading-tight text-primary-text sm:text-xl">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
