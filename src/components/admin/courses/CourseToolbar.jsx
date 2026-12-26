
"use client";

import { Search } from "lucide-react";

export default function CourseToolbar({
    search,
    setSearch,
    category,
    setCategory,
    filteredCount,
    totalCount,
    categories = [],
}) {
    return (
        <div className="border-b border-border p-4 sm:p-5">
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-base font-semibold text-primary-text">
                            Course Directory
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Browse and manage available programmes.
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
                        placeholder="Search courses..."
                        className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                    <button
                        type="button"
                        onClick={() => setCategory("all")}
                        className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium ${
                            category === "all"
                                ? "bg-primary text-primary-foreground"
                                : "border border-border text-muted-foreground hover:bg-muted"
                        }`}
                    >
                        All Courses
                    </button>

                    {categories.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setCategory(item.title)}
                            className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium ${
                                category === item.title
                                    ? "bg-primary text-primary-foreground"
                                    : "border border-border text-muted-foreground hover:bg-muted"
                            }`}
                        >
                            {item.title}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
