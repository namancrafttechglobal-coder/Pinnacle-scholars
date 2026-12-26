"use client";

import {
    Atom,
    FlaskConical,
    Calculator,
    BookOpen,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const subjectIcons = {
    physics: Atom,
    chemistry: FlaskConical,
    mathematics: Calculator,
    math: Calculator,
};

const subjectColors = [
    "bg-[#E5EEFC]",
    "bg-[#E3F5F1]",
    "bg-[#EBEAFE]",
];

export default function CourseSubjects({ subjects = [] }) {
    const shouldReduceMotion = useReducedMotion();

    if (!subjects.length) return null;

    return (
        <section className="relative overflow-hidden bg-background py-20 md:py-24">
            <div className="container relative mx-auto px-5 sm:px-8">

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
                    className="mx-auto mb-14 max-w-4xl text-center"
                >
                    <div className="mb-3 flex items-center justify-center gap-5">
                        <span className="h-px w-12 bg-brand-navy/60" />

                        <span className="text-sm font-bold uppercase tracking-wider text-brand-navy">
                            Course Subjects
                        </span>

                        <span className="h-px w-12 bg-brand-navy/60" />
                    </div>

                    <h2 className="font-heading text-4xl font-semibold leading-tight text-brand-navy sm:text-5xl md:text-6xl">
                        Subject-Focused{" "}
                        <span className="italic text-secondary-text">
                            Preparation
                        </span>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                        Explore the core subjects covered in this programme
                        and develop a strong foundation through focused learning.
                    </p>
                </motion.div>

                {/* Subject Cards */}
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {subjects.map((item, index) => {
                        const subject =
                            typeof item === "string"
                                ? { name: item }
                                : item;

                        const subjectName = subject.name || subject.title;
                        const normalizedName = subjectName?.toLowerCase();

                        const SubjectIcon =
                            subject.icon
                                ? BookOpen
                                : subjectIcons[normalizedName] || BookOpen;

                        return (
                            <motion.article
                                key={subject.id || subjectName || index}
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
                                    delay: index * 0.1,
                                }}
                                className="group overflow-hidden rounded-[26px] border border-[#E2EAF4] bg-white shadow-[0_8px_24px_rgba(16,39,70,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(16,39,70,0.10)]"
                            >
                                {/* Card Top */}
                                <div className={`relative min-h-70 overflow-hidden p-7 ${subjectColors[index % subjectColors.length]}`}>

                                    {/* Decorative Circle */}
                                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/45" />

                                    {/* Optional Subject Image */}
                                    {subject.image && (
                                        <div className="absolute inset-y-0 right-0 w-[52%]">
                                            <img
                                                src={subject.image}
                                                alt=""
                                                className="h-full w-full object-contain object-bottom-right"
                                            />
                                        </div>
                                    )}

                                    {/* Subject Content */}
                                    <div className="relative z-10 max-w-[68%]">
                                        <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-brand-navy text-white shadow-sm">
                                            <SubjectIcon size={32} strokeWidth={1.8} />
                                        </div>

                                        <h3 className="font-heading text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                                            {subjectName}
                                        </h3>

                                        {subject.description && (
                                            <p className="mt-5 text-base leading-7 text-[#34465F]">
                                                {subject.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Card Bottom */}
                                <div className="p-7">
                                    <div className="mb-4 h-px bg-[#E5EAF1]" />

                                    <h4 className="mb-4 text-lg font-bold text-brand-navy">
                                        Key Areas
                                    </h4>

                                    {subject.keyAreas?.length > 0 ? (
                                        <div className="flex flex-wrap gap-2.5">
                                            {subject.keyAreas.map((area) => (
                                                <span
                                                    key={area}
                                                    className="rounded-full bg-[#EDF2F8] px-4 py-2 text-sm font-medium text-[#243B59]"
                                                >
                                                    {area}
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-brand-muted">
                                            Subject topics will be updated soon.
                                        </p>
                                    )}
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
