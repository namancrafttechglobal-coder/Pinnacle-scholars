"use client";

import { useMemo, useState } from "react";
import {
    facultyMembers,
} from "@/data/faculty";
import FacultyCategoryFilters from "./FacultyCategoryFilters";
import FacultyCard from "./FacultyCard";

export default function FacultyMembersGrid() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredFaculty = useMemo(() => {
        if (activeCategory === "all") {
            return facultyMembers;
        }

        return facultyMembers.filter(
            (member) => member.category === activeCategory
        );
    }, [activeCategory]);

    return (
        <div>
            <FacultyCategoryFilters
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {filteredFaculty.map((member, index) => (
                    <FacultyCard
                        key={member.id}
                        member={member}
                        index={index}
                    />
                ))}
            </div>

            {filteredFaculty.length === 0 && (
                <p className="py-12 text-center text-slate-500">
                    No faculty members found in this category.
                </p>
            )}
        </div>
    );
}
