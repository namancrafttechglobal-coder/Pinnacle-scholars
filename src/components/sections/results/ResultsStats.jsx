
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    UsersRound,
    Trophy,
    ChartNoAxesColumnIncreasing,
    GraduationCap,
} from "lucide-react";

const statistics = [
    {
        icon: UsersRound,
        value: "Add Count",
        label: "Students Guided",
    },
    {
        icon: Trophy,
        value: "Add Count",
        label: "Qualified in Major Exams",
    },
    {
        icon: ChartNoAxesColumnIncreasing,
        value: "Add Rate",
        label: "Student Satisfaction",
    },
    {
        icon: GraduationCap,
        value: "Add Count",
        label: "Examinations Covered",
    },
];

export default function ResultsStats() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 20,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative mt-12 overflow-hidden rounded-[24px] bg-[#082F5B] px-5 py-8 text-white shadow-lg sm:px-8 lg:mt-10 lg:px-12"
        >
            <div className="relative z-10 grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:gap-0">
                {statistics.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            className={`relative flex items-center justify-center gap-3 px-2 sm:gap-5 lg:px-5 ${
                                index < 2
                                    ? "border-r border-white/25 lg:border-r"
                                    : "lg:border-r lg:border-white/25"
                            } ${index === 1 ? "lg:border-r" : ""}`}
                        >
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-white sm:h-16 sm:w-16">
                                <Icon className="h-8 w-8" strokeWidth={1.7} />
                            </div>

                            <div>
                                <p className="text-lg font-bold sm:text-xl">
                                    {item.value}
                                </p>
                                <p className="mt-1 text-xs leading-5 text-blue-50 sm:text-sm">
                                    {item.label}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Decorative waves */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 opacity-70">
                <svg
                    viewBox="0 0 1440 100"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                    aria-hidden="true"
                >
                    <path
                        d="M0 35 C180 90 300 100 500 65 S850 85 1050 65 S1300 20 1440 40 V100 H0 Z"
                        fill="#2874B9"
                    />
                </svg>
            </div>
        </motion.div>
    );
}
