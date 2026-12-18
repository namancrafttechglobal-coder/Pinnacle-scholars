import { studyAbroadInfo } from "@/data/study-abroad";
import { CheckCircle2, Globe2, GraduationCap } from "lucide-react";

const sections = [
    {
        title: "Available Countries",
        items: studyAbroadInfo.countries,
        icon: Globe2,
    },
    {
        title: "Our Services",
        items: studyAbroadInfo.services,
        icon: GraduationCap,
    },
    {
        title: "Why Choose Us",
        items: studyAbroadInfo.benefits,
        icon: CheckCircle2,
    },
];

export default function StudyAbroadDetails() {
    const hasContent =
        studyAbroadInfo.introduction ||
        sections.some((section) => section.items.length) ||
        studyAbroadInfo.process.length;

    if (!hasContent) return null;

    return (
        <section className="bg-white py-20">
            <div className="container mx-auto px-4">
                {studyAbroadInfo.introduction && (
                    <p className="mx-auto mb-16 max-w-3xl text-center leading-8 text-muted-foreground">
                        {studyAbroadInfo.introduction}
                    </p>
                )}

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {sections.map((section) => {
                        if (!section.items.length) return null;

                        const Icon = section.icon;

                        return (
                            <article
                                key={section.title}
                                className="rounded-2xl border border-border p-7"
                            >
                                <Icon size={28} className="text-brand-gold" />

                                <h2 className="mt-5 font-heading text-xl font-semibold text-brand-navy">
                                    {section.title}
                                </h2>

                                <ul className="mt-5 space-y-4">
                                    {section.items.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3 text-sm leading-7 text-muted-foreground"
                                        >
                                            <CheckCircle2
                                                size={17}
                                                className="mt-1 shrink-0 text-brand-gold"
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        );
                    })}
                </div>

                {studyAbroadInfo.process.length > 0 && (
                    <div className="mt-16">
                        <h2 className="mb-8 text-center font-heading text-3xl font-semibold text-brand-navy">
                            Our Guidance Process
                        </h2>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {studyAbroadInfo.process.map((step, index) => (
                                <div
                                    key={`${index}-${step}`}
                                    className="rounded-xl bg-brand-ivory p-6"
                                >
                                    <span className="font-heading text-2xl font-semibold text-brand-gold">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <p className="mt-3 font-medium text-brand-navy">
                                        {step}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}