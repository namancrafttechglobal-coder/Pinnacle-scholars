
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

    function handleSubmit(event) {
        event.preventDefault();

        if (
            !form.name.trim() ||
            !form.exam.trim() ||
            !form.achievement.trim() ||
            !form.image.trim()
        ) {
            setError("Please complete all required fields.");
            return;
        }

        onSave({
            ...form,
            id: result?.id || `result-${Date.now()}`,
        });

        onOpenChange(false);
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

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                            Student Image Path *
                        </label>
                        <Input
                            value={form.image}
                            onChange={(event) =>
                                updateField("image", event.target.value)
                            }
                            placeholder="/images/results/student-01.png"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-destructive">{error}</p>
                    )}

                    <DialogFooter className="gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit">
                            {result ? "Save Changes" : "Add Result"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
