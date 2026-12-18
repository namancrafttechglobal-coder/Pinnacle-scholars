"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    Mountain,
    Target,
    BookOpen,
    UsersRound,
    ChartNoAxesColumnIncreasing,
    Globe2,
} from "lucide-react";

const missionPoints = [
    { icon: BookOpen, text: "Deliver concept-focused learning" },
    { icon: UsersRound, text: "Provide expert academic guidance" },
    {
        icon: ChartNoAxesColumnIncreasing,
        text: "Build strong problem-solving and analytical skills",
    },
    { icon: Globe2, text: "Create opportunities for global education" },
];

export default function VisionMissionSection() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="relative overflow-hidden bg-[#F5F8FD] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[0.72fr_1.65fr] lg:gap-14">

                {/* Left introduction */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.15 }}
                    className="relative flex flex-col justify-between"
                >
                    <div>
                        <motion.p
                            variants={reveal}
                            className="text-sm font-bold uppercase tracking-[0.18em] text-brand-navy"
                        >
                            Our Purpose
                            <span className="ml-5 inline-block h-px w-16 bg-brand-navy/50 align-middle" />
                        </motion.p>

                        <motion.h2
                            variants={reveal}
                            className="mt-6 font-heading text-4xl font-semibold leading-[1.1] text-brand-navy sm:text-5xl lg:text-[58px]"
                        >
                            Our Vision &
                            <span className="block italic text-[#245D89]">
                                Mission
                            </span>
                        </motion.h2>

                        <motion.p
                            variants={reveal}
                            className="mt-6 max-w-md text-base leading-8 text-brand-slate sm:text-lg"
                        >
                            The core beliefs that guide our approach towards
                            quality education, student success and long-term impact.
                        </motion.p>
                    </div>

                    {/* Decorative graduation image */}
                    <motion.div
                        variants={reveal}
                        className="relative mt-10 hidden h-[310px] w-full max-w-[440px] overflow-hidden rounded-[48%_48%_0_0] lg:block"
                    >
                        <Image
                            src="/images/vision-graduation.png"
                            alt="Graduation cap resting on academic books"
                            fill
                            sizes="440px"
                            className="object-cover object-center"
                        />
                    </motion.div>
                </motion.div>

                {/* Right cards */}
                <div className="flex flex-col gap-7">

                    {/* Vision card */}
                    <motion.article
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                        transition={{ duration: 0.7 }}
                        className="relative isolate min-h-[285px] overflow-hidden rounded-[30px] border border-white bg-white shadow-[0_12px_40px_rgba(30,70,120,0.06)]"
                    >
                        <div className="absolute inset-y-0 right-0 -z-10 w-[55%]">
                            <Image
                                src="/images/vision-mountain.png"
                                alt="Snow-covered mountain landscape"
                                fill
                                sizes="50vw"
                                className="object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/75 to-transparent" />
                        </div>

                        <div className="relative flex h-full items-start gap-6 p-7 sm:p-10">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#DCE9F8] bg-[#EEF5FD] text-brand-navy">
                                <Mountain className="h-11 w-11" strokeWidth={1.5} />
                            </div>

                            <div className="border-l border-brand-navy/20 pl-6">
                                <h3 className="font-heading text-3xl font-semibold text-brand-navy sm:text-4xl">
                                    Our <span className="italic text-[#245D89]">Vision</span>
                                </h3>

                                <p className="mt-4 max-w-[440px] text-base leading-7 text-brand-navy sm:text-lg">
                                    To be a trusted centre for academic excellence,
                                    empowering students to achieve their goals in
                                    competitive examinations and global education.
                                </p>
                            </div>
                        </div>
                    </motion.article>

                    {/* Mission card */}
                    <motion.article
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="rounded-[30px] border border-white bg-white p-7 shadow-[0_12px_40px_rgba(30,70,120,0.06)] sm:p-10"
                    >
                        <div className="grid gap-9 xl:grid-cols-[1fr_1.05fr]">

                            <div className="flex items-start gap-6">
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#DCE9F8] bg-[#EEF5FD] text-brand-navy">
                                    <Target className="h-11 w-11" strokeWidth={1.5} />
                                </div>

                                <div className="border-l border-brand-navy/20 pl-6">
                                    <h3 className="font-heading text-3xl font-semibold text-brand-navy sm:text-4xl">
                                        Our <span className="italic text-[#245D89]">Mission</span>
                                    </h3>

                                    <p className="mt-4 text-base leading-7 text-brand-navy sm:text-lg">
                                        To provide focused guidance, structured
                                        learning and a supportive environment that
                                        enables students to realise their academic
                                        and career aspirations.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col">
                                {missionPoints.map(({ icon: Icon, text }, index) => (
                                    <div
                                        key={text}
                                        className={`flex items-center gap-4 py-3 ${index !== 0 ? "border-t border-brand-navy/10" : ""
                                            }`}
                                    >
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FD] text-brand-navy">
                                            <Icon className="h-6 w-6" strokeWidth={1.6} />
                                        </div>

                                        <p className="text-sm font-medium leading-6 text-brand-navy sm:text-base">
                                            {text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.article>
                </div>
            </div>
        </section>
    );
}
