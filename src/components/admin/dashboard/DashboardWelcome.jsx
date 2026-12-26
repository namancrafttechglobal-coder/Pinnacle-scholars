import { CalendarDays, GraduationCap } from "lucide-react";

export default function DashboardWelcome() {
    return (
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-secondary-text">
                    <GraduationCap size={17} />
                    Institute Administration
                </div>

                <h1 className="font-serif text-2xl font-semibold tracking-tight text-primary-text sm:text-3xl">
                    Dashboard Overview
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                    Manage your institute's faculty, programmes, achievements and student experiences.
                </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-muted-foreground">
                <CalendarDays size={17} />
                <span>Dashboard Preview</span>
            </div>
        </section>
    );
}
