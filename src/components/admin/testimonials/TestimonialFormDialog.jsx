"use client";

import { useEffect, useState } from "react";
import { toast } from "@/components/ui/toast";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import ImageUploadField from "@/components/admin/shared/ImageUploadField";

const emptyForm = {
    name: "",
    course: "",
    category: "competitive",
    image: "",
    quote: "",
};

export default function TestimonialFormDialog({
    open,
    onOpenChange,
    testimonial,
    onSave,
}) {
    const [form, setForm] = useState(emptyForm);
    const [courses, setCourses] = useState([]);
    const [loadingCourses, setLoadingCourses] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!open) return;

        setForm(
            testimonial
                ? {
                    ...testimonial,
                    course: testimonial.course || "",
                }
                : { ...emptyForm }
        );
    }, [testimonial, open]);

    useEffect(() => {
        if (!open) return;

        let active = true;

        async function fetchCourses() {
            setLoadingCourses(true);

            try {
                const response = await fetch(
                    "/api/admin/testimonials/course-options",
                    { cache: "no-store" }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to load courses."
                    );
                }

                if (active) {
                    setCourses(data.courses || []);
                }
            } catch (error) {
                if (active) {
                    toast.add({
                        type: "error",
                        description:
                            error.message || "Unable to load courses.",
                    });
                }
            } finally {
                if (active) setLoadingCourses(false);
            }
        }

        fetchCourses();

        return () => {
            active = false;
        };
    }, [open]);

    function updateField(field, value) {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (uploading || saving) return;

        if (Object.values(form).some(
            (value) => !String(value).trim()
        )) {
            toast.add({
                type: "error",
                priority: "high",
                description: "Please fill in all fields.",
            });
            return;
        }

        setSaving(true);

        try {
            const saved = await onSave({
                ...form,
                id: testimonial?.id,
            });

            if (!saved) return;

            toast.add({
                type: "success",
                description: testimonial
                    ? "Testimonial updated."
                    : "Testimonial added.",
            });

            onOpenChange(false);
        } finally {
            setSaving(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle>
                        {testimonial ? "Edit Testimonial" : "Add Testimonial"}
                    </DialogTitle>

                    <DialogDescription>
                        Enter the student's approved testimonial details.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Field label="Student Name">
                        <Input
                            value={form.name}
                            onChange={(e) =>
                                updateField("name", e.target.value)
                            }
                            placeholder="Student name"
                            required
                        />
                    </Field>

                    <Field label="Course / Exam">
                        <Select
                            value={form.course}
                            onValueChange={(value) =>
                                updateField("course", value)
                            }
                            disabled={loadingCourses || courses.length === 0}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue
                                    placeholder={
                                        loadingCourses
                                            ? "Loading courses..."
                                            : "Select course or exam"
                                    }
                                />
                            </SelectTrigger>

                            <SelectContent>
                                {courses.map((course) => (
                                    <SelectItem
                                        key={course.id}
                                        value={course.title}
                                    >
                                        {course.title}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {!loadingCourses && courses.length === 0 && (
                            <p className="text-xs text-muted-foreground">
                                No courses available. Add courses first.
                            </p>
                        )}
                    </Field>

                    <Field label="Category">
                        <Select
                            value={form.category}
                            onValueChange={(value) =>
                                updateField("category", value)
                            }
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select category" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="competitive">
                                    Competitive
                                </SelectItem>
                                <SelectItem value="academic">
                                    Academic Programmes
                                </SelectItem>
                                <SelectItem value="study-abroad">
                                    Study Abroad
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </Field>

                    <ImageUploadField
                        label="Student Image"
                        value={form.image}
                        onChange={(value) =>
                            updateField("image", value)
                        }
                        folder="testimonials"
                        uploadUrl="/api/admin/testimonials/upload"
                        onUploadingChange={setUploading}
                    />

                    <Field label="Student Feedback">
                        <Textarea
                            value={form.quote}
                            onChange={(e) =>
                                updateField("quote", e.target.value)
                            }
                            placeholder="Enter approved student feedback..."
                            rows={5}
                            required
                        />
                    </Field>

                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={saving || uploading}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={
                                saving || uploading || loadingCourses
                            }
                        >
                            {uploading
                                ? "Uploading..."
                                : saving
                                    ? "Saving..."
                                    : testimonial
                                        ? "Save Changes"
                                        : "Add Testimonial"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}

function Field({ label, children }) {
    return (
        <div className="space-y-2">
            <Label>{label}</Label>
            {children}
        </div>
    );
}
