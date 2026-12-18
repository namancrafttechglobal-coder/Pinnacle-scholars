'use client'

import Link from "next/link";
import {
    ArrowRight,
    Phone,
    GraduationCap,
    Stethoscope,
    BookOpen,
    Plane,
} from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function CoursesPageHero() {

    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative isolate -mt-30 min-h-195 overflow-hidden bg-primary px-5 sm:px-8 lg:min-h-212.5 lg:px-12"
        >
            {/* Background Image */}
            <div className="absolute inset-0 -z-20">
                <Image
                    src="/images/courses-hero.png"
                    alt="Students studying together in a library"
                    fill
                    preload
                    sizes="100vw"
                    className="object-cover object-center"
                />
            </div>

            {/* Dark Navy Overlay */}
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#061F3D] via-[#08294B]/95 to-[#08294B]/20" />

            <div className="relative mx-auto flex min-h-195 max-w-[1600px] items-center py-24 lg:min-h-212.5">
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="max-w-3xl"
                >

                    <div className="flex items-center gap-5">
                        <span className="text-sm font-bold uppercase tracking-wider text-white">
                            Our Courses
                        </span>
                        <span className="h-px w-44 bg-linear-to-r from-white/80 to-transparent" />
                    </div>

                    <h1 className="mt-8 max-w-212.5 font-heading text-5xl font-bold leading-[1.08] text-white sm:text-6xl lg:text-[76px]">
                        Focused Programmes
                        <br />
                        for{" "}
                        <span className="italic text-[#8CCAFF]">
                            Your Academic
                        </span>
                        <br />
                        <span className="italic text-[#8CCAFF]">
                            Goals.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-170 text-base leading-8 text-white/90 sm:text-lg">
                        Expert-led courses designed for competitive examinations,
                        academic excellence and global study opportunities.
                    </p>


                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                            href="#all-programmes"
                            className="group inline-flex items-center gap-4 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#08294B] transition-all duration-300 hover:bg-[#DCEEFF]"
                        >
                            Explore All Courses
                            <ArrowRight
                                size={20}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 rounded-full border-2 border-white/90 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#08294B]"
                        >
                            <Phone size={20} />
                            Get in Touch
                        </Link>
                    </div>


                    <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 sm:gap-x-6">
                        {[
                            { icon: GraduationCap, title: "JEE", subtitle: "Preparation" },
                            { icon: Stethoscope, title: "NEET", subtitle: "Preparation" },
                            { icon: BookOpen, title: "CUET", subtitle: "Preparation" },
                            { icon: Plane, title: "Study", subtitle: "Abroad" },
                        ].map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div key={item.title} className="flex items-center gap-3">
                                    <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#174675]/90 text-white">
                                        <Icon size={34} strokeWidth={1.7} />
                                    </div>

                                    <div className="text-sm font-bold leading-6 text-white sm:text-base">
                                        <p>{item.title}</p>
                                        <p>{item.subtitle}</p>
                                    </div>

                                    {index !== 3 && (
                                        <div className="ml-auto hidden h-12 w-px bg-white/40 sm:block" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </motion.section >
    );
}
