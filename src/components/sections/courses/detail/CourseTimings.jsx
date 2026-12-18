
"use client";

import {
    Clock3,
    CalendarDays,
    Sunrise,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const batchIcons = [CalendarDays, Sunrise, CalendarDays];

export default function CourseTimings({ timings = [] }) {
    const shouldReduceMotion = useReducedMotion();

    if (!timings.length) return null;

    return (
        <section className="relative overflow-hidden bg-background py-20 md:py-24">
            <div className="container mx-auto px-5 sm:px-8">
                {/* Section Heading */}
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 text-center"
                >
                    <div className="mb-3 flex items-center justify-center gap-5">
                        <span className="h-px w-12 bg-brand-navy/60" />

                        <span className="text-sm font-bold uppercase tracking-wider text-brand-navy">
                            Course Timing
                        </span>

                        <span className="h-px w-12 bg-brand-navy/60" />
                    </div>

                    <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-5xl md:text-6xl">
                        Batch Timings{" "}
                        <span className="italic text-blue-600">
                            & Schedule
                        </span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[#526174] sm:text-lg">
                        Explore the available batches and choose a schedule
                        that fits your routine.
                    </p>
                </motion.div>

                {/* Timing Cards */}
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {timings.map((batch, index) => {
                        const BatchIcon =
                            batchIcons[index % batchIcons.length];

                        return (
                            <motion.article
                                key={batch.batch}
                                initial={
                                    shouldReduceMotion
                                        ? { opacity: 1 }
                                        : { opacity: 0, y: 24 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.15,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.12,
                                }}
                                className="rounded-[26px] border border-[#E1E9F3] border-b-4 border-b-primary bg-white p-6 shadow-[0_6px_22px_rgba(16,39,70,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,39,70,0.09)] sm:p-7"
                            >
                                {/* Card Header */}
                                <div className="mb-6 flex items-center gap-5">
                                    <div className="flex size-19.5 shrink-0 items-center justify-center rounded-[20px] bg-[#EAF1FD] text-brand-navy">
                                        <BatchIcon
                                            size={37}
                                            strokeWidth={1.8}
                                        />
                                    </div>

                                    <h3 className="font-heading text-xl font-semibold text-brand-navy sm:text-2xl">
                                        {batch.batch}
                                    </h3>
                                </div>

                                <div className="mb-2 h-px bg-[#E5EAF1]" />

                                {/* Available Timings */}
                                <div className="space-y-0">
                                    {batch.slots.map((slot, slotIndex) => (
                                        <div
                                            key={`${batch.batch}-${slotIndex}`}
                                            className="flex min-h-17 items-center justify-between gap-3 border-b border-[#E8EDF3] last:border-b-0"
                                        >
                                            <div className="flex shrink-0 items-center gap-3">
                                                <Clock3
                                                    size={21}
                                                    strokeWidth={1.9}
                                                    className="text-brand-navy"
                                                />

                                                <span className="text-sm font-semibold text-brand-navy sm:text-base">
                                                    {batch.slots.length > 1
                                                        ? `Slot ${slotIndex + 1}`
                                                        : "Timings"}
                                                </span>
                                            </div>

                                            <span className="text-right text-sm font-medium text-brand-slate sm:text-base">
                                                {slot}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
