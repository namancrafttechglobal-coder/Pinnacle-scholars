"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    GraduationCap,
    Layers3,
    ChartNoAxesColumnIncreasing,
    ArrowRight,
    Phone,
} from "lucide-react";

const facultyBenefits = [
    {
        icon: GraduationCap,
        title: "Expert",
        subtitle: "Guidance",
    },
    {
        icon: Layers3,
        title: "Concept",
        subtitle: "Clarity",
    },
    {
        icon: ChartNoAxesColumnIncreasing,
        title: "Academic",
        subtitle: "Excellence",
    },
];

export default function FacultyCTA() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#F3F8FE] px-4 py-12 sm:px-6 lg:py-16">
            <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto min-h-162.5 max-w-[1600px] overflow-hidden rounded-[32px] bg-[#06264B] lg:min-h-150"
            >
                <div className="relative z-10 flex min-h-162.5 items-center px-7 py-14 sm:px-12 lg:min-h-150 lg:w-[58%] lg:px-16 xl:px-20">
                    <div className="max-w-170">
                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, x: -25 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="mb-6 flex items-center gap-5">
                                <span className="text-sm font-bold uppercase tracking-wider text-white">
                                    Learn From the Best
                                </span>
                                <span className="h-px w-40 bg-linear-to-r from-white/80 to-transparent" />
                            </div>

                            <h2 className="font-heading text-4xl font-bold leading-[1.12] text-white sm:text-5xl xl:text-[64px]">
                                Be Guided by
                                <br />
                                Experienced{" "}
                                <span className="italic text-[#70B6FF]">
                                    Faculty.
                                </span>
                            </h2>

                            <p className="mt-7 max-w-162.5 text-base leading-8 text-blue-50/90 sm:text-lg">
                                Join our programmes and learn from a team of dedicated
                                educators who focus on strong concepts, practical learning
                                and your overall academic growth.
                            </p>


                            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-5 sm:gap-x-7">
                                {facultyBenefits.map((benefit, index) => {
                                    const Icon = benefit.icon;

                                    return (
                                        <div
                                            key={benefit.title}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#174675] text-white">
                                                <Icon size={32} strokeWidth={1.8} />
                                            </div>

                                            <div className="text-base font-semibold leading-6 text-white">
                                                <p>{benefit.title}</p>
                                                <p>{benefit.subtitle}</p>
                                            </div>

                                            {index !== facultyBenefits.length - 1 && (
                                                <div className="ml-2 hidden h-12 w-px bg-white/40 sm:block" />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>


                            <div className="mt-10 flex flex-wrap items-center gap-4">
                                <Link
                                    href="/courses"
                                    className="group inline-flex items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-bold text-brand-navy transition-all duration-300 hover:bg-blue-50"
                                >
                                    Explore Our Programmes
                                    <ArrowRight
                                        size={21}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </Link>

                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-3 rounded-full border-2 border-white/90 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-brand-navy"
                                >
                                    <Phone size={20} />
                                    Get in Touch
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Blue curved accent behind image */}
                <div
                    className="absolute inset-y-0 right-0 hidden w-[56%] bg-[#3189E8] lg:block"
                    style={{
                        clipPath: "ellipse(90% 105% at 92% 50%)",
                    }}
                />

                {/* Right-side image */}
                <div
                    className="absolute inset-y-0 right-0 hidden w-[55%] overflow-hidden lg:block"
                    style={{
                        clipPath: "ellipse(90% 105% at 92% 50%)",
                    }}
                >
                    <Image
                        src="/images/faculty-cta.png"
                        alt="Educational books and study materials arranged on a desk"
                        fill
                        priority
                        sizes="55vw"
                        className="object-cover object-center"
                    />
                </div>


            </motion.div>
        </section>
    );
}
