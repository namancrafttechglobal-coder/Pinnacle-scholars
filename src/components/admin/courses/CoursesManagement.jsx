"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Plus } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import CourseToolbar from "./CourseToolbar";
import CourseList from "./CourseList";
import CourseFormDialog from "./CourseFormDialog";
import CourseDeleteDialog from "./CourseDeleteDialog";
import { courseCategories } from "@/data/courses";

export default function CoursesManagement() {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [courseToDelete, setCourseToDelete] = useState(null);

    async function fetchCourses() {
        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/admin/courses", {
                cache: "no-store",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to fetch courses.");
            }

            setItems(data.courses || []);
        } catch (error) {
            setError(error.message || "Unable to fetch courses.");

            toast.add({
                type: "error",
                description: error.message || "Unable to fetch courses.",
            });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCourses();
    }, []);

    const filteredCourses = useMemo(() => {
        const query = search.trim().toLowerCase();

        return items.filter((course) => {
            const matchesCategory =
                category === "all" || course.category === category;

            const matchesSearch = [
                course.title,
                course.category,
                course.description,
            ].some((value) => value?.toLowerCase().includes(query));

            return matchesCategory && matchesSearch;
        });
    }, [items, search, category]);

    function handleAddCourse() {
        setSelectedCourse(null);
        setDialogOpen(true);
    }

    function handleEditCourse(course) {
        setSelectedCourse(course);
        setDialogOpen(true);
    }

    async function handleSaveCourse(course) {
        try {
            const isEditing = Boolean(selectedCourse?.id);

            const response = await fetch(
                isEditing
                    ? `/api/admin/courses/${selectedCourse.id}`
                    : "/api/admin/courses",
                {
                    method: isEditing ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(course),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to save course.");
            }

            if (isEditing) {
                setItems((current) =>
                    current.map((item) =>
                        item.id === data.course.id ? data.course : item
                    )
                );
            } else {
                setItems((current) => [data.course, ...current]);
            }

            toast.add({
                type: "success",
                description: isEditing
                    ? "Course updated successfully."
                    : "Course added successfully.",
            });

            return true;
        } catch (error) {
            toast.add({
                type: "error",
                priority: "high",
                description: error.message || "Unable to save course.",
            });

            return false;
        }
    }

    function handleDeleteCourse(course) {
        setCourseToDelete(course);
        setDeleteOpen(true);
    }

    async function confirmDeleteCourse() {
        if (!courseToDelete?.id) return false;

        try {
            const response = await fetch(
                `/api/admin/courses/${courseToDelete.id}`,
                { method: "DELETE" }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete course.");
            }

            setItems((current) =>
                current.filter((item) => item.id !== courseToDelete.id)
            );

            setDeleteOpen(false);
            setCourseToDelete(null);

            toast.add({
                type: "success",
                description: "Course deleted successfully.",
            });

            return true;
        } catch (error) {
            toast.add({
                type: "error",
                priority: "high",
                description: error.message || "Unable to delete course.",
            });

            return false;
        }
    }

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-7">
            <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
            >
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary-text">
                        Administration / Courses
                    </p>

                    <h1 className="font-serif text-2xl font-semibold tracking-tight text-primary-text sm:text-3xl">
                        Course Management
                    </h1>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                        Manage courses, subjects, batches and academic information.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5">
                        <BookOpen size={17} className="text-secondary-text" />
                        <span className="text-sm font-medium text-primary-text">
                            {items.length} Courses
                        </span>
                    </div>

                    <Button
                        className="gap-2"
                        onClick={handleAddCourse}
                        disabled={loading}
                    >
                        <Plus size={17} />
                        Add Course
                    </Button>
                </div>
            </motion.section>

            <section className="overflow-hidden rounded-xl border border-border bg-card">
                <CourseToolbar
                    search={search}
                    setSearch={setSearch}
                    category={category}
                    setCategory={setCategory}
                    filteredCount={filteredCourses.length}
                    totalCount={items.length}
                    courses={items}
                    categories={courseCategories}
                />

                {loading ? (
                    <div className="px-4 py-16 text-center text-sm text-muted-foreground">
                        Loading courses...
                    </div>
                ) : error && items.length === 0 ? (
                    <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
                        <p className="text-sm text-destructive">{error}</p>
                        <Button variant="outline" onClick={fetchCourses}>
                            Try Again
                        </Button>
                    </div>
                ) : (
                    <CourseList
                        courses={filteredCourses}
                        onEdit={handleEditCourse}
                        onDelete={handleDeleteCourse}
                    />
                )}
            </section>

            <CourseFormDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                course={selectedCourse}
                onSave={handleSaveCourse}
                existingCourses={items}
            />

            <CourseDeleteDialog
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                course={courseToDelete}
                onConfirm={confirmDeleteCourse}
            />
        </div>
    );
}
