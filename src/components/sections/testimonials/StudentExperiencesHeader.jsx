"use client";

import { motion, useReducedMotion } from "framer-motion";
import { testimonialCategories } from "@/data/testimonials";

export default function StudentExperiencesHeader({
    activeCategory,
    onCategoryChange,
}) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 20,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-10 sm:mb-12 max-w-5xl px-4 text-center"
        >
            <div className="flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-primary/50 sm:w-20" />

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-text sm:text-sm">
                    Student Experiences
                </p>

                <span className="h-px w-12 bg-primary/50 sm:w-20" />
            </div>

            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-primary-text sm:text-4xl lg:text-5xl">
                What{" "}
                <span className="italic text-secondary-text">
                    Our Students
                </span>{" "}
                Say
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                Genuine feedback from students about their learning
                experience, academic growth and overall journey.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                {testimonialCategories.map((category) => {
                    const isActive =
                        activeCategory === category.value;

                    return (
                        <button
                            key={category.value}
                            type="button"
                            onClick={() =>
                                onCategoryChange(category.value)
                            }
                            aria-pressed={isActive}
                            className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 sm:px-7 ${
                                isActive
                                    ? "border-primary bg-primary text-white-text shadow-md"
                                    : "border-light-text/70 bg-background text-primary-text hover:border-border-dark/40 hover:bg-light-text/20"
                            }`}
                        >
                            {category.label}
                        </button>
                    );
                })}
            </div>
        </motion.div>
    );
}
