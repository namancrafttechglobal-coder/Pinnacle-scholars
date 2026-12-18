"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function FacultyMembersHeader() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-10 max-w-4xl text-center"
        >
            <div className="mb-3 flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-[#2563EB]" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-navy sm:text-sm">
                    Our Faculty Members
                </span>

                <span className="h-px w-12 bg-[#2563EB]" />
            </div>

            <h2 className="font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                Meet Our Distinguished{" "}
                <span className="italic text-[#2563EB]">
                    Faculty
                </span>
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                A team of experienced educators, subject specialists and
                academic mentors dedicated to guiding students towards
                excellence.
            </p>
        </motion.div>
    );
}
