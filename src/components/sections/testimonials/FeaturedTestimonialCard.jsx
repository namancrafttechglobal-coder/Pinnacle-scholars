"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Quote } from "lucide-react";

export default function FeaturedTestimonialCard({ testimonial }) {
    const shouldReduceMotion = useReducedMotion();

    if (!testimonial) return null;

    return (
        <div className="grid items-center gap-6 lg:grid-cols-[0.85fr_1.5fr] lg:gap-0">
            {/* Student portrait */}
            <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto aspect-4/4.5 w-full max-w-md overflow-hidden rounded-[32px] bg-background lg:-mr-8.75 lg:aspect-[0.9/1]"
            >
                <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-fill object-center"
                />
            </motion.div>

            {/* Testimonial content */}
            <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative rounded-[28px] border border-border bg-secondary/90 p-6 shadow-[0_12px_35px_rgba(30,75,120,0.08)] sm:p-9 lg:py-12 lg:pl-16 lg:pr-10"
            >
                <Quote className="absolute right-7 top-5 h-15 w-15 rotate-180 text-light-text/40 sm:h-20 sm:w-20" />

                <div className="relative">
                    <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-light-text/30 text-primary-text">
                        <Quote className="h-9 w-9 fill-current" />
                    </div>

                    <p className="text-base leading-7 text-primary-text sm:text-lg sm:leading-9">
                        {testimonial.quote}
                    </p>

                    <div className="mt-6 sm:mt-9 border-t border-border-dark/20 pt-5 sm:pt-7">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                            <div>
                                <h3 className="text-xl font-bold text-primary-text">
                                    {testimonial.name}
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {testimonial.qualification}
                                </p>
                            </div>

                            <div className="hidden h-12 w-px bg-primary/15 sm:block" />

                            <span className="inline-flex w-fit items-center gap-2 rounded-xl bg-light-text/30 px-4 py-3 text-sm font-semibold text-primary-text">
                                <GraduationCap className="h-5 w-5" />
                                {testimonial.course}
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
