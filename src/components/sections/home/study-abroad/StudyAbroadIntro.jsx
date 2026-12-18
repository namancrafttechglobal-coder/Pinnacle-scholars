"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import StudyAbroadServices from "./StudyAbroadServices";

export default function StudyAbroadIntro() {
    const reducedMotion = useReducedMotion();

    return (
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

            {/* Left content */}
            <motion.div
                initial={reducedMotion ? false : { opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
            >
                <div className="flex items-center gap-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-text">
                        Study Abroad Programme
                    </span>
                    <span className="h-px w-16 bg-primary/40" />
                </div>

                <h2 className="mt-5 max-w-2xl font-heading text-4xl font-semibold leading-[1.12] text-primary-text sm:text-5xl lg:text-6xl">
                    Your global education journey, with the
                    <span className="block italic">right guidance.</span>
                </h2>

                <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
                    Comprehensive support for international admissions,
                    from test preparation to university selection,
                    applications and visa guidance.
                </p>

                <div className="mt-9">
                    <StudyAbroadServices />
                </div>

                <Link
                    href="/study-abroad"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary-text transition-colors hover:text-primary-text/80"
                >
                    Explore Study Abroad
                    <ArrowUpRight size={18} />
                </Link>
            </motion.div>

            {/* Right image */}
            <motion.div
                initial={reducedMotion ? false : { opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                className="relative min-h-105 overflow-hidden rounded-[28px] bg-secondary sm:min-h-135"
            >
                <Image
                    src="/images/abroad.png"
                    alt="Student exploring international education opportunities"
                    fill
                    preload={false}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-primary/30 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 max-w-65 rounded-xl border border-secondary/30 bg-secondary/90 p-4 shadow-xl backdrop-blur-md">
                    <p className="font-heading text-xl font-semibold italic text-primary-text">
                        Think beyond borders.
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Explore new academic possibilities around the world.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
