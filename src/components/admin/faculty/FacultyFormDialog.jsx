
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { courseCategories } from "@/data/courses";
import ImageUploadField from "@/components/admin/shared/ImageUploadField";

const emptyForm = {
    name: "",
    qualification: "",
    subject: "",
    category: "",
    experience: "",
    description: "",
    image: "",
};

export default function FacultyFormDialog({
    open,
    onOpenChange,
    faculty,
    onSave,
}) {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");
    const [subjects, setSubjects] = useState([]);
    const [loadingSubjects, setLoadingSubjects] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (open) {
            setForm(faculty ? { ...faculty } : emptyForm);
            setError("");
        }
    }, [open, faculty]);

    useEffect(() => {
        if (!open) return;

        let active = true;

        async function fetchSubjects() {
            setLoadingSubjects(true);

            try {
                const response = await fetch("/api/admin/courses", {
                    cache: "no-store",
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load subjects.");
                }

                const uniqueSubjects = [
                    ...new Set(
                        (data.courses || [])
                            .flatMap((course) => course.subjects || [])
                            .filter(
                                (subject) =>
                                    typeof subject === "string" &&
                                    subject.trim()
                            )
                            .map((subject) => subject.trim())
                    ),
                ].sort((a, b) => a.localeCompare(b));

                if (active) setSubjects(uniqueSubjects);
            } catch (error) {
                if (active) {
                    setError(error.message || "Unable to load subjects.");
                }
            } finally {
                if (active) setLoadingSubjects(false);
            }
        }

        fetchSubjects();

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

        if (
            !form.name.trim() ||
            !form.subject ||
            !form.category ||
            !form.qualification.trim()
        ) {
            setError("Please complete all required fields.");
            return;
        }

        setSaving(true);
        setError("");

        try {
            const success = await onSave({
                ...form,
                name: form.name.trim(),
                subject: form.subject,
                qualification: form.qualification.trim(),
                experience: form.experience.trim(),
                description: form.description.trim(),
                image: form.image.trim(),
            });

            if (success) {
                onOpenChange(false);
            }
        } catch (error) {
            setError(error.message || "Unable to save faculty member.");
        } finally {
            setSaving(false);
        }
    }

    const fieldClass =
        "h-11 rounded-lg border-border bg-background focus-visible:ring-primary";

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl! overflow-y-auto rounded-xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold text-foreground">
                        {faculty ? "Edit Faculty Member" : "Add Faculty Member"}
                    </DialogTitle>

                    <DialogDescription>
                        Add accurate faculty information for the institute directory.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Full Name *
                            </label>
                            <Input
                                className={fieldClass}
                                placeholder="Enter faculty name"
                                value={form.name}
                                onChange={(event) =>
                                    updateField("name", event.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Subject *
                            </label>
                            <Select
                                value={form.subject}
                                onValueChange={(value) =>
                                    updateField("subject", value)
                                }
                            >
                                <SelectTrigger className={fieldClass}>
                                    <SelectValue
                                        placeholder={
                                            loadingSubjects
                                                ? "Loading subjects..."
                                                : "Select subject"
                                        }
                                    />
                                </SelectTrigger>

                                <SelectContent className='w-auto'>
                                    {subjects.map((subject) => (
                                        <SelectItem
                                            key={subject}
                                            value={subject}
                                        >
                                            {subject}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {!loadingSubjects && subjects.length === 0 && (
                                <p className="text-xs text-muted-foreground">
                                    No subjects found. Add subjects to your courses first.
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Category *
                            </label>
                            <Select
                                value={form.category}
                                onValueChange={(value) =>
                                    updateField("category", value)
                                }
                            >
                                <SelectTrigger className={fieldClass}>
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>

                                <SelectContent className='w-auto'>
                                    {courseCategories.map((item) => (
                                        <SelectItem
                                            key={item.id}
                                            value={item.title}
                                        >
                                            {item.title}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                                Qualification *
                            </label>
                            <Input
                                className={fieldClass}
                                placeholder="Enter qualification"
                                value={form.qualification}
                                onChange={(event) =>
                                    updateField("qualification", event.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                            <label className="text-sm font-medium text-foreground">
                                Teaching Experience
                            </label>
                            <Input
                                className={fieldClass}
                                placeholder="Enter verified experience"
                                value={form.experience}
                                onChange={(event) =>
                                    updateField("experience", event.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                            <label className="text-sm font-medium text-foreground">
                                Faculty Introduction
                            </label>
                            <Textarea
                                className="min-h-28 resize-y rounded-lg border-border bg-background focus-visible:ring-primary"
                                placeholder="Write a short faculty introduction..."
                                value={form.description}
                                onChange={(event) =>
                                    updateField("description", event.target.value)
                                }
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <ImageUploadField
                                label="Faculty Image"
                                value={form.image}
                                onChange={(value) => updateField("image", value)}
                                folder="faculty"
                                uploadUrl="/api/admin/faculty/upload"
                                onUploadingChange={setUploading}
                            />
                        </div>
                    </div>

                    {error && (
                        <p role="alert" className="text-sm text-destructive">
                            {error}
                        </p>
                    )}

                    <DialogFooter className="flex-col-reverse gap-2 sm:flex-row">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={uploading || saving}>
                            {uploading
                                ? "Uploading..."
                                : saving
                                    ? "Saving..."
                                    : faculty
                                        ? "Save Changes"
                                        : "Add Faculty"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
