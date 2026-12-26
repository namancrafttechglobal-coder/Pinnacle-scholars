
import { Suspense } from "react";
import { connection } from "next/server";
import {
    Users,
    BookOpen,
    Trophy,
    MessageSquareQuote,
    ArrowUpRight,
} from "lucide-react";
import { sql } from "@/lib/db";

async function DashboardStatsContent() {
    await connection();

    let counts = {
        faculty: "—",
        courses: "—",
        results: "—",
        testimonials: "—",
    };

    try {
        const [data] = await sql`
            SELECT
                (SELECT COUNT(*) FROM faculty) AS faculty,
                (SELECT COUNT(*) FROM courses) AS courses,
                (SELECT COUNT(*) FROM student_results) AS results,
                (SELECT COUNT(*) FROM student_testimonials) AS testimonials
        `;

        counts = {
            faculty: Number(data.faculty).toLocaleString("en-IN"),
            courses: Number(data.courses).toLocaleString("en-IN"),
            results: Number(data.results).toLocaleString("en-IN"),
            testimonials: Number(data.testimonials).toLocaleString("en-IN"),
        };
    } catch (error) {
        console.error("Dashboard stats error:", error);
    }

    const stats = [
        {
            label: "Total Faculty",
            value: counts.faculty,
            description: "Faculty members",
            icon: Users,
        },
        {
            label: "Total Courses",
            value: counts.courses,
            description: "Active programmes",
            icon: BookOpen,
        },
        {
            label: "Achievements",
            value: counts.results,
            description: "Published results",
            icon: Trophy,
        },
        {
            label: "Testimonials",
            value: counts.testimonials,
            description: "Student experiences",
            icon: MessageSquareQuote,
        },
    ];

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

function StatsFallback() {
    const items = [
        "Total Faculty",
        "Total Courses",
        "Achievements",
        "Testimonials",
    ];

    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {items.map((label) => (
                <article
                    key={label}
                    className="min-w-0 animate-pulse rounded-xl border border-border bg-card p-5"
                >
                    <div className="size-11 rounded-xl bg-muted" />
                    <div className="mt-5 h-4 w-28 rounded bg-muted" />
                    <div className="mt-3 h-8 w-16 rounded bg-muted" />
                    <div className="mt-2 h-3 w-24 rounded bg-muted" />
                </article>
            ))}
        </section>
    );
}

export default function DashboardStats() {
    return (
        <Suspense fallback={<StatsFallback />}>
            <DashboardStatsContent />
        </Suspense>
    );
}
