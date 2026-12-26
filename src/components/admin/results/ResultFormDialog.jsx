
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
import { Input } from "@/components/ui/input";
import ImageUploadField from "@/components/admin/shared/ImageUploadField";

const emptyResult = {
    name: "",
    exam: "",
    achievement: "",
    image: "",
};

export default function ResultFormDialog({
    open,
    onOpenChange,
    result,
    onSave,
}) {
    const [form, setForm] = useState(emptyResult);
    const [error, setError] = useState("");
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (open) {
            setForm(result ? { ...result } : { ...emptyResult });
            setError("");
        }
    }, [open, result]);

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
            !form.exam.trim() ||
            !form.achievement.trim() ||
            !form.image.trim()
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
                exam: form.exam.trim(),
                achievement: form.achievement.trim(),
                image: form.image.trim(),
            });

            if (success) {
                onOpenChange(false);
            }
        } catch (error) {
            setError(error.message || "Unable to save student result.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90dvh] max-w-[calc(100%-2rem)] overflow-y-auto rounded-xl sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="font-serif text-xl">
                        {result ? "Edit Student Result" : "Add Student Result"}
                    </DialogTitle>

                    <DialogDescription>
                        Enter verified student achievement information.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                            Student Name *
                        </label>

                        <Input
                            value={form.name}
                            onChange={(event) =>
                                updateField("name", event.target.value)
                            }
                            placeholder="Enter student name"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                            Exam *
                        </label>

                        <Input
                            value={form.exam}
                            onChange={(event) =>
                                updateField("exam", event.target.value)
                            }
                            placeholder="e.g. JEE Advanced"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                            Achievement *
                        </label>

                        <Input
                            value={form.achievement}
                            onChange={(event) =>
                                updateField("achievement", event.target.value)
                            }
                            placeholder="Enter verified achievement"
                        />
                    </div>

                    <ImageUploadField
                        label="Student Image"
                        value={form.image}
                        onChange={(value) => updateField("image", value)}
                        folder="results"
                        uploadUrl="/api/admin/results/upload"
                        onUploadingChange={setUploading}
                    />

                    {error && (
                        <p role="alert" className="text-sm text-destructive">
                            {error}
                        </p>
                    )}

                    <DialogFooter className="gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={saving}
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={uploading || saving}
                        >
                            {uploading
                                ? "Uploading..."
                                : saving
                                    ? "Saving..."
                                    : result
                                        ? "Save Changes"
                                        : "Add Result"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
