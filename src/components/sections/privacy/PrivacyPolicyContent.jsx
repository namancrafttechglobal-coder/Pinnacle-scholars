"use client";

import { CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function PrivacyPolicyContent({ sections = [] }) {
    const shouldReduceMotion = useReducedMotion();

    if (!sections.length) return null;

    const renderPoints = (points, sectionId) => (
        <ul className="mt-4 space-y-2.5">
            {points.map((point, pointIndex) => (
                <li
                    key={`${sectionId}-${pointIndex}`}
                    className="flex items-start gap-3 text-sm leading-7 text-dark-text sm:text-base"
                >
                    <CheckCircle2
                        size={19}
                        strokeWidth={2.5}
                        className="mt-1 shrink-0 fill-secondary-text text-white-text"
                    />
                    <span className="min-w-0">{point}</span>
                </li>
            ))}
        </ul>
    );

    return (
        <div className="min-w-0 rounded-[24px] border border-border bg-secondary/90 px-5 py-7 shadow-[0_4px_20px_rgba(16,39,70,0.025)] sm:px-8 lg:px-10">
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
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: 0.55,
                            delay: shouldReduceMotion ? 0 : 0.05,
                        }}
                        className={`scroll-mt-32 py-5 first:pt-0 last:pb-0 sm:py-7 ${index !== sections.length - 1
                                ? "border-b border-dark-text/10"
                                : ""
                            }`}
                    >
                        <div className="flex flex-col sm:flex-row min-w-0 items-start gap-4 sm:gap-5">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-light-text/25 text-primary-text sm:size-17">
                                <SectionIcon className='h-7 w-7 sm:h-8 sm:w-8' strokeWidth={1.8} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h2 className="font-heading text-2xl font-semibold leading-tight text-primary-text sm:text-3xl">
                                    {section.title}
                                </h2>

                                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-primary-text/90 sm:text-base sm:leading-8">
                                    {section.description}
                                </p>

                                {section.groups?.map((group) => (
                                    <div
                                        key={group.title}
                                        className="mt-5"
                                    >
                                        <h3 className="font-semibold text-primary-text">
                                            {group.title}
                                        </h3>
                                        {renderPoints(
                                            group.points,
                                            `${section.id}-${group.title}`
                                        )}
                                    </div>
                                ))}

                                {section.points?.length > 0 &&
                                    renderPoints(
                                        section.points,
                                        section.id
                                    )}

                                {section.additionalDescription && (
                                    <p className="mt-4 whitespace-pre-line text-sm leading-7 text-primary-text/90 sm:text-base sm:leading-8">
                                        {section.additionalDescription}
                                    </p>
                                )}

                                {section.footer && (
                                    <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#374151] sm:text-base sm:leading-8">
                                        {section.footer}
                                    </p>
                                )}
                            </div>
                        </div>
                    </motion.section>
                );
            })}
        </div>
    );
}
