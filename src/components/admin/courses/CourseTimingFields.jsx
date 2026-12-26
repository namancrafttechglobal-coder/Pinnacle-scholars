
"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CourseTimingFields({ form, updateField }) {
    const timings = form.timings || [];

    function updateBatch(index, field, value) {
        const updated = timings.map((item, i) =>
            i === index ? { ...item, [field]: value } : item
        );
        updateField("timings", updated);
    }

    function updateSlot(index, value) {
        const updated = timings.map((item, i) =>
            i === index
                ? {
                      ...item,
                      slots: value.split("\n").map((slot) => slot.trim()).filter(Boolean),
                  }
                : item
        );
        updateField("timings", updated);
    }

    function addBatch() {
        updateField("timings", [
            ...timings,
            { batch: "", slots: [] },
        ]);
    }

    function removeBatch(index) {
        updateField(
            "timings",
            timings.filter((_, i) => i !== index)
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h3 className="text-sm font-semibold text-foreground">
                        Batch Timings
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Manage batch names and their available time slots.
                    </p>
                </div>
                <Button type="button" size="sm" variant="outline" onClick={addBatch}>
                    <Plus size={15} className="mr-1" />
                    Add Batch
                </Button>
            </div>

            {timings.map((item, index) => (
                <div
                    key={index}
                    className="space-y-3 rounded-lg border border-border bg-background p-4"
                >
                    <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-secondary-text">
                            Batch {index + 1}
                        </span>
                        <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            aria-label="Remove batch"
                            onClick={() => removeBatch(index)}
                            className="size-8 text-destructive hover:text-destructive"
                        >
                            <Trash2 size={16} />
                        </Button>
                    </div>

                    <Input
                        value={item.batch}
                        placeholder="Batch name"
                        className="h-11 border-border bg-card"
                        onChange={(event) =>
                            updateBatch(index, "batch", event.target.value)
                        }
                    />

                    <textarea
                        value={(item.slots || []).join("\n")}
                        placeholder={"8 AM – 12 PM\n4 PM – 8 PM"}
                        rows={3}
                        className="w-full resize-y rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
                        onChange={(event) =>
                            updateSlot(index, event.target.value)
                        }
                    />
                    <p className="text-xs text-muted-foreground">
                        Enter one time slot per line.
                    </p>
                </div>
            ))}

            {!timings.length && (
                <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
                    No batch timings added yet.
                </p>
            )}
        </div>
    );
}
