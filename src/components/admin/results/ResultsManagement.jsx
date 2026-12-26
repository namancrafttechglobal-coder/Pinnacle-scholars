
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { studentResults } from "@/data/results";
import ResultsToolbar from "./ResultsToolbar";
import ResultsList from "./ResultsList";
import ResultFormDialog from "./ResultFormDialog";
import ResultDeleteDialog from "./ResultDeleteDialog";

export default function ResultsManagement() {
    const [items, setItems] = useState(studentResults);
    const [search, setSearch] = useState("");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedResult, setSelectedResult] = useState(null);
    const [exam, setExam] = useState("all");
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [resultToDelete, setResultToDelete] = useState(null);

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

    function handleSaveResult(result) {
        setItems((current) => {
            const exists = current.some((item) => item.id === result.id);

            return exists
                ? current.map((item) =>
                    item.id === result.id ? result : item
                )
                : [...current, result];
        });
    }

    function handleDeleteResult(result) {
        setResultToDelete(result);
        setDeleteOpen(true);
    }

    function confirmDeleteResult() {
        setItems((current) =>
            current.filter((item) => item.id !== resultToDelete?.id)
        );

        setDeleteOpen(false);
        setResultToDelete(null);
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

                    <Button className="gap-2" onClick={handleAddResult}>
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

                <ResultsList
                    results={filteredResults}
                    onEdit={handleEditResult}
                    onDelete={handleDeleteResult}
                />

                <ResultFormDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    result={selectedResult}
                    onSave={handleSaveResult}
                />

                <ResultDeleteDialog
                    open={deleteOpen}
                    onOpenChange={setDeleteOpen}
                    result={resultToDelete}
                    onConfirm={confirmDeleteResult}
                />
            </section>
        </div>
    );
}
