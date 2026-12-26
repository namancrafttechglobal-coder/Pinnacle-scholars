"use client";

import { Pencil, Trash2, MessageSquareQuote, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TestimonialsList({
    testimonials,
    onEdit,
    onDelete,
}) {
    if (!testimonials.length) {
        return (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                <MessageSquareQuote size={30} className="mb-3 text-muted-foreground" />
                <h3 className="font-semibold text-primary-text">
                    No testimonials found
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    Add a student testimonial to get started.
                </p>
            </div>
        );
    }

    return (
        <div className="divide-y divide-border">
            {testimonials.map((item) => (
                <article
                    key={item.id}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5"
                >
                    <div className="flex min-w-0 flex-1 gap-4">
                        <div className="size-16 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="size-full object-cover"
                                />
                            ) : (
                                <div className="flex size-full items-center justify-center">
                                    <UserRound className="text-muted-foreground" />
                                </div>
                            )}
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-primary-text">
                                {item.name}
                            </h3>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {item.qualification} · {item.course}
                            </p>

                            <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                                “{item.quote}”
                            </p>

                            <span className="mt-3 inline-flex rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-secondary-text">
                                {item.category}
                            </span>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="gap-2"
                            onClick={() => onEdit(item)}
                        >
                            <Pencil size={14} />
                            Edit
                        </Button>

                        <Button
                            variant="outline"
                            size="sm"
                            className="gap-2 text-destructive hover:text-destructive"
                            onClick={() => onDelete(item)}
                        >
                            <Trash2 size={14} />
                            Delete
                        </Button>
                    </div>
                </article>
            ))}
        </div>
    );
}