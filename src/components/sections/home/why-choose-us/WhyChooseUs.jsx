"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    Trophy,
    UsersRound,
    Layers3,
    Target,
    BookOpen,
    Globe2,
    GraduationCap,
} from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const features = [
    {
        title: "Structured Learning",
        description: "A clear, step-by-step approach for consistent academic progress.",
        icon: Layers3,
        className: "lg:col-span-1",
    },
    {
        title: "Focused Practice",
        description: "Regular practice and focused preparation to strengthen understanding.",
        icon: Target,
        className: "lg:col-span-1",
    },
    {
        title: "Personalised Guidance",
        description: "Academic support and doubt resolution throughout the learning journey.",
        icon: UsersRound,
        className: "lg:col-span-1",
    },
];

function FeatureCard({ feature, index }) {
    const Icon = feature.icon;

    return (
        <motion.div
            variants={fadeUp}
            className={`rounded-2xl border border-border-dark/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${feature.className}`}
        >
            <Icon size={38} strokeWidth={1.5} className="text-primary-text" />

            <h3 className="mt-7 font-heading text-2xl font-semibold leading-tight text-primary-text">
                {feature.title}
            </h3>

            <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {feature.description}
            </p>
        </motion.div>
    );
}

export default function WhyChooseUs() {
    const reducedMotion = useReducedMotion();

    return (
        <section className="bg-background py-18 lg:py-32">
            <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <motion.div
                    initial={reducedMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                    className="grid gap-7 lg:grid-cols-[1.1fr_0.8fr] lg:items-center"
                >
                    <div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-text">
                                Why Choose Us
                            </span>
                            <span className="h-px w-16 bg-primary/40" />
                        </div>
                                                 
                        <h2 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-[1.12] text-primary-text sm:text-5xl lg:text-6xl">
                            A learning experience that drives{" "}
                            <span className="italic">real results.</span>
                        </h2>
                    </div>      

                    <p className="max-w-xl border-l border-border-dark/30 pl-6 text-base leading-7 text-muted-foreground">
                        A focused, student-first approach, experienced faculty and a
                        structured learning environment to support your academic goals.
                    </p>
                </motion.div>

                {/* Bento grid */}
                <motion.div
                    variants={{
                        hidden: {},
                        visible: {
                            transition: { staggerChildren: 0.12 },
                        },
                    }}
                    initial={reducedMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4"
                >
                    {/* Result-oriented */}
                    <motion.div
                        variants={fadeUp}
                        className="relative flex min-h-68 sm:min-h-72.5 flex-col justify-between overflow-hidden rounded-2xl bg-primary p-7 text-white-text lg:col-span-1"
                    >
                        <Trophy size={42} strokeWidth={1.5} />

                        <div className="relative z-10">
                            <h3 className="font-heading text-2xl sm:text-3xl font-semibold leading-tight">
                                Result-Oriented Preparation
                            </h3>
                            <p className="mt-4 text-sm leading-7 text-white-text/75">
                                A structured approach that builds conceptual clarity and
                                examination readiness.
                            </p>
                        </div>

                        <div className="absolute -bottom-20 -right-10 size-64 rounded-full border border-border/10" />
                        <div className="absolute -bottom-28 -right-2 size-64 rounded-full border border-border/10" />
                    </motion.div>

                    {/* Experienced faculty */}
                    <motion.div
                        variants={fadeUp}
                        className="grid min-h-68 sm:min-h-72.5 overflow-hidden rounded-2xl border border-border-dark/10 bg-white sm:grid-cols-2 lg:col-span-2"
                    >
                        <div className="flex flex-col justify-center p-7">
                            <UsersRound size={38} strokeWidth={1.5} className="text-primary-text" />

                            <h3 className="mt-6 font-heading text-2xl font-semibold leading-tight text-primary-text">
                                Experienced Faculty
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-muted-foreground">
                                Learn through guidance from dedicated educators and subject
                                specialists.
                            </p>
                        </div>

                        <div className="relative min-h-57.5 bg-background">
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-br from-primary to-brand-slate">
                                <GraduationCap size={58} strokeWidth={1.2} className="text-white" />
                                <span className="text-xs uppercase tracking-[0.2em] text-white-text">
                                    Academic Mentorship
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Structured learning */}
                    <FeatureCard feature={features[0]} index={0} />

                    {/* Focused practice */}
                    <FeatureCard feature={features[1]} index={1} />

                    {/* Student image */}
                    <motion.div
                        variants={fadeUp}
                        className="relative min-h-72.5 overflow-hidden rounded-2xl bg-background"
                    >
                        <Image
                            src="/images/why.png"
                            alt="Student focused on academic preparation"
                            fill
                            sizes="(max-width: 768px) 100vw, 25vw"
                            className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                    </motion.div>

                    {/* Personalised guidance */}
                    <FeatureCard feature={features[2]} index={2} />

                    {/* Global opportunities */}
                    <motion.div
                        variants={fadeUp}
                        className="relative flex min-h-68 sm:min-h-72.5 flex-col justify-between overflow-hidden rounded-2xl bg-primary p-7 text-white-text lg:col-span-1"
                    >
                        <Globe2 size={42} strokeWidth={1.5} />

                        <div className="relative z-10">
                            <h3 className="font-heading text-2xl sm:text-3xl font-semibold leading-tight">
                                Global Opportunities
                            </h3>
                            <p className="mt-4 text-sm leading-7 text-white-text/75">
                                Guidance for SAT, IELTS and international study pathways.
                            </p>
                        </div>

                        <BookOpen className="absolute -bottom-8 -right-8 size-40 text-white-text/10" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
