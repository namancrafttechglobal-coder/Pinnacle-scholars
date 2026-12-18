"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { studentResults } from "@/data/results";
import ResultCard from "./ResultCard";
import ResultsStats from "./ResultsStats";

export default function ResultsGrid() {
    const shouldReduceMotion = useReducedMotion();

    const [currentPage, setCurrentPage] = useState(0);

    const cardsPerPage = 4;
    const totalPages = Math.ceil(studentResults.length / cardsPerPage);

    const visibleResults = studentResults.slice(
        currentPage * cardsPerPage,
        (currentPage + 1) * cardsPerPage
    );

    const goToPrevious = () => {
        setCurrentPage((page) => (page - 1 + totalPages) % totalPages);
    };

    const goToNext = () => {
        setCurrentPage((page) => (page + 1) % totalPages);
    };

    return (
        <section className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">

                {/* Section heading */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 20,
                    }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-12 max-w-4xl text-center"
                >
                    <div className="flex items-center justify-center gap-4">
                        <span className="h-px w-12 bg-brand-navy/50 sm:w-20" />

                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-navy sm:text-sm">
                            Student Achievements
                        </p>

                        <span className="h-px w-12 bg-brand-navy/50 sm:w-20" />
                    </div>

                    <h2 className="mt-5 font-heading text-3xl font-semibold text-brand-navy sm:text-4xl lg:text-5xl">
                        Our Students,{" "}
                        <span className="italic text-[#245D89]">
                            Our Pride
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-brand-slate sm:text-base">
                        A glimpse of the achievements by our students in
                        various competitive and academic examinations.
                    </p>
                </motion.div>

                {/* Achievement carousel */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentPage}
                        initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
                        transition={{ duration: 0.3 }}
                        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {visibleResults.map((result) => (
                            <ResultCard key={result.id} result={result} />
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* Carousel controls */}
                {totalPages > 1 && (
                    <div className="mt-8 flex items-center justify-center gap-8">
                        <button
                            type="button"
                            onClick={goToPrevious}
                            aria-label="Previous achievements"
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8D0E8] text-brand-navy transition hover:bg-[#E5F1FC]"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>

                        <div className="flex items-center gap-3">
                            {Array.from({ length: totalPages }).map((_, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => setCurrentPage(index)}
                                    aria-label={`Go to achievement page ${index + 1}`}
                                    aria-current={currentPage === index ? "true" : undefined}
                                    className={`h-3.5 w-3.5 rounded-full transition-all ${currentPage === index
                                            ? "scale-110 bg-[#174B78]"
                                            : "bg-gray-300 hover:bg-gray-400"
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={goToNext}
                            aria-label="Next achievements"
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8D0E8] text-brand-navy transition hover:bg-[#E5F1FC]"
                        >
                            <ArrowRight className="h-5 w-5" />
                        </button>
                    </div>
                )}

                <ResultsStats />

            </div>
        </section>
    );
}
