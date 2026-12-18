"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    Compass,
    Stethoscope,
    GraduationCap,
    Globe2,
    Plane,
    Sun,
    Moon,
    Layers3,
    Target,
    ChartNoAxesColumnIncreasing,
    UsersRound,
    CalendarDays,
} from "lucide-react";

import { courses } from "@/data/courses";

const programmes = [
    { id: "jee", label: "JEE", subtitle: "Engineering", icon: Compass, slugs: ["jee"] },
    { id: "neet", label: "NEET", subtitle: "Medical", icon: Stethoscope, slugs: ["neet"] },
    { id: "cuet", label: "CUET", subtitle: "University", icon: GraduationCap, slugs: ["cuet"] },
    { id: "sat-ielts", label: "SAT & IELTS", subtitle: "Global Exams", icon: Globe2, slugs: ["sat", "ielts"] },
    { id: "study-abroad", label: "Study Abroad", subtitle: "International Admissions", icon: Plane, slugs: ["study-abroad"] },
];

const featureIcons = [
    Layers3,
    Target,
    ChartNoAxesColumnIncreasing,
    UsersRound,
];

export default function CoursesSection() {
    const [activeTab, setActiveTab] = useState("jee");
    const reducedMotion = useReducedMotion();

    const activeProgramme = programmes.find((item) => item.id === activeTab);
    const selectedCourses = activeProgramme.slugs
        .map((slug) => courses.find((course) => course.slug === slug))
        .filter(Boolean);

    const primaryCourse = selectedCourses[0];
    const isGlobalExams = activeTab === "sat-ielts";

    const title = isGlobalExams
        ? "SAT & IELTS Preparation"
        : primaryCourse.title;

    const description = isGlobalExams
        ? selectedCourses.map((course) => course.description).join(" ")
        : primaryCourse.description;

    const highlights = selectedCourses
        .flatMap((course) => course.highlights || [])
        .slice(0, 4);

    const timings = primaryCourse.timings || [];

    return (
        <section className="bg-background py-18 lg:py-32">
            <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">

                {/* Section heading */}
                <div className="grid gap-7 lg:grid-cols-[1.1fr_0.8fr_auto] lg:items-end">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.23em] text-primary-text">
                            Our Programmes
                        </span>

                        <h2 className="mt-5 max-w-2xl font-heading text-4xl font-semibold leading-[1.1] text-primary-text sm:text-5xl lg:text-[3.7rem]">
                            Courses for every
                            <span className="block italic">academic ambition.</span>
                        </h2>
                    </div>

                    <p className="max-w-lg border-l border-border-dark/30 pl-6 text-base leading-7 text-muted-foreground">
                        Focused, structured programmes designed to support competitive
                        examination preparation and global academic pathways.
                    </p>

                    <Link
                        href="/courses"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-primary-text"
                    >
                        View All Programmes
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Programme tabs */}
                <div className="mt-8 sm:mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {programmes.map((programme) => {
                        const Icon = programme.icon;
                        const active = activeTab === programme.id;

                        return (
                            <button
                                key={programme.id}
                                onClick={() => setActiveTab(programme.id)}
                                aria-pressed={active}
                                className={`relative flex min-h-25 items-center gap-4 rounded-2xl border px-5 py-5 text-left transition-all duration-300 ${active
                                    ? "border-border-dark bg-primary text-white-text shadow-lg"
                                    : "border-border-dark/10 bg-white text-primary-text hover:border-border-dark/40"
                                    }`}
                            >
                                <Icon size={35} strokeWidth={1.5} />

                                <span>
                                    <span className="block font-semibold">{programme.label}</span>
                                    <span className={`mt-1 block text-sm ${active ? "text-white-text/70" : "text-muted-foreground"
                                        }`}>
                                        {programme.subtitle}
                                    </span>
                                </span>

                                {active && (
                                    <motion.span
                                        layoutId="programme-indicator"
                                        className="absolute -bottom-2 left-1/2 hidden size-4 -translate-x-1/2 rotate-45 bg-primary lg:block"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Featured programme */}
                <div className="mt-8 overflow-hidden rounded-[24px] border border-border-dark/10 bg-white p-4 sm:p-6 lg:p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reducedMotion ? {} : { opacity: 0, y: -12 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="grid gap-8 lg:grid-cols-[0.8fr_1.3fr_0.9fr] lg:items-center"
                        >
                            {/* Programme image */}
                            <div className="relative min-h-67.5 overflow-hidden rounded-2xl bg-muted lg:min-h-97.5">
                                <Image
                                    src="/images/courses.png"
                                    alt="Student focused on academic preparation"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 30vw"
                                    className="object-cover"
                                />
                            </div>

                            {/* Programme information */}
                            <div className="min-w-0">
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-text">
                                        {primaryCourse.category} Programme
                                    </span>
                                    <span className="h-px w-16 bg-primary/30" />
                                </div>

                                <h3 className="mt-5 font-heading text-3xl font-semibold leading-tight text-primary-text sm:text-4xl">
                                    {title}
                                </h3>

                                <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
                                    {description}
                                </p>

                                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                                    {highlights.map((highlight, index) => {
                                        const Icon = featureIcons[index % featureIcons.length];

                                        return (
                                            <div key={highlight} className="flex items-center gap-3">
                                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-primary-text">
                                                    <Icon size={21} strokeWidth={1.6} />
                                                </span>
                                                <span className="text-sm font-medium text-primary-text/80">
                                                    {highlight}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Batch information */}
                            <div className="rounded-2xl bg-muted p-5 sm:p-6">
                                <div className="flex items-center gap-3">
                                    <CalendarDays size={27} className="text-primary-text" />
                                    <h4 className="font-heading text-xl font-semibold text-primary-text">
                                        {timings.length ? "Batch Timings" : "Programme Details"}
                                    </h4>
                                </div>

                                {timings.length > 0 ? (
                                    <div className="mt-6 space-y-3">
                                        {timings.map((timing, index) => (
                                            <div
                                                key={timing.id ?? `${activeTab}-timing-${index}`}
                                                className="flex items-center gap-3 rounded-xl bg-white p-4"
                                            >
                                                {index === 0 ? (
                                                    <Sun size={21} className="shrink-0 text-primary-text" />
                                                ) : (
                                                    <Moon size={21} className="shrink-0 text-primary-text" />
                                                )}

                                                <div className="min-w-0">
                                                    <p className="text-sm font-semibold text-primary-text">
                                                        Batch {String(index + 1).padStart(2, "0")}
                                                    </p>

                                                    <p className="mt-1 text-sm text-muted-foreground">
                                                        {timing.time}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="mt-6 rounded-xl bg-white p-4 text-sm leading-6 text-muted-foreground">
                                        Programme schedules and guidance details are available
                                        upon enquiry.
                                    </p>
                                )}

                                <Link
                                    href={primaryCourse.href}
                                    className="mt-7 flex min-h-14 items-center justify-center gap-3 rounded-xl bg-primary px-5 text-center text-sm font-semibold text-white-text transition-colors hover:bg-primary/80"
                                >
                                    Explore Programme
                                    <ArrowUpRight size={19} />
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
