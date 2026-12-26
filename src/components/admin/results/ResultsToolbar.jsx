
"use client";

import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function ResultsToolbar({
    search,
    setSearch,
    exam,
    setExam,
    results,
    filteredCount,
}) {
    const exams = [...new Set(results.map((result) => result.exam))];

    return (
        <div className="flex flex-col gap-4 border-b border-border p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
                <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search students or achievements..."
                    className="pl-9"
                />
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Filter size={15} />
                    <span>Filter by exam</span>
                </div>

                <select
                    value={exam}
                    onChange={(event) => setExam(event.target.value)}
                    className="h-10 min-w-0 flex-1 rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring sm:flex-none"
                >
                    <option value="all">All Exams</option>

                    {exams.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <span className="whitespace-nowrap text-xs text-muted-foreground">
                    {filteredCount} of {results.length} results
                </span>
            </div>
        </div>
    );
}
