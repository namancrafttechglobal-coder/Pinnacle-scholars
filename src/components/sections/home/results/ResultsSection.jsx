"use client";

import Link from "next/link";
import { ArrowRight, Mountain } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { studentResults } from "@/data/results";
import ResultsHeader from "./ResultsHeader";
import ResultCard from "./ResultCard";

export default function ResultsSection() {
    const reducedMotion = useReducedMotion();

    return (
        <section className="bg-[#F5F7FA] py-24 lg:py-32">
            <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">

                <ResultsHeader />

                {/* Student result cards */}
                <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {studentResults.map((student, index) => (
                        <ResultCard
                            key={student.id}
                            student={student}
                            index={index}
                        />
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-6 grid gap-5 rounded-2xl border border-brand-navy/10 bg-white p-5 sm:grid-cols-[auto_1fr_1fr_auto] sm:items-center sm:px-7"
                >
                    <Mountain
                        size={43}
                        strokeWidth={1.4}
                        className="text-brand-navy"
                    />

                    <h3 className="font-heading text-2xl font-semibold italic text-brand-navy">
                        More student achievements.
                    </h3>

                    <p className="text-sm leading-6 text-brand-muted">
                        Explore academic achievements across different examinations
                        and educational pathways.
                    </p>

                    <Link
                        href="/results"
                        className="inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-brand-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-slate"
                    >
                        View All Results
                        <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
