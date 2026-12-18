"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    GraduationCap,
    Layers3,
    UsersRound,
    ChartNoAxesColumnIncreasing,
} from "lucide-react";

const facultyFeatures = [
    {
        icon: GraduationCap,
        title: "Deep Subject Expertise",
        description:
            "Learn from specialists with strong academic backgrounds.",
    },
    {
        icon: Layers3,
        title: "Structured Learning",
        description:
            "A clear, result-oriented and concept-driven approach.",
    },
    {
        icon: UsersRound,
        title: "Personalised Guidance",
        description:
            "Individual attention and continuous doubt support.",
    },
    {
        icon: ChartNoAxesColumnIncreasing,
        title: "Holistic Development",
        description:
            "Focus on concepts, practice and exam readiness together.",
    },
];

export default function FacultyIntroduction() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-[1700px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.35fr] lg:gap-16 lg:px-12">

                {/* Left image */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : -30,
                    }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="relative mx-auto w-full max-w-150"
                >

                    <div className="relative aspect-[0.95/1] w-full">
                        {/* Blue background frame */}
                        <div className="absolute inset-0 translate-x-3 translate-y-3 -rotate-3 rounded-[38px] bg-[#B8D8F8]" />

                        {/* Main image */}
                        <div className="absolute inset-0 -rotate-2 overflow-hidden rounded-[34px] border-[5px] border-white shadow-[0_15px_35px_rgba(20,55,95,0.12)]">
                            <Image
                                src="/images/faculty-intro.png"
                                alt="Faculty member teaching students in a classroom"
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover object-center"
                            />
                        </div>
                    </div>

                </motion.div>

                {/* Right content */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : 30,
                    }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="w-full"
                >

                    <div className="max-w-4xl">
                        {/* Eyebrow */}
                        <div className="flex items-center gap-4">
                            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-navy">
                                Our Teaching Team
                            </p>
                            <span className="h-px w-24 bg-linear-to-r from-brand-navy/70 to-transparent" />
                        </div>

                        {/* Heading */}
                        <h2 className="mt-6 font-heading text-4xl font-semibold leading-[1.12] text-brand-navy sm:text-5xl lg:text-6xl">
                            A Team Committed to{" "}
                            <span className="italic text-[#2474D2]">
                                Student Success.
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-6 max-w-4xl text-base leading-7 text-brand-navy sm:text-lg sm:leading-8">
                            Our faculty forms the backbone of the institute, combining
                            subject expertise with a practical, student-focused teaching
                            approach to build strong concepts, problem-solving skills and
                            long-term academic confidence.
                        </p>
                    </div>


                    {/* Faculty feature cards */}
                    <div className="mt-9 grid gap-4 sm:grid-cols-2">
                        {facultyFeatures.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{
                                        opacity: 0,
                                        y: shouldReduceMotion ? 0 : 18,
                                    }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: shouldReduceMotion ? 0 : index * 0.1,
                                    }}
                                    className="flex min-h-36.25 items-center gap-4 rounded-[24px] border border-[#DCE8F5] bg-white/80 p-4 shadow-[0_5px_18px_rgba(30,75,120,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_25px_rgba(30,75,120,0.10)] sm:gap-5 sm:p-5"
                                >
                                    {/* Icon */}
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[20px] bg-[#E0EDFA] text-[#123E70]">
                                        <Icon className="h-11 w-11" strokeWidth={1.7} />
                                    </div>

                                    {/* Separator */}
                                    <div className="h-20 w-px shrink-0 bg-[#B8D0E8]" />

                                    {/* Text */}
                                    <div>
                                        <h3 className="text-base font-bold leading-6 text-brand-navy sm:text-lg">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-brand-slate sm:text-base">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
