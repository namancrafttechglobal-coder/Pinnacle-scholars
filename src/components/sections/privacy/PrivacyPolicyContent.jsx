
"use client";

import { CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function PrivacyPolicyContent({ sections = [] }) {
    const shouldReduceMotion = useReducedMotion();

    if (!sections.length) return null;

    return (
        <div className="min-w-0 rounded-[24px] border border-[#EDF1F7] bg-white/80 px-5 py-7 shadow-[0_4px_20px_rgba(16,39,70,0.025)] sm:px-8 lg:px-10">
            {sections.map((section, index) => {
                const SectionIcon = section.icon;

                return (
                    <motion.section
                        key={section.id}
                        id={section.id}
                        initial={
                            shouldReduceMotion
                                ? { opacity: 1 }
                                : { opacity: 0, y: 20 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{
                            once: true,
                            amount: 0.15,
                        }}
                        transition={{
                            duration: 0.55,
                            delay: shouldReduceMotion ? 0 : 0.05,
                        }}
                        className={`scroll-mt-32 py-6 first:pt-0 last:pb-0 sm:py-7 ${
                            index !== sections.length - 1
                                ? "border-b border-[#E1E5EB]"
                                : ""
                        }`}
                    >
                        {/* Section Header */}
                        <div className="flex items-start gap-5">
                            {/* Icon */}
                            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAF1FD] text-brand-navy sm:size-[68px]">
                                <SectionIcon
                                    size={30}
                                    strokeWidth={1.8}
                                />
                            </div>

                            {/* Content */}
                            <div className="min-w-0 flex-1">
                                <h2 className="font-heading text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
                                    {section.title}
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-[#374151] sm:text-base sm:leading-8">
                                    {section.description}
                                </p>

                                {/* Bullet Points */}
                                {section.points?.length > 0 && (
                                    <ul className="mt-4 space-y-2.5">
                                        {section.points.map((point, pointIndex) => (
                                            <li
                                                key={`${section.id}-${pointIndex}`}
                                                className="flex items-start gap-3 text-sm leading-7 text-[#374151] sm:text-base"
                                            >
                                                <CheckCircle2
                                                    size={19}
                                                    strokeWidth={2.5}
                                                    className="mt-1 shrink-0 fill-blue-600 text-white"
                                                />

                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </motion.section>
                );
            })}
        </div>
    );
}
