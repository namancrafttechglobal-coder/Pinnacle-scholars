
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays } from "lucide-react";

export default function PrivacyPolicyHero({
    lastUpdated = "17 December 2026",
}) {
    const shouldReduceMotion = useReducedMotion();

    const contentAnimation = {
        initial: shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.7, ease: "easeOut" },
    };

    return (
        <section className="relative isolate overflow-hidden bg-background">
            {/* Right Background Shape */}
            <div className="pointer-events-none absolute -right-40 top-8 hidden h-142.5 w-212.5 rounded-[50%] bg-[#E2ECF9] lg:block" />

            {/* Bottom Surface */}
            <div className="pointer-events-none absolute -bottom-40 -left-32 hidden h-65 w-162.5 rounded-full bg-[#E5EEFC] lg:block" />

            <div className="container relative mx-auto grid min-h-145 items-center gap-10 px-5 py-16 sm:px-8 lg:min-h-155 lg:grid-cols-[1.1fr_0.9fr] lg:gap-4 lg:py-20">

                {/* Left Content */}
                <motion.div
                    {...contentAnimation}
                    className="relative z-10 max-w-3xl"
                >
                    {/* Eyebrow */}
                    <div className="mb-6 flex items-center gap-5">
                        <span className="text-sm font-bold uppercase tracking-wide text-brand-navy">
                            Legal Information
                        </span>

                        <span className="h-px w-16 bg-brand-navy/60" />
                    </div>

                    {/* Heading */}
                    <h1 className="font-heading text-5xl font-semibold leading-[1.1] tracking-tight text-brand-navy sm:text-6xl md:text-7xl xl:text-[88px]">
                        Privacy{" "}
                        <span className="italic text-blue-600">
                            Policy
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-7 max-w-3xl text-base leading-8 text-[#526174] sm:text-lg md:text-xl">
                        Your privacy and trust are important to us.
                        This Privacy Policy explains how we collect,
                        use, protect and manage your information.
                    </p>

                    {/* Last Updated */}
                    <div className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#E7EFFB] px-5 py-3 text-sm font-medium text-brand-navy sm:text-base">
                        <CalendarDays
                            size={21}
                            strokeWidth={1.8}
                        />

                        <span>
                            Last updated: {lastUpdated}
                        </span>
                    </div>
                </motion.div>

                {/* Right Illustration */}
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, x: 35 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.9,
                        delay: 0.15,
                        ease: "easeOut",
                    }}
                    className="relative mx-auto flex min-h-85 w-full max-w-155 items-center justify-center lg:min-h-125"
                >
                    {/* Illustration */}
                    <div className="relative z-10 h-85 w-full sm:h-107.5 lg:h-125">
                        <Image
                            src="/images/privacy.png"
                            alt="Privacy protection illustration with a shield and document"
                            fill
                            preload
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-contain object-center"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
