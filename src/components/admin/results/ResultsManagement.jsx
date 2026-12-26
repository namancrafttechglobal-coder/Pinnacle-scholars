
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import ResultsToolbar from "./ResultsToolbar";
import ResultsList from "./ResultsList";
import ResultFormDialog from "./ResultFormDialog";
import ResultDeleteDialog from "./ResultDeleteDialog";

export default function ResultsManagement() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedResult, setSelectedResult] = useState(null);
    const [exam, setExam] = useState("all");
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [resultToDelete, setResultToDelete] = useState(null);

    useEffect(() => {
        async function fetchResults() {
            try {
                const response = await fetch("/api/admin/results", {
                    cache: "no-store",
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to fetch results."
                    );
                }

                setItems(data.results || []);
            } catch (error) {
                console.error("Results fetch error:", error);

                toast.add({
                    type: "error",
                    description: error.message || "Failed to load results.",
                });
            } finally {
                setLoading(false);
            }
        }

        fetchResults();
    }, []);

    const filteredResults = items.filter((result) => {
        const query = search.trim().toLowerCase();

        const matchesSearch = [
            result.name,
            result.exam,
            result.achievement,
        ].some((value) => value?.toLowerCase().includes(query));

        const matchesExam = exam === "all" || result.exam === exam;

        return matchesSearch && matchesExam;
    });

    function handleAddResult() {
        setSelectedResult(null);
        setDialogOpen(true);
    }

    function handleEditResult(result) {
        setSelectedResult(result);
        setDialogOpen(true);
    }

    async function handleSaveResult(formData) {
        const isEditing = Boolean(selectedResult);

        const url = isEditing
            ? `/api/admin/results/${selectedResult.id}`
            : "/api/admin/results";

        try {
            const response = await fetch(url, {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to save student result."
                );
            }

            if (isEditing) {
                setItems((current) =>
                    current.map((item) =>
                        item.id === selectedResult.id ? data.result : item
                    )
                );

                toast.add({
                    type: "success",
                    description: "Result updated successfully.",
                });
            } else {
                setItems((current) => [data.result, ...current]);

                toast.add({
                    type: "success",
                    description: "Result added successfully.",
                });
            }

            return true;
        } catch (error) {
            console.error("Result save error:", error);

            toast.add({
                type: "error",
                description: error.message || "Unable to save result.",
            });

            throw error;
        }
    }

    function handleDeleteResult(result) {
        setResultToDelete(result);
        setDeleteOpen(true);
    }

    async function confirmDeleteResult() {
        if (!resultToDelete) return false;

        try {
            const response = await fetch(
                `/api/admin/results/${resultToDelete.id}`,
                { method: "DELETE" }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to delete student result."
                );
            }

            setItems((current) =>
                current.filter((item) => item.id !== resultToDelete.id)
            );

            setDeleteOpen(false);
            setResultToDelete(null);

            toast.add({
                type: "success",
                description: "Result deleted successfully.",
            });

            return true;
        } catch (error) {
            console.error("Result delete error:", error);

            toast.add({
                type: "error",
                description: error.message || "Unable to delete result.",
            });

            return false;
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
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary-text">
                        Administration / Results
                    </p>

                    <h1 className="font-serif text-2xl font-semibold tracking-tight text-primary-text sm:text-3xl">
                        Results Management
                    </h1>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                        Manage student achievements and academic success records.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5">
                        <Trophy size={17} className="text-secondary-text" />
                        <span className="text-sm font-medium text-primary-text">
                            {items.length} Results
                        </span>
                    </div>

                    <Button
                        className="gap-2"
                        onClick={handleAddResult}
                        disabled={loading}
                    >
                        <Plus size={17} />
                        Add Result
                    </Button>
                </div>
            </motion.section>

            <section className="overflow-hidden rounded-xl border border-border bg-card">
                <ResultsToolbar
                    search={search}
                    setSearch={setSearch}
                    exam={exam}
                    setExam={setExam}
                    results={items}
                    filteredCount={filteredResults.length}
                />

                {loading ? (
                    <div className="py-16 text-center text-sm text-muted-foreground">
                        Loading results...
                    </div>
                ) : (
                    <ResultsList
                        results={filteredResults}
                        onEdit={handleEditResult}
                        onDelete={handleDeleteResult}
                    />
                )}

                <ResultFormDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    result={selectedResult}
                    onSave={handleSaveResult}
                />

                <ResultDeleteDialog
                    open={deleteOpen}
                    onOpenChange={(open) => {
                        setDeleteOpen(open);

                        if (!open) {
                            setResultToDelete(null);
                        }
                    }}
                    result={resultToDelete}
                    onConfirm={confirmDeleteResult}
                />
            </section>
        </div>
    );
}
