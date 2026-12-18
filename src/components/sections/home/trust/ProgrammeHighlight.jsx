'use client'

import {
    Atom,
    Microscope,
    GraduationCap,
    Globe2,
} from "lucide-react";

const highlights = [
    {
        icon: Atom,
        title: "Engineering",
        description: "JEE Main & Advanced",
    },
    {
        icon: Microscope,
        title: "Medical",
        description: "NEET UG Preparation",
    },
    {
        icon: GraduationCap,
        title: "University Entrance",
        description: "CUET UG & SAT",
    },
    {
        icon: Globe2,
        title: "Global Education",
        description: "IELTS & Study Abroad",
    },
];

export default function ProgrammeHighlight() {
    return (
        <section className="border-y border-brand-navy/10 bg-white">
            <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-5 py-10 sm:px-8 lg:grid-cols-4 lg:px-12 lg:py-12">
                {highlights.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="flex items-center gap-4"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10">
                                <Icon className="h-6 w-6 text-primary" />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-brand-navy sm:text-base">
                                    {item.title}
                                </h3>

                                <p className="mt-1 text-xs text-brand-muted sm:text-sm">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
