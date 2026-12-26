"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    GraduationCap,
    Stethoscope,
    BookOpen,
    Plane,
    Lightbulb,
    ChartNoAxesColumnIncreasing,
    Trophy,
    Target,
    FileText,
    Globe2,
    Award,
} from "lucide-react";

import { courses } from "@/data/courses";

// Icon mapping: identifiers come from courses.js
const courseIcons = {
    graduation: GraduationCap,
    stethoscope: Stethoscope,
    book: BookOpen,
    plane: Plane,
    globe: Globe2,
    award: Award,
    lightbulb: Lightbulb,
    chart: ChartNoAxesColumnIncreasing,
    trophy: Trophy,
    target: Target,
    file: FileText,
};

export default function CourseGrid() {
    return (
        <section
            id="all-programmes"
            className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 lg:py-24"
        >
            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />

            <div className="relative mx-auto max-w-[1750px]">
                {/* Section Header */}
                <div className="mx-auto mb-12 max-w-5xl text-center">
                    <div className="mb-3 flex items-center justify-center gap-4">
                        <span className="h-px w-12 bg-primary" />

                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary-text sm:text-sm">
                            Our Programmes
                        </span>

                        <span className="h-px w-12 bg-primary" />
                    </div>

                    <h2 className="font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                        Courses Designed for{" "}
                        <span className="italic text-secondary-text">
                            Your Success
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base">
                        Comprehensive and result-oriented programmes for
                        competitive exams, higher education and global
                        opportunities.
                    </p>
                </div>

                {/* Course Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {courses.map((course) => {
                        const CourseIcon = courseIcons[course.cardIcon] || Award;

                        return (
                            <article
                                key={course.id}
                                className="group flex flex-col overflow-hidden rounded-[25px] border border-blue-100 bg-white-text shadow-[0_8px_25px_rgba(20,55,95,0.07)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_35px_rgba(20,55,95,0.13)]"
                            >
                                {/* Course Image */}
                                <div className="relative h-52.5 shrink-0 overflow-hidden bg-[#DCEBFA]">
                                    <Image
                                        src={course.image}
                                        alt={`${course.title} programme`}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                                        className="object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-linear-to-t from-[#08294B]/25 to-transparent" />

                                    <span className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-brand-navy shadow-sm backdrop-blur-sm">
                                        {course.category}
                                    </span>

                                    {/* Curved Image Corner */}
                                    <div className="absolute -bottom-1 -right-1 h-20 w-24 rounded-tl-[100%] border-l-[5px] border-t-[5px] border-[#DCEBFA] bg-[#F3F8FE]" />

                                    {/* Course Icon */}
                                    <div className="absolute bottom-0 left-6 z-10 flex size-19 items-center justify-center rounded-t-2xl bg-white text-brand-navy shadow-sm">
                                        <CourseIcon size={37} strokeWidth={1.7} />
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="flex flex-1 flex-col px-6 pb-6 pt-7">
                                    <h3 className="font-heading text-2xl font-bold leading-tight text-brand-navy">
                                        {course.title}
                                    </h3>

                                    <p className="mt-3 min-h-22.5 text-sm leading-[1.65] text-slate-700">
                                        {course.description}
                                    </p>

                                    {/* Course Features */}
                                    <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100">
                                        {course.cardFeatures.map((feature) => {
                                            const FeatureIcon =
                                                courseIcons[feature.icon] || Award;

                                            return (
                                                <div
                                                    key={feature.label}
                                                    className="flex flex-col items-center px-1.5 text-center"
                                                >
                                                    <FeatureIcon
                                                        size={26}
                                                        strokeWidth={1.7}
                                                        className="text-brand-navy"
                                                    />

                                                    <p className="mt-3 text-xs font-semibold leading-5 text-brand-navy">
                                                        {feature.label}
                                                        <br />
                                                        {feature.second}
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Course Button */}
                                    <Link
                                        href={course.href}
                                        className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-navy px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#245D89]"
                                    >
                                        View Course Details

                                        <ArrowRight
                                            size={19}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
