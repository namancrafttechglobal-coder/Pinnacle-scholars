"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    MessageSquareQuote,
    GraduationCap,
    Trophy,
} from "lucide-react";

const highlights = [
    {
        icon: MessageSquareQuote,
        label: "Real",
        sublabel: "Experiences",
    },
    {
        icon: GraduationCap,
        label: "Student",
        sublabel: "Journeys",
    },
    {
        icon: Trophy,
        label: "Academic",
        sublabel: "Growth",
    },
];

export default function TestimonialsPageHero() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : 24,
        },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="relative isolate overflow-hidden bg-background">
            <div className="relative mx-auto max-w-[1600px] overflow-hidden lg:min-h-170">

                {/* Student image */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : 35,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative min-h-95 overflow-hidden sm:min-h-120 lg:absolute lg:inset-y-0 lg:right-0 lg:min-h-0 lg:w-[60%]"
                >
                    <Image
                        src="/images/test-students.png"
                        alt="Students studying together in a classroom"
                        fill
                        preload
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover object-center"
                    />
                </motion.div>

                {/* Blue diagonal accent */}
                <div className="absolute inset-y-0 right-0 z-1 hidden w-[62%] bg-[#CDE3FC] lg:block [clip-path:polygon(33%_0,36%_0,4%_100%,0_100%)]" />

                {/* Left content */}
                <div className="relative z-10 flex flex-col justify-center bg-background px-6 py-15 sm:px-10 lg:min-h-170 lg:w-[62%] lg:px-12 lg:py-20 lg:[clip-path:polygon(0_0,100%_0,85%_100%,0_100%)] xl:px-16">

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        transition={{ staggerChildren: 0.13 }}
                        className="max-w-175"
                    >
                        {/* Section label */}
                        <motion.p
                            variants={reveal}
                            className="text-sm font-bold uppercase tracking-[0.18em] text-primary-text"
                        >
                            Student Testimonials
                            <span className="ml-5 inline-block h-px w-16 bg-primary/50 align-middle" />
                        </motion.p>

                        {/* Heading */}
                        <motion.h1
                            variants={reveal}
                            className="mt-5 sm:mt-8 font-heading text-4xl font-semibold leading-[1.08] text-primary-text sm:text-5xl lg:text-[68px]"
                        >
                            Hear It From
                            <span className="block">
                                Our{" "}
                                <span className="italic text-secondary-text">
                                    Students.
                                </span>
                            </span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            variants={reveal}
                            className="mt-4 sm:mt-7 max-w-162.5 text-base leading-7 sm:leading-8 text-muted-foreground sm:text-lg"
                        >
                            Real experiences, genuine feedback and inspiring
                            journeys from our students who have learned,
                            grown and achieved their goals with us.
                        </motion.p>

                        {/* Highlights */}
                        <motion.div
                            variants={reveal}
                            className="mt-9 grid grid-cols-3"
                        >
                            {highlights.map(({ icon: Icon, label, sublabel }, index) => (
                                <div
                                    key={label}
                                    className={`flex flex-col items-center gap-3 px-2 text-center ${index > 0
                                        ? "border-l border-light-text/80"
                                        : ""
                                        }`}
                                >
                                    <div className="flex h-15 w-15 sm:h-17 sm:w-17 items-center justify-center rounded-2xl border border-border bg-light-text/25 text-primary-text">
                                        <Icon
                                            className="h-7 w-7 sm:h-9 sm:w-9"
                                            strokeWidth={1.6}
                                        />
                                    </div>

                                    <p className="text-sm font-semibold leading-5 text-primary-text sm:text-base">
                                        {label}
                                        <span className="block">
                                            {sublabel}
                                        </span>
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
