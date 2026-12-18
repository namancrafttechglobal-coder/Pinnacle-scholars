"use client";

import { motion } from "framer-motion";
import {
    FlaskConical,
    Calculator,
    BookOpen,
    Globe2,
} from "lucide-react";
import { facultyCategories } from "@/data/faculty";

const categoryIcons = {
    science: FlaskConical,
    mathematics: Calculator,
    commerce: BookOpen,
    "study-abroad": Globe2,
};

export default function FacultyCategoryFilters({
    activeCategory,
    onCategoryChange,
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-9 flex flex-wrap items-center justify-center gap-3"
        >
            {facultyCategories.map((category) => {
                const Icon = categoryIcons[category.value];
                const isActive = activeCategory === category.value;

                return (
                    <button
                        key={category.value}
                        type="button"
                        onClick={() => onCategoryChange(category.value)}
                        aria-pressed={isActive}
                        className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                            isActive
                                ? "border-brand-navy bg-brand-navy text-white shadow-md"
                                : "border-[#8BAFD5] bg-white/70 text-brand-navy hover:border-brand-navy hover:bg-blue-50"
                        }`}
                    >
                        {Icon && <Icon size={19} strokeWidth={1.8} />}
                        {category.label}
                    </button>
                );
            })}
        </motion.div>
    );
}
