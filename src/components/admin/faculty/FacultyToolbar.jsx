
"use client";

import { Search } from "lucide-react";
import { facultyCategories } from "@/data/faculty";

export default function FacultyToolbar({
    search,
    setSearch,
    activeCategory,
    setActiveCategory,
    filteredCount,
    totalCount,
}) {
    return (
        <div className="border-b border-border p-4 sm:p-5">
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-base font-semibold text-primary-text">
                            Faculty Directory
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Browse and manage faculty information.
                        </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                        Showing {filteredCount} of {totalCount}
                    </span>
                </div>

                <div className="relative w-full sm:max-w-sm">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by name, subject or qualification..."
                        className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
                    />
                </div>

                <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                    {facultyCategories.map((category) => {
                        const active = activeCategory === category.value;

                        return (
                            <button
                                key={category.value}
                                type="button"
                                onClick={() => setActiveCategory(category.value)}
                                aria-pressed={active}
                                className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                                    active
                                        ? "bg-primary text-primary-foreground"
                                        : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                                }`}
                            >
                                {category.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
