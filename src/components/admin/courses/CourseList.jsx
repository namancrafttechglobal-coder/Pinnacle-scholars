
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, ArrowUpRight, Pencil, Trash2 } from "lucide-react";

export default function CourseList({ courses, onEdit, onDelete }) {
    if (!courses.length) {
        return (
            <div className="px-5 py-16 text-center">
                <BookOpen className="mx-auto mb-3 text-muted-foreground" size={24} />
                <h3 className="text-sm font-semibold text-primary-text">
                    No courses found
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                    Try another search term or category.
                </p>
            </div>
        );
    }

    return (
        <div className="divide-y divide-border">
            {courses.map((course, index) => (
                <motion.article
                    key={course.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                    className="flex flex-col gap-4 p-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:p-5"
                >
                    <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg border border-border bg-muted sm:w-36">
                        <Image
                            src={course.image}
                            alt={course.title}
                            fill
                            sizes="144px"
                            className="object-cover"
                        />
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold text-primary-text sm:text-base">
                                {course.title}
                            </h3>
                            <span className="rounded-md bg-muted px-2 py-1 text-[11px] font-medium text-secondary-text">
                                {course.category}
                            </span>
                        </div>

                        <p className="mt-2 text-xs leading-5 text-muted-foreground">
                            {course.description}
                        </p>

                        <p className="mt-2 text-xs text-secondary-text">
                            {course.subjects?.length || 0} Subjects
                            <span className="mx-2 text-silver">·</span>
                            {course.timings?.length || 0} Batch Types
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-end gap-2 sm:justify-center">
                        <button
                            type="button"
                            onClick={() => onEdit(course)}
                            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-primary-text transition-colors hover:bg-muted"
                        >
                            <Pencil size={14} />
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() => onDelete(course)}
                            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                        >
                            <Trash2 size={14} />
                            Delete
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                window.location.href = `/courses/${course.slug}`;
                            }}
                            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-primary-text transition-colors hover:bg-muted"
                        >
                            View Course
                            <ArrowUpRight size={15} />
                        </button>
                    </div>
                </motion.article>
            ))}
        </div>
    );
}
