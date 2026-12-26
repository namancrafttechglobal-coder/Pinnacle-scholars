
"use client";

import {
    GraduationCap,
    Stethoscope,
    BookOpen,
    Plane,
    Globe2,
    Award,
    Lightbulb,
    ChartNoAxesColumnIncreasing,
    Trophy,
    Target,
    FileText,
} from "lucide-react";

const courseIcons = [
    {
        id: "graduation",
        label: "Subject",
        second: "Mastery",
        Icon: GraduationCap,
    },
    {
        id: "stethoscope",
        label: "Medical",
        second: "Preparation",
        Icon: Stethoscope,
    },
    {
        id: "book",
        label: "Strong",
        second: "Concepts",
        Icon: BookOpen,
    },
    {
        id: "plane",
        label: "Study",
        second: "Abroad",
        Icon: Plane,
    },
    {
        id: "globe",
        label: "Visa &",
        second: "Guidance",
        Icon: Globe2,
    },
    {
        id: "award",
        label: "Speaking",
        second: "& Writing",
        Icon: Award,
    },
    {
        id: "lightbulb",
        label: "Concept",
        second: "Clarity",
        Icon: Lightbulb,
    },
    {
        id: "chart",
        label: "Practice",
        second: "& Analysis",
        Icon: ChartNoAxesColumnIncreasing,
    },
    {
        id: "trophy",
        label: "Performance",
        second: "Improvement",
        Icon: Trophy,
    },
    {
        id: "target",
        label: "Exam",
        second: "Strategy",
        Icon: Target,
    },
    {
        id: "file",
        label: "Application",
        second: "Support",
        Icon: FileText,
    },
];

export default function CourseCardFeatureFields({ form, updateField }) {
    const features = form.cardFeatures || [];

    function toggleIcon(option) {
        const exists = features.some(
            (feature) => feature.icon === option.id
        );

        if (exists) {
            updateField(
                "cardFeatures",
                features.filter((feature) => feature.icon !== option.id)
            );
            return;
        }

        if (features.length >= 3) return;

        updateField("cardFeatures", [
            ...features,
            {
                icon: option.id,
                label: option.label,
                second: option.second,
            },
        ]);
    }

    return (
        <section className="space-y-4">
            <div>
                <h3 className="text-sm font-semibold text-foreground">
                    Course Card Features
                </h3>
                <p className="text-xs text-muted-foreground">
                    Select exactly 3 features for your course card.
                </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {courseIcons.map(({ id, label, second, Icon }) => {
                    const selected = features.some(
                        (feature) => feature.icon === id
                    );

                    const disabled =
                        !selected && features.length >= 3;

                    return (
                        <button
                            key={id}
                            type="button"
                            disabled={disabled}
                            aria-pressed={selected}
                            onClick={() =>
                                toggleIcon({ id, label, second })
                            }
                            className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition-colors ${
                                selected
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-border bg-background text-muted-foreground hover:border-primary/50"
                            } ${
                                disabled
                                    ? "cursor-not-allowed opacity-40"
                                    : ""
                            }`}
                        >
                            <Icon size={21} />
                            <span className="text-xs font-medium leading-4">
                                {label}
                                <br />
                                {second}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                    {features.length} of 3 selected
                </span>

                {features.length !== 3 && (
                    <span className="font-medium text-destructive">
                        Select {3 - features.length} more
                    </span>
                )}
            </div>
        </section>
    );
}
