import {
    Users,
    BookOpen,
    Trophy,
    MessageSquareQuote,
    ArrowUpRight,
} from "lucide-react";

const stats = [
    {
        label: "Total Faculty",
        value: "--",
        description: "Faculty members",
        icon: Users,
    },
    {
        label: "Total Courses",
        value: "--",
        description: "Active programmes",
        icon: BookOpen,
    },
    {
        label: "Achievements",
        value: "--",
        description: "Published results",
        icon: Trophy,
    },
    {
        label: "Testimonials",
        value: "--",
        description: "Student experiences",
        icon: MessageSquareQuote,
    },
];

export default function DashboardStats() {
    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <article
                        key={stat.label}
                        className="group min-w-0 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-secondary-text">
                                <Icon size={21} />
                            </div>

                            <ArrowUpRight
                                size={18}
                                className="text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </div>

                        <div className="mt-5">
                            <p className="text-sm font-medium text-muted-foreground">
                                {stat.label}
                            </p>

                            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-primary-text">
                                {stat.value}
                            </h2>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {stat.description}
                            </p>
                        </div>
                    </article>
                );
            })}
        </section>
    );
}
