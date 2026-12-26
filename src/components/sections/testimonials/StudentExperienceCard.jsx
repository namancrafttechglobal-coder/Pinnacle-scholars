"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Quote } from "lucide-react";

export default function StudentExperienceCard({ student, index = 0 }) {
    const shouldReduceMotion = useReducedMotion();

    if (!student) return null;

    return (
        <motion.article
            initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 20,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : (index % 3) * 0.1,
            }}
            className="relative flex h-full flex-col gap-5 rounded-[24px] border border-border bg-secondary p-8 shadow-[0_5px_18px_rgba(30,75,120,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(30,75,120,0.12)] sm:flex-row sm:items-center sm:gap-5 sm:p-5"
        >
            <div className="relative mx-auto aspect-4/4.5 w-full max-w-45 shrink-0 overflow-hidden rounded-[20px] bg-secondary sm:mx-0 sm:aspect-[0.85/1] sm:w-[38%]">
                <Image
                    src={student.image}
                    alt={student.name}
                    fill
                    sizes="(max-width: 640px) 180px, 180px"
                    className="object-cover"
                />
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
                <Quote className="mb-2 h-5 w-5 sm:h-8 sm:w-8 rotate-180 fill-primary text-primary-text" />

                <p className="text-sm leading-6 text-primary-text sm:text-[15px] sm:leading-6">
                    {student.quote}
                </p>

                <div className="mt-4 sm:mt-5 border-t border-[# pt-3 sm:pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0">
                            <h3 className="truncate text-base font-bold text-primary-text">
                                {student.name}
                            </h3>

                            <p className="mt-1 text-sm text-muted-foreground">
                                {student.qualification}
                            </p>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-light-text/25 px-3 py-2 text-xs font-semibold text-primary-text">
                            <GraduationCap className="h-4 w-4" />
                            {student.course}
                        </span>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}
