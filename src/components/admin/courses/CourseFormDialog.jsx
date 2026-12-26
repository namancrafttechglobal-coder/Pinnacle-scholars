"use client";

import { useEffect, useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import CourseBasicFields from "./CourseBasicFields";
import CourseContentFields from "./CourseContentFields";
import CourseTimingFields from "./CourseTimingFields";
import CourseCardFeatureFields from "./CourseCardFeatureFields";

const emptyCourse = {
    id: "",
    slug: "",
    title: "",
    category: "",
    image: "",
    cardIcon: "book",
    cardFeatures: [],
    description: "",
    overview: "",
    subjects: [],
    timings: [],
    highlights: [],
    href: "",
};

function generateSlug(title) {
    return title
        .trim()
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export default function CourseFormDialog({
    open,
    onOpenChange,
    course,
    onSave,
    existingCourses = [],
}) {
    const [form, setForm] = useState(emptyCourse);
    const [error, setError] = useState("");
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (open) {
            setForm(course ? { ...course } : emptyCourse);
            setError("");
        }
    }, [open, course]);

    function updateField(field, value) {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (uploading) return;

        if (
            !form.title.trim() ||
            !form.category.trim() ||
            !form.description.trim()
        ) {
            setError("Please complete all required fields.");
            return;
        }

        const slug = generateSlug(form.title);

        if (!slug) {
            setError("Please enter a valid course title.");
            return;
        }

        const slugExists = existingCourses.some(
            (item) =>
                item.slug?.toLowerCase() === slug &&
                item.id !== course?.id
        );

        if (slugExists) {
            setError("A course with this title already exists.");
            return;
        }

        setSaving(true)

        try {
            const saved = await onSave({
                ...form,
                id: course?.id || slug,
                slug,
                href: `/courses/${slug}`,
                subjects: form.subjects.filter((item) => item.trim()),
            });


            if (saved) {
                onOpenChange(false);
            }
        } finally {
            setSaving(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl! overflow-y-auto rounded-xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold text-primary-text">
                        {course ? "Edit Course" : "Add Course"}
                    </DialogTitle>

                    <DialogDescription>
                        Manage the basic information for this course.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <CourseBasicFields
                        form={form}
                        updateField={updateField}
                        onUploadingChange={setUploading}
                    />

                    <CourseContentFields
                        form={form}
                        updateField={updateField}
                    />

                    <CourseTimingFields
                        form={form}
                        updateField={updateField}
                    />

                    <CourseCardFeatureFields
                        form={form}
                        updateField={updateField}
                    />

                    {error && (
                        <p role="alert" className="text-sm text-destructive">
                            {error}
                        </p>
                    )}

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={saving || uploading}>
                            {uploading
                                ? "Uploading..."
                                : saving
                                    ? "Saving..."
                                    : course
                                        ? "Save Changes"
                                        : "Add Course"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
