"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function FeaturedTestimonialHeader() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-12 max-w-4xl px-4 text-center"
        >
            <div className="flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-brand-navy/50 sm:w-20" />

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-navy sm:text-sm">
                    Featured Student Testimonial
                </p>

                <span className="h-px w-12 bg-brand-navy/50 sm:w-20" />
            </div>

            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                A Student’s Experience, In Their{" "}
                <span className="italic text-[#245D89]">
                    Own Words
                </span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-brand-slate sm:text-lg">
                A closer look at how teaching, guidance and the learning
                environment contribute to students’ academic journeys.
            </p>
        </motion.div>
    );
}
