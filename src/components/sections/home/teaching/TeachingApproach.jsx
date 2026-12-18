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
        <section
            id="teaching-top"
            className="bg-background py-15 sm:py-20 lg:py-32"
        >
            <div className="mx-auto max-w-360 px-4 sm:px-8 lg:px-12">
                {/* Section heading */}
                <motion.div
                    initial={reducedMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                >
                    <div className="flex items-center gap-3 sm:gap-4">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-text sm:text-xs sm:tracking-[0.24em]">
                            Our Teaching Approach
                        </span>

                        <span className="h-px w-10 bg-primary/40 sm:w-16" />
                    </div>

                    <h2 className="mt-5 max-w-3xl font-heading text-3xl font-semibold leading-tight text-primary-text sm:text-5xl">
                        A structured{" "}
                        <span className="italic">
                            learning experience.
                        </span>
                    </h2>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-lg">
                        A phase-wise academic approach designed to build concepts,
                        strengthen application and support exam preparation.
                    </p>
                </motion.div>

                {/* Programme navigation */}
                <div className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-border-dark/10 pb-6 sm:mt-9 sm:gap-3 sm:pb-7">

                    <span className="mr-1 w-full text-xs font-medium text-dark-text sm:mr-2 sm:w-auto sm:text-sm">
                        Explore by programme:
                    </span>

                    {programmes.map((programme) => (
                        <Link
                            key={programme.href}
                            href={programme.href}
                            className="inline-flex max-w-full whitespace-normal wrap-break-word rounded-full border border-border-dark/20 px-3 py-2 text-center text-xs font-medium leading-5 text-primary-text transition-all duration-300 hover:border-border-dark hover:bg-primary/10 hover:text-white-text sm:px-5 sm:py-2.5 sm:text-sm"
                        >
                            {programme.label}
                        </Link>
                    ))}
                </div>


                {/* Sticky timeline + scrolling content */}
                <div className="grid grid-cols-1 pt-8 sm:pt-10 lg:grid-cols-[300px_1fr] lg:gap-12">
                    {/* Left sticky timeline */}
                    <aside className="hidden h-fit lg:sticky lg:top-28 lg:block">
                        <div className="relative flex gap-2 overflow-x-auto pb-3 sm:gap-3 lg:block lg:overflow-visible lg:pb-0">

                            {/* Background timeline */}
                            <div className="absolute bottom-8 left-4.75 top-8 hidden w-px bg-primary/15 lg:block" />

                            {/* Animated progress line */}
                            <motion.div
                                style={{
                                    height: progressHeight,
                                }}
                                className="absolute left-4.75 top-8 hidden w-0.5 origin-top bg-primary lg:block"
                            />

                            {phases.map((phase) => (
                                <a
                                    key={phase.id}
                                    href={`#${phase.id}`}
                                    className="group relative flex min-w-38.75 items-start gap-3 rounded-xl p-2.5 transition-all duration-300 hover:bg-muted sm:min-w-47.5 sm:gap-4 sm:p-3 lg:min-w-0 lg:gap-5 lg:py-5"
                                >
                                    {/* Timeline node */}
                                    <div className="relative z-10 flex shrink-0 items-center justify-center pt-0.5">
                                        <span className="flex size-4 items-center justify-center rounded-full border-2 border-border-dark/30 bg-muted transition-colors duration-300 group-hover:border-border-dark group-hover:bg-primary">
                                            <span className="size-1.5 rounded-full bg-transparent group-hover:bg-background" />
                                        </span>
                                    </div>

                                    {/* Phase label */}
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold text-primary-text sm:text-sm">
                                            Phase {phase.number}
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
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
                        className="min-w-0 space-y-9 sm:space-y-12"
                    >
                        {phases.map((phase, index) => (
                            <motion.article
                                key={phase.id}
                                id={phase.id}
                                initial={reducedMotion ? false : "hidden"}
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.15 }}
                                variants={fadeUp}
                                className="scroll-mt-24 border-b border-border-dark/15 pb-9 last:border-0 sm:scroll-mt-28 sm:pb-12"
                            >
                                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-text sm:text-xs sm:tracking-[0.22em]">
                                    Phase {phase.number}
                                </span>

                                <h3 className="mt-3 max-w-3xl font-heading text-2xl font-semibold leading-tight text-primary-text sm:text-4xl">
                                    {phase.heading}
                                </h3>

                                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground sm:mt-4 sm:text-base">
                                    {phase.description}
                                </p>

                                {/* Phase content */}
                                <div className="mt-6 grid gap-4 md:grid-cols-[1.15fr_0.85fr] sm:mt-7 sm:gap-5">

                                    {/* Learning image */}
                                    {index === 0 && (
                                        <div className="relative min-h-50 overflow-hidden rounded-2xl bg-background sm:min-h-65">
                                            <Image
                                                src="/images/student1.png"
                                                alt="Students learning together in a modern academic environment"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 55vw"
                                                className="object-cover"
                                            />
                                        </div>
                                    )}

                                    {/* Points card */}
                                    <div
                                        className={`min-w-0 rounded-2xl bg-muted shadow-lg p-4 sm:p-7 ${index !== 0 ? "md:col-span-2" : ""
                                            }`}
                                    >
                                        {phase.points.map(
                                            ([title, description], pointIndex) => {
                                                const Icon = phase.icon;

                                                return (
                                                    <div
                                                        key={title}
                                                        className={`flex items-start gap-3 py-4 sm:gap-4 ${pointIndex !== 2
                                                            ? "border-b border-border-dark/10"
                                                            : ""
                                                            }`}
                                                    >
                                                        {/* Icon */}
                                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary-text sm:size-11">
                                                            <Icon
                                                                size={20}
                                                                strokeWidth={1.6}
                                                            />
                                                        </div>

                                                        {/* Point content */}
                                                        <div className="min-w-0 pt-0.5">
                                                            <h4 className="text-sm font-semibold leading-5 text-primary-text">
                                                                {title}
                                                            </h4>

                                                            <p className="mt-1 text-xs leading-6 text-muted-foreground sm:text-sm">
                                                                {description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            }
                                        )}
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
