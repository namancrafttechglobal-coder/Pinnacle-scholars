"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    UsersRound,
    BookOpen,
    Award,
    ArrowRight,
    Phone,
} from "lucide-react";

const facultyHighlights = [
    {
        icon: UsersRound,
        title: "Experienced",
        subtitle: "Educators",
    },
    {
        icon: BookOpen,
        title: "Subject",
        subtitle: "Specialists",
    },
    {
        icon: Award,
        title: "Mentorship",
        subtitle: "& Guidance",
    },
];

export default function FacultyPageHero() {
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
                        {/* Eyebrow */}
                        <div className="flex items-center gap-4">
                            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-navy">
                                Our Faculty
                            </p>
                            <span className="h-px w-24 bg-linear-to-r from-brand-navy/70 to-transparent" />
                        </div>

                        {/* Heading */}
                        <h1 className="mt-10 font-heading text-4xl font-semibold leading-[1.12] text-brand-navy sm:text-5xl xl:text-7xl">
                            Meet the Minds Behind{" "}
                            <span className="italic text-[#245D89]">
                                Your Success.
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-7 max-w-2xl text-base leading-7 text-brand-navy sm:text-lg sm:leading-8">
                            A team of experienced and dedicated educators who bring
                            subject expertise, real insight and a student-first approach
                            to every class.
                        </p>

                        {/* Faculty highlights */}
                        <div className="mt-10 grid max-w-2xl grid-cols-3 divide-x divide-[#B8D0E8]">
                            {facultyHighlights.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className="flex flex-col items-center px-2 text-center sm:px-5"
                                    >
                                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E0EDFA] text-[#174B78]">
                                            <Icon className="h-9 w-9" strokeWidth={1.7} />
                                        </div>

                                        <p className="mt-3 text-sm font-bold leading-5 text-brand-navy sm:text-base">
                                            {item.title}
                                            <br />
                                            {item.subtitle}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* CTA buttons */}
                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link
                                href="/faculty"
                                className="group inline-flex items-center gap-4 rounded-full bg-[#082F5B] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#174B78]"
                            >
                                Meet Our Faculty
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-3 rounded-full border border-brand-navy px-8 py-4 text-sm font-semibold text-brand-navy transition hover:bg-brand-navy hover:text-white"
                            >
                                <Phone className="h-5 w-5" />
                                Get in Touch
                            </Link>
                        </div>
                    </div>

                </motion.div>


                {/* Right faculty image */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : 30,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-y-0 right-0 hidden w-[52%] lg:block"
                >
                    <div className="absolute inset-0 overflow-hidden [clip-path:ellipse(90%_100%_at_90%_50%)]">
                        <Image
                            src="/images/faculty-hero.png"
                            alt="Faculty team"
                            fill
                            preload
                            sizes="58vw"
                            className="object-contain object-[40%_center]"
                        />
                    </div>
                </motion.div>

            </div>

            {/* Bottom decorative wave */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-24 w-full overflow-hidden">
                <svg
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                    aria-hidden="true"
                >
                    <path
                        d="M0 20 C180 100 320 120 520 90 C720 55 850 100 1030 75 S1250 20 1440 35 V120 H0 Z"
                        fill="#DCEBFA"
                    />
                    <path
                        d="M0 65 C180 110 350 115 540 95 S900 105 1100 80 S1350 45 1440 55 V120 H0 Z"
                        fill="#B8D8F5"
                        opacity="0.75"
                    />
                </svg>
            </div>

        </section>
    );
}
