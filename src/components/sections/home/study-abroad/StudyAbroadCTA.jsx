"use client";

import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function StudyAbroadCTA() {
    const reducedMotion = useReducedMotion();

    return (
        <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="grid gap-6 border-t border-border-dark/10 pt-8 lg:grid-cols-[auto_1fr_1fr_auto] lg:items-center lg:gap-7"
        >
            <div className="flex size-16 items-center justify-center rounded-xl bg-silver/25 text-primary-text">
                <Globe2 size={36} strokeWidth={1.4} />
            </div>

            <h3 className="font-heading text-2xl font-semibold italic leading-tight text-primary-text sm:text-3xl">
                Plan your study abroad journey.
            </h3>

            <p className="text-sm leading-5 text-muted-foreground">
                Get guidance to explore suitable courses, universities and
                international education pathways.
            </p>

            <Link
                href="/study-abroad"
                className="group inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-primary px-6 text-sm font-semibold text-white-text transition-all duration-300 hover:bg-primary/80"
            >
                Explore Study Abroad
                <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                />
            </Link>
        </motion.div>
    );
}
