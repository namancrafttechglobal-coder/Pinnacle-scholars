"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
    Plus,
    Trash2,
    Layers,
    Target,
    ChartNoAxesColumnIncreasing,
    BookOpen,
    GraduationCap,
    Globe,
    Atom,
    Trophy,
    Stethoscope,
} from "lucide-react";

const highlightIcons = [
    { name: "layers", Icon: Layers },
    { name: "target", Icon: Target },
    { name: "chart", Icon: ChartNoAxesColumnIncreasing },
    { name: "book-open", Icon: BookOpen },
    { name: "graduation-cap", Icon: GraduationCap },
    { name: "globe", Icon: Globe },
    { name: "atom", Icon: Atom },
    { name: "trophy", Icon: Trophy },
    { name: "stethoscope", Icon: Stethoscope },
];

export default function CourseContentFields({ form, updateField }) {
    const subjects = form.subjects || [];
    const highlights = form.highlights || [];

    function updateSubject(index, value) {
        const updated = [...subjects];
        updated[index] = value;
        updateField("subjects", updated);
    }

    function addSubject() {
        updateField("subjects", [...subjects, ""]);
    }

    function removeSubject(index) {
        updateField(
            "subjects",
            subjects.filter((_, i) => i !== index)
        );
    }

    function addHighlight() {
        updateField("highlights", [
            ...highlights,
            { icon: "layers", title: "", description: "" },
        ]);
    }

    function updateHighlight(index, field, value) {
        const updated = highlights.map((item, i) =>
            i === index ? { ...item, [field]: value } : item
        );

        updateField("highlights", updated);
    }

    function removeHighlight(index) {
        updateField(
            "highlights",
            highlights.filter((_, i) => i !== index)
        );
    }

    return (
        <div className="space-y-6">
            {/* Course Subjects */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-foreground">
                        Course Subjects
                    </label>

                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={addSubject}
                    >
                        <Plus size={15} />
                        Add Subject
                    </Button>
                </div>

                {subjects.length === 0 && (
                    <p className="text-xs text-muted-foreground">
                        No subjects added yet.
                    </p>
                )}

                {subjects.map((subject, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <span className="w-7 shrink-0 text-sm text-muted-foreground">
                            {index + 1}.
                        </span>

                        <Input
                            value={subject}
                            onChange={(e) =>
                                updateSubject(index, e.target.value)
                            }
                            placeholder={`Enter subject ${index + 1}`}
                        />

                        <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            onClick={() => removeSubject(index)}
                            aria-label={`Remove subject ${index + 1}`}
                            className="text-destructive hover:text-destructive"
                        >
                            <Trash2 size={16} />
                        </Button>
                    </div>
                ))}
            </div>

            {/* Course Highlights */}
            <div className="space-y-4 border-t border-border pt-5">
                <div className="flex items-center justify-between">
                    <div>
                        <label className="text-sm font-medium text-foreground">
                            Course Highlights
                        </label>
                        <p className="text-xs text-muted-foreground">
                            Add an icon, title and description for each card.
                        </p>
                    </div>

                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={addHighlight}
                    >
                        <Plus size={15} />
                        Add Highlight
                    </Button>
                </div>

                {highlights.length === 0 && (
                    <p className="text-xs text-muted-foreground">
                        No highlights added yet.
                    </p>
                )}

                {highlights.map((highlight, index) => (
                    <div
                        key={index}
                        className="space-y-3 rounded-xl border border-border p-4"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">
                                Highlight {index + 1}
                            </span>

                            <Button
                                type="button"
                                size="icon"
                                variant="ghost"
                                onClick={() => removeHighlight(index)}
                                aria-label={`Remove highlight ${index + 1}`}
                                className="text-destructive hover:text-destructive"
                            >
                                <Trash2 size={16} />
                            </Button>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium">
                                Select Icon
                            </label>

                            <div className="flex flex-wrap gap-2">
                                {highlightIcons.map(({ name, Icon }) => (
                                    <button
                                        key={name}
                                        type="button"
                                        title={name}
                                        onClick={() =>
                                            updateHighlight(index, "icon", name)
                                        }
                                        className={`flex size-10 items-center justify-center rounded-lg border transition-colors ${
                                            highlight.icon === name
                                                ? "border-primary bg-primary/10 text-primary"
                                                : "border-border text-muted-foreground hover:border-primary/50"
                                        }`}
                                    >
                                        <Icon size={18} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium">
                                Highlight Title *
                            </label>

                            <Input
                                value={highlight.title}
                                onChange={(e) =>
                                    updateHighlight(
                                        index,
                                        "title",
                                        e.target.value
                                    )
                                }
                                placeholder="e.g. JEE Main preparation"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium">
                                Description *
                            </label>

                            <Textarea
                                value={highlight.description}
                                onChange={(e) =>
                                    updateHighlight(
                                        index,
                                        "description",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter highlight description..."
                                rows={3}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
