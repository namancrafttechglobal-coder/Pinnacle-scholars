
import Link from "next/link";
import {
    UserPlus,
    BookPlus,
    Award,
    MessageSquarePlus,
    ArrowRight,
} from "lucide-react";

const actions = [
    {
        label: "Add Faculty",
        description: "Manage faculty profiles",
        href: "/admin/faculty",
        icon: UserPlus,
    },
    {
        label: "Add Course",
        description: "Manage programmes",
        href: "/admin/courses",
        icon: BookPlus,
    },
    {
        label: "Add Result",
        description: "Publish achievements",
        href: "/admin/results",
        icon: Award,
    },
    {
        label: "Add Testimonial",
        description: "Manage student feedback",
        href: "/admin/testimonials",
        icon: MessageSquarePlus,
    },
];

export default function DashboardQuickActions() {
    return (
        <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-primary-text">
                    Quick Actions
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Quickly access your management sections.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                        <Link
                            key={action.label}
                            href={action.href}
                            className="group flex min-w-0 items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
                        >
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-secondary-text transition-colors group-hover:bg-card">
                                <Icon size={19} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-primary-text">
                                    {action.label}
                                </p>
                                <p className="mt-1 truncate text-xs text-muted-foreground">
                                    {action.description}
                                </p>
                            </div>

                            <ArrowRight
                                size={17}
                                className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
