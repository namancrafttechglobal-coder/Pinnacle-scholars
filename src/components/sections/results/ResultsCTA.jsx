"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    GraduationCap,
    Layers3,
    Target,
    ArrowRight,
    Phone,
} from "lucide-react";

const features = [
    {
        icon: GraduationCap,
        title: "Experienced",
        subtitle: "Faculty",
    },
    {
        icon: Layers3,
        title: "Focused",
        subtitle: "Preparation",
    },
    {
        icon: Target,
        title: "Result",
        subtitle: "Oriented",
    },
];

export default function ResultsCTA() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#F5F8FD] px-5 py-14 sm:px-8 lg:px-12">
            <motion.div
                initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 25,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto max-w-[1700px] overflow-hidden rounded-[30px] bg-[#082B50] px-7 py-12 sm:px-12 lg:min-h-132.5 lg:px-16 lg:py-14"
            >

                {/* Right-side image */}
                <div className="absolute inset-y-0 right-0 hidden w-[55%] lg:block">
                    <Image
                        src="/images/vision-graduation.png"
                        alt="Graduation cap and books representing academic success"
                        fill
                        sizes="55vw"
                        className="object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-linear-to-r from-[#082B50] via-[#082B50]/20 to-transparent" />
                </div>

                {/* Left-side content */}
                <div className="relative z-10 max-w-3xl lg:w-[62%]">
                    <div className="flex items-center gap-4">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
                            Achieve Your Goals
                        </p>
                        <span className="h-px w-24 bg-linear-to-r from-white/80 to-transparent" />
                    </div>

                    <h2 className="mt-7 font-heading text-4xl font-semibold leading-[1.15] text-white sm:text-5xl xl:text-6xl">
                        Be the Next Success in{" "}
                        <span className="italic text-[#72B7F5]">
                            Our Results.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-2xl text-base leading-7 text-blue-50/90 sm:text-lg sm:leading-8">
                        Join a proven learning environment with expert guidance,
                        structured preparation and consistent support to achieve your goals.
                    </p>

                    {/* Feature highlights */}
                    <div className="mt-9 flex flex-wrap gap-6 sm:gap-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div key={feature.title} className="flex items-center gap-3">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                                        <Icon className="h-8 w-8" strokeWidth={1.7} />
                                    </div>

                                    <p className="text-sm font-semibold leading-5 text-white sm:text-base">
                                        {feature.title}
                                        <br />
                                        {feature.subtitle}
                                    </p>

                                    {index !== features.length - 1 && (
                                        <span className="ml-2 hidden h-12 w-px bg-white/30 sm:block" />
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* CTA buttons */}
                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="/courses"
                            className="group inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#082B50] transition hover:-translate-y-1 hover:bg-blue-50"
                        >
                            Explore Our Programmes
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 rounded-full border border-white/80 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#082B50]"
                        >
                            <Phone className="h-5 w-5" />
                            Get in Touch
                        </Link>
                    </div>
                </div>

            </motion.div>
        </section>
    );
}
