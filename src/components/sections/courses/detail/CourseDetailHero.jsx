"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CourseDetailHero({ course }) {
    const shouldReduceMotion = useReducedMotion();

    const contentAnimation = {
        initial: shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.7, ease: "easeOut" },
    };

    return (
        <section className="relative isolate overflow-hidden bg-background">
            <div className="container relative mx-auto grid min-h-162.5 items-center gap-8 px-5 py-14 sm:px-8 lg:min-h-150 lg:grid-cols-[1.15fr_0.85fr] lg:gap-0 lg:py-16 xl:min-h-160">

                {/* Left Content */}
                <motion.div
                    {...contentAnimation}
                    className="relative z-10 max-w-3xl"
                >
                    {/* Breadcrumb */}
                    <Link
                        href="/courses"
                        className="mb-10 inline-flex items-center gap-3 text-base font-medium text-[#475569] transition-colors hover:text-brand-navy"
                    >
                        <ArrowLeft size={19} />
                        All Programmes
                    </Link>

                    {/* Category */}
                    <div className="mb-7">
                        <span className="inline-flex rounded-full bg-[#E0EAF5] px-5 py-2.5 text-sm font-semibold text-brand-navy">
                            {course.category}
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="font-heading text-4xl font-semibold leading-[1.12] tracking-tight text-brand-navy sm:text-5xl md:text-6xl xl:text-[76px]">
                        {course.title}
                    </h1>

                    {/* Description */}
                    <p className="mt-7 max-w-2xl text-base leading-8 text-[#526174] sm:text-lg">
                        {course.overview}
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <Button
                            asChild
                            className="h-14 rounded-full bg-brand-navy px-8 text-base font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1B3A61]"
                        >
                            <Link href="/contact" className="flex items-center">
                                Enquire Now
                                <ArrowRight className="ml-2 size-5" />
                            </Link>
                        </Button>

                        <Button
                            asChild
                            variant="outline"
                            className="h-14 rounded-full border border-brand-navy bg-transparent px-8 text-base font-semibold text-brand-navy transition-all hover:-translate-y-0.5 hover:bg-brand-navy hover:text-white"
                        >
                            <Link href="/contact" className="flex items-center">
                                <Phone className="mr-2 size-5" />
                                Contact Us
                            </Link>
                        </Button>
                    </div>
                </motion.div>

                {/* Right Visual */}
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, x: 35 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.9,
                        delay: 0.15,
                        ease: "easeOut",
                    }}
                    className="relative flex min-h-85 w-full items-center justify-center lg:min-h-130"
                >
                    <div
                        className="relative h-85 w-full overflow-hidden sm:h-105 lg:h-122.5"
                        style={{
                            clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0 100%)",
                        }}
                    >
                        <Image
                            src={course.image}
                            alt={`${course.title} course`}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-center"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
