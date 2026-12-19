"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    Headset,
    UsersRound,
    Plane,
    MapPin,
} from "lucide-react";

const contactHighlights = [
    { icon: Headset, label: "Course", sublabel: "Enquiry" },
    { icon: UsersRound, label: "Academic", sublabel: "Guidance" },
    { icon: Plane, label: "Study", sublabel: "Abroad" },
    { icon: MapPin, label: "Visit Our", sublabel: "Institute" },
];

export default function ContactPageHero() {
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
            <div className="relative mx-auto min-h-170 max-w-[1600px] overflow-hidden">
                {/* Reception image */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : 35,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-y-0 right-0 hidden w-[62%] lg:block"
                >
                    <Image
                        src="/images/Lounge.png"
                        alt="Modern institute reception area"
                        fill
                        preload
                        sizes="62vw"
                        className="object-cover object-center"
                    />
                </motion.div>

                {/* Blue diagonal accent */}
                <div className="absolute inset-y-0 right-0 hidden w-[62%] bg-[#CFE2FF] lg:block [clip-path:polygon(33%_0,36%_0,4%_100%,0_100%)]" />

                {/* Left content */}
                <div className="relative z-10 flex min-h-170 w-full flex-col justify-center bg-background px-6 py-16 sm:px-10 lg:w-[62%] lg:px-12 lg:py-20 lg:[clip-path:polygon(0_0,100%_0,85%_100%,0_100%)] xl:px-16">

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
                            Contact Us
                            <span className="ml-5 inline-block h-px w-16 bg-primary/50 align-middle" />
                        </motion.p>

                        {/* Heading */}
                        <motion.h1
                            variants={reveal}
                            className="mt-6 sm:mt-8 font-heading text-5xl font-semibold leading-[1.05] text-primary-text sm:text-6xl lg:text-[76px]"
                        >
                            Get in Touch
                            <span className="block italic text-secondary-text">
                                With Us
                            </span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            variants={reveal}
                            className="mt-6 sm:mt-7 max-w-162.5 text-base leading-7 sm:leading-8 text-muted-foreground sm:text-lg"
                        >
                            Have a question or need guidance? We are here
                            to help you with course details, academic
                            guidance and study abroad opportunities.
                        </motion.p>

                        {/* Contact highlights */}
                        <motion.div
                            variants={reveal}
                            className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-0"
                        >
                            {contactHighlights.map(({ icon: Icon, label, sublabel }, index) => (
                                <div
                                    key={label}
                                    className={`flex flex-col items-center sm:items-start gap-3 px-2 sm:px-4 ${index > 0
                                        ? "sm:border-l sm:border-border-dark/20"
                                        : ""
                                        }`}
                                >
                                    <div className="flex h-15 w-15 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-border bg-light-text/25 text-primary-text">
                                        <Icon
                                            className="h-7 w-7 sm:h- sm:w-8"
                                            strokeWidth={1.6}
                                        />
                                    </div>

                                    <p className="text-sm font-semibold leading-6 text-primary-text sm:text-base">
                                        {label}
                                        <span className="block">{sublabel}</span>
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Decorative bottom wave */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-12 w-full bg-[#EAF2FC] [clip-path:polygon(0_25%,12%_75%,28%_35%,43%_80%,60%_30%,75%_65%,100%_25%,100%_100%,0_100%)] sm:h-16" />
        </section>
    );
}
