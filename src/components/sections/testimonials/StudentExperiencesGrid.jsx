"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    studentExperiences,
} from "@/data/testimonials";
import StudentExperiencesHeader from "./StudentExperiencesHeader";
import StudentExperienceCard from "./StudentExperienceCard";

export default function StudentExperiencesGrid() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredStudents = useMemo(() => {
        if (activeCategory === "all") {
            return studentExperiences;
        }

        return studentExperiences.filter(
            (student) => student.category === activeCategory
        );
    }, [activeCategory]);

    return (
        <section id="student-experiences" className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
                <StudentExperiencesHeader
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                />

                <motion.div
                    layout
                    className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredStudents.map((student, index) => (
                            <motion.div
                                layout
                                key={student.id}
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.25 }}
                            >
                                <StudentExperienceCard
                                    student={student}
                                    index={index}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredStudents.length === 0 && (
                    <p className="py-12 text-center text-brand-slate">
                        No testimonials available in this category yet.
                    </p>
                )}

                <div className="mt-10 flex items-center justify-center gap-5">
                    <span className="hidden h-px w-20 bg-linear-to-r from-transparent to-brand-navy/70 sm:block lg:w-32" />

                    <Link
                        href="/contact"
                        className="group inline-flex items-center gap-3 rounded-full bg-brand-navy px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#174B78] hover:shadow-xl"
                    >
                        View More Testimonials
                        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>

                    <span className="hidden h-px w-20 bg-linear-to-l from-transparent to-brand-navy/70 sm:block lg:w-32" />
                </div>
            </div>
        </section>
    );
}
