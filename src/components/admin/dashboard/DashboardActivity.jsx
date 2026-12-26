
import { Activity, ArrowRight } from "lucide-react";
import Link from "next/link";

const activities = [
    {
        title: "Faculty Management",
        description: "Manage your faculty profiles and information.",
        href: "/admin/faculty",
    },
    {
        title: "Course Management",
        description: "Manage courses and academic programmes.",
        href: "/admin/courses",
    },
    {
        title: "Results Management",
        description: "Manage student achievements and results.",
        href: "/admin/results",
    },
    {
        title: "Testimonials",
        description: "Manage student reviews and experiences.",
        href: "/admin/testimonials",
    },
];

export default function DashboardActivity() {
    return (
        <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted text-secondary-text">
                    <Activity size={20} />
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-primary-text">
                        Management Overview
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Your administrative workspace.
                    </p>
                </div>
            </div>

            <div className="divide-y divide-border">
                {activities.map((activity) => (
                    <Link
                        key={activity.title}
                        href={activity.href}
                        className="flex min-w-0 items-center justify-between gap-3 py-4 transition-colors hover:bg-muted/50"
                    >
                        <div className="min-w-0">
                            <p className="text-sm font-medium text-primary-text">
                                {activity.title}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                {activity.description}
                            </p>
                        </div>

                        <ArrowRight
                            size={18}
                            className="shrink-0 text-muted-foreground"
                        />
                    </Link>
                ))}
            </div>
        </section>
    );
}
