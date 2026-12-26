"use client";

import {
    BookOpen,
    GraduationCap,
    Atom,
    Stethoscope,
    Globe,
    Plane
} from "lucide-react";

const icons = [
    { name: "book-open", Icon: BookOpen },
    { name: "graduation-cap", Icon: GraduationCap },
    { name: "atom", Icon: Atom },
    { name: "stethoscope", Icon: Stethoscope },
    { name: "globe", Icon: Globe },
    { name: "plane", Icon: Plane },
];

export default function CourseCardIconField({ value, onChange }) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
                Card Icon
            </label>

            <div className="flex flex-wrap gap-2">
                {icons.map(({ name, Icon }) => {
                    const selected = value === name;

                    return (
                        <button
                            key={name}
                            type="button"
                            title={name}
                            onClick={() => onChange(name)}
                            className={`flex size-11 items-center justify-center rounded-lg border transition-colors ${selected
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                                }`}
                        >
                            <Icon size={19} strokeWidth={1.8} />
                        </button>
                    );
                })}
            </div>
        </div>
    );
}