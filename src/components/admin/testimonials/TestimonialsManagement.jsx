"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, MessageSquareQuote } from "lucide-react";
import { toast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import TestimonialsList from "./TestimonialsList";
import TestimonialFormDialog from "./TestimonialFormDialog";
import TestimonialDeleteDialog from "./TestimonialDeleteDialog";

export default function TestimonialsManagement() {
    const [items, setItems] = useState([]);
    const [selected, setSelected] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTestimonials() {
            try {
                const response = await fetch("/api/admin/testimonials", {
                    cache: "no-store",
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load testimonials.");
                }

                setItems(data.testimonials);
            } catch (error) {
                toast.error(error.message || "Unable to load testimonials.");
            } finally {
                setLoading(false);
            }
        }

        fetchTestimonials();
    }, []);

    async function handleSave(testimonial) {
        const isEditing = Boolean(testimonial.id);

        try {
            const response = await fetch(
                isEditing
                    ? `/api/admin/testimonials/${testimonial.id}`
                    : "/api/admin/testimonials",
                {
                    method: isEditing ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(testimonial),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to save testimonial.");
            }

            setItems((current) =>
                isEditing
                    ? current.map((item) =>
                        item.id === data.testimonial.id
                            ? data.testimonial
                            : item
                    )
                    : [data.testimonial, ...current]
            );

            return true;
        } catch (error) {
            toast.error(error.message || "Unable to save testimonial.");
            return false;
        }
    }

    async function handleDelete() {
        if (!selected?.id) return;

        try {
            const response = await fetch(
                `/api/admin/testimonials/${selected.id}`,
                { method: "DELETE" }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete testimonial.");
            }

            setItems((current) =>
                current.filter((item) => item.id !== selected.id)
            );

            toast.success("Testimonial deleted.");
            setDeleteOpen(false);
            setSelected(null);
        } catch (error) {
            toast.error(error.message || "Unable to delete testimonial.");
        }
    }

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-7">
            <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
            >
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary-text">
                        Administration / Testimonials
                    </p>

                    <h1 className="font-serif text-2xl font-semibold text-primary-text sm:text-3xl">
                        Student Testimonials
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Manage student experiences and feedback.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5">
                        <MessageSquareQuote size={17} />
                        <span className="text-sm font-medium">
                            {items.length} Testimonials
                        </span>
                    </div>

                    <Button
                        className="gap-2"
                        onClick={() => {
                            setSelected(null);
                            setFormOpen(true);
                        }}
                    >
                        <Plus size={17} />
                        Add Testimonial
                    </Button>
                </div>
            </motion.section>

            <section className="overflow-hidden rounded-xl border border-border bg-card">
                {loading ? (
                    <div className="flex min-h-48 items-center justify-center text-sm text-muted-foreground">
                        Loading testimonials...
                    </div>
                ) : (
                    <TestimonialsList
                        testimonials={items}
                        onEdit={(item) => {
                            setSelected(item);
                            setFormOpen(true);
                        }}
                        onDelete={(item) => {
                            setSelected(item);
                            setDeleteOpen(true);
                        }}
                    />
                )}

                <TestimonialFormDialog
                    open={formOpen}
                    onOpenChange={setFormOpen}
                    testimonial={selected}
                    onSave={handleSave}
                />

                <TestimonialDeleteDialog
                    open={deleteOpen}
                    onOpenChange={setDeleteOpen}
                    testimonial={selected}
                    onConfirm={handleDelete}
                />
            </section>
        </div>
    );
}