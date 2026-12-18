"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    UsersRound,
} from "lucide-react";
import {
    motion,
    useReducedMotion,
} from "framer-motion";

const features = [
    {
        title: "Strong",
        subtitle: "Fundamentals",
        icon: BookOpen,
    },
    {
        title: "Structured",
        subtitle: "Preparation",
        icon: GraduationCap,
    },
    {
        title: "Personalised",
        subtitle: "Guidance",
        icon: UsersRound,
    },
];

export default function AboutPreview() {
    const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
    const reducedMotion = useReducedMotion();

    const fadeUp = {
        hidden: { opacity: 0, y: reducedMotion ? 0 : 35 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: "easeOut" },
        },
    };

    const stagger = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: reducedMotion ? 0 : 0.15,
            },
        },
    };

    return (
        <section className="relative overflow-hidden bg-[#FAFAF8] py-24 lg:py-32">
            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-40 -top-40 h-125 w-125 rounded-full border border-brand-navy/6" />

            <div className="pointer-events-none absolute -bottom-64 -right-40 h-150 w-150 rounded-full border border-brand-navy/6" />

            <div className="relative mx-auto grid max-w-360 items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:px-12">

                {/* LEFT: Image composition */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="relative mx-auto w-full max-w-162.5"
                >
                    {/* Navy decorative shapes */}
                    <div className="absolute -top-5 left-[10%] h-12 w-[40%] skew-x-[-25deg] rounded-tl-3xl bg-brand-navy" />

                    <div className="absolute -bottom-5 right-[12%] h-12 w-[35%] skew-x-[-25deg] rounded-br-3xl bg-brand-navy" />

                    {/* Main image */}
                    <div className="relative z-10 aspect-[1.08/1] overflow-hidden rounded-[26px] bg-brand-ivory shadow-xl">
                        <Image
                            src="/images/about.png"
                            alt="Students collaborating in a modern learning environment"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-brand-navy/20 to-transparent" />
                    </div>

                    {/* Floating caption */}
                    <motion.div
                        initial={{ opacity: 0, x: reducedMotion ? 0 : -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.35 }}
                        className="absolute -bottom-3 left-0 z-20 max-w-72.5 rounded-2xl bg-white p-6 shadow-xl sm:-left-4 sm:bottom-4 sm:p-7"
                    >
                        <p className="font-heading text-lg font-semibold italic leading-snug text-brand-navy sm:text-xl">
                            A learning environment built for real progress.
                        </p>

                        <div className="mt-5 h-0.5 w-10 bg-brand-navy" />
                    </motion.div>
                </motion.div>

                {/* RIGHT: About content */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={stagger}
                    className="relative z-10"
                >
                    {/* Eyebrow */}
                    <motion.div
                        variants={fadeUp}
                        className="flex items-center gap-4"
                    >
                        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-navy sm:text-sm">
                            About the Institute
                        </span>

                        <span className="h-px w-16 bg-brand-navy/40" />
                    </motion.div>

                    {/* Heading */}
                    <motion.h2
                        variants={fadeUp}
                        className="mt-7 font-heading text-4xl font-semibold leading-[1.12] tracking-tight text-[#171717] sm:text-5xl lg:text-[3.7rem]"
                    >
                        Introduction to
                        <span className="mt-1 block italic text-brand-navy">
                            {siteName}.
                        </span>
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        variants={fadeUp}
                        className="mt-7 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg"
                    >
                        {siteName} is an educational institute focused on competitive
                        examination preparation and global education guidance. We bring
                        together structured academic preparation, focused learning,
                        and a student-first approach to support learners in pursuing
                        their educational goals.
                    </motion.p>

                    {/* Feature highlights */}
                    <motion.div
                        variants={stagger}
                        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-3"
                    >
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <motion.div
                                    key={feature.title}
                                    variants={fadeUp}
                                    className={`flex items-center gap-3 ${index !== 2
                                        ? "sm:border-r sm:border-brand-navy/20 sm:pr-3"
                                        : ""
                                        }`}
                                >
                                    <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#E9EDF0] text-brand-navy">
                                        <Icon size={27} strokeWidth={1.6} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium leading-5 text-brand-navy">
                                            {feature.title}
                                        </p>

                                        <p className="text-sm leading-5 text-brand-navy">
                                            {feature.subtitle}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* CTA */}
                    <motion.div variants={fadeUp} className="mt-12">
                        <Link
                            href="/about"
                            className="group inline-flex h-14 items-center justify-center rounded-lg bg-brand-navy px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-slate"
                        >
                            Know More About Us

                            <ArrowRight className="ml-5 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
