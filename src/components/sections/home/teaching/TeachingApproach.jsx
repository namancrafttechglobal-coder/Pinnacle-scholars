"use client";

import Image from "next/image";
import Link from "next/link";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
    useSpring,
} from "framer-motion";
import { useRef } from "react";
import {
    BookOpen,
    Layers3,
    Target,
    ClipboardCheck,
    Trophy,
    ArrowRight,
} from "lucide-react";

const programmes = [
    { label: "JEE (Engineering)", href: "/courses/jee" },
    { label: "NEET (Medical)", href: "/courses/neet" },
    { label: "CUET (University)", href: "/courses/cuet" },
    { label: "SAT & Study Abroad", href: "/courses/sat" },
];

const phases = [
    {
        id: "phase-01",
        number: "01",
        title: "Concept Building",
        heading: "Build a strong foundation.",
        description:
            "Understand core concepts, key principles and the reasoning behind them. Develop clarity and conceptual understanding before moving towards advanced learning.",
        icon: BookOpen,
        points: [
            ["Core concept classes", "Clear and in-depth explanations"],
            ["Concept reinforcement", "Examples and guided practice"],
            ["Doubt resolution", "Support for better clarity"],
        ],
    },
    {
        id: "phase-02",
        number: "02",
        title: "Application & Practice",
        heading: "Apply what you learn.",
        description:
            "Strengthen understanding through practice, application-based questions and gradual progression in problem-solving difficulty.",
        icon: Layers3,
        points: [
            ["Guided practice", "Apply concepts to questions"],
            ["Problem solving", "Develop logical thinking"],
            ["Practice sessions", "Build confidence through repetition"],
        ],
    },
    {
        id: "phase-03",
        number: "03",
        title: "Advanced Learning",
        heading: "Move towards deeper understanding.",
        description:
            "Explore challenging concepts, strengthen analytical thinking and develop the ability to approach complex academic problems.",
        icon: Target,
        points: [
            ["Advanced concepts", "Explore deeper subject knowledge"],
            ["Analytical thinking", "Develop effective problem-solving"],
            ["Concept integration", "Connect different topics"],
        ],
    },
    {
        id: "phase-04",
        number: "04",
        title: "Revision & Assessment",
        heading: "Reinforce your preparation.",
        description:
            "Revisit important concepts, identify areas that need improvement and evaluate understanding through structured revision and assessment.",
        icon: ClipboardCheck,
        points: [
            ["Topic revision", "Revisit important concepts"],
            ["Progress assessment", "Evaluate subject understanding"],
            ["Improvement focus", "Identify learning gaps"],
        ],
    },
    {
        id: "phase-05",
        number: "05",
        title: "Performance Readiness",
        heading: "Prepare with confidence.",
        description:
            "Bring your learning together through focused practice, stronger exam awareness and a clear approach to academic goals.",
        icon: Trophy,
        points: [
            ["Focused preparation", "Strengthen exam readiness"],
            ["Time management", "Improve question-solving approach"],
            ["Confidence building", "Approach assessments with clarity"],
        ],
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: "easeOut" },
    },
};

export default function TeachingApproach() {
    const reducedMotion = useReducedMotion();

    const contentRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: contentRef,
        offset: ["start 35%", "end 65%"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 25,
        mass: 0.3,
    });

    const progressHeight = useTransform(
        smoothProgress,
        [0, 1],
        ["0%", "100%"]
    );

    return (
        <section id="teaching-top" className="bg-[#FAFAF8] py-24 lg:py-32">
            <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
                {/* Section heading */}
                <motion.div
                    initial={reducedMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                >
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-navy">
                            Our Teaching Approach
                        </span>
                        <span className="h-px w-16 bg-brand-navy/40" />
                    </div>

                    <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight text-brand-navy sm:text-5xl">
                        A structured{" "}
                        <span className="italic">learning experience.</span>
                    </h2>

                    <p className="mt-4 max-w-3xl text-base leading-7 text-brand-muted sm:text-lg">
                        A phase-wise academic approach designed to build concepts,
                        strengthen application and support exam preparation.
                    </p>
                </motion.div>

                {/* Programme navigation */}
                <div className="mt-9 flex flex-wrap items-center gap-3 border-b border-brand-navy/10 pb-7">
                    <span className="mr-2 text-sm font-medium text-brand-slate">
                        Explore by programme:
                    </span>

                    {programmes.map((programme) => (
                        <Link
                            key={programme.href}
                            href={programme.href}
                            className="rounded-full border border-brand-navy/20 px-5 py-2.5 text-sm font-medium text-brand-navy transition-all duration-300 hover:border-brand-navy hover:bg-brand-navy hover:text-white"
                        >
                            {programme.label}
                        </Link>
                    ))}
                </div>

                {/* Sticky timeline + scrolling content */}
                <div className="grid gap-10 pt-10 lg:grid-cols-[300px_1fr] lg:gap-12">
                    {/* Left sticky timeline */}
                    <aside className="h-fit lg:sticky lg:top-28">
                        <div className="relative flex gap-3 overflow-x-auto pb-3 lg:block lg:overflow-visible lg:pb-0">

                            {/* Background timeline */}
                            <div className="absolute bottom-8 left-[19px] top-8 hidden w-px bg-brand-navy/15 lg:block" />

                            {/* Animated progress line */}
                            <motion.div
                                style={{
                                    height: progressHeight,
                                }}
                                className="absolute left-[19px] top-8 hidden w-[2px] origin-top bg-brand-navy lg:block"
                            />

                            {phases.map((phase, index) => (
                                <a
                                    key={phase.id}
                                    href={`#${phase.id}`}
                                    className="group relative flex min-w-[190px] items-start gap-4 rounded-xl p-3 transition-all duration-300 hover:bg-[#EAF0FA] lg:min-w-0 lg:gap-5 lg:py-5"
                                >
                                    {/* Timeline node */}
                                    <div className="relative z-10 flex shrink-0 items-center justify-center">
                                        <span className="flex size-4 items-center justify-center rounded-full border-2 border-brand-navy/30 bg-[#FAFAF8] transition-colors duration-300 group-hover:border-brand-navy group-hover:bg-brand-navy">
                                            <span className="size-1.5 rounded-full bg-transparent group-hover:bg-white" />
                                        </span>
                                    </div>

                                    {/* Phase label */}
                                    <div>
                                        <p className="text-sm font-semibold text-brand-navy">
                                            Phase {phase.number}
                                        </p>

                                        <p className="mt-1 text-sm text-brand-slate">
                                            {phase.title}
                                        </p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </aside>

                    {/* Right scrolling process */}
                    <div
                        ref={contentRef}
                        className="min-w-0 space-y-12"
                    >
                        {phases.map((phase, index) => (
                            <motion.article
                                key={phase.id}
                                id={phase.id}
                                initial={reducedMotion ? false : "hidden"}
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.15 }}
                                variants={fadeUp}
                                className="scroll-mt-28 border-b border-brand-navy/15 pb-12 last:border-0"
                            >
                                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-navy">
                                    Phase {phase.number}
                                </span>

                                <h3 className="mt-3 font-heading text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                                    {phase.heading}
                                </h3>

                                <p className="mt-4 max-w-3xl text-base leading-7 text-brand-muted">
                                    {phase.description}
                                </p>

                                <div className="mt-7 grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
                                    {index === 0 && (
                                        <div className="relative min-h-62.5 overflow-hidden rounded-2xl bg-brand-ivory">
                                            <Image
                                                src="/images/student1.png"
                                                alt="Students learning together in a modern academic environment"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 55vw"
                                                className="object-cover"
                                            />
                                        </div>
                                    )}

                                    <div
                                        className={`rounded-2xl bg-[#EEF1F5] p-5 sm:p-7 ${index !== 0 ? "md:col-span-2" : ""
                                            }`}
                                    >
                                        {phase.points.map(([title, description], pointIndex) => {
                                            const Icon = phase.icon;

                                            return (
                                                <div
                                                    key={title}
                                                    className={`flex items-center gap-4 py-4 ${pointIndex !== 2
                                                        ? "border-b border-brand-navy/10"
                                                        : ""
                                                        }`}
                                                >
                                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-brand-navy">
                                                        <Icon size={21} strokeWidth={1.6} />
                                                    </div>

                                                    <div>
                                                        <h4 className="text-sm font-semibold text-brand-navy">
                                                            {title}
                                                        </h4>
                                                        <p className="mt-1 text-sm text-brand-muted">
                                                            {description}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
