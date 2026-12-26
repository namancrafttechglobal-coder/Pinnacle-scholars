
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import FacultyFormDialog from "./FacultyFormDialog";
import FacultyToolbar from "./FacultyToolbar";
import FacultyList from "./FacultyList";
import FacultyDeleteDialog from "./FacultyDeleteDialog";

export default function FacultyManagement() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedFaculty, setSelectedFaculty] = useState(null);
    const [deleteFaculty, setDeleteFaculty] = useState(null);

    const filteredFaculty = useMemo(() => {
        const query = search.trim().toLowerCase();

        return members.filter((member) => {
            const matchesCategory =
                activeCategory === "all" ||
                member.category === activeCategory;

            const matchesSearch = [
                member.name,
                member.subject,
                member.qualification,
                member.category,
            ].some((value) => value?.toLowerCase().includes(query));

            return matchesCategory && matchesSearch;
        });
    }, [members, search, activeCategory]);

    useEffect(() => {
        async function fetchFaculty() {
            try {
                const response = await fetch("/api/admin/faculty");

                if (!response.ok) {
                    throw new Error("Unable to fetch faculty members.");
                }

                const data = await response.json();
                setMembers(data.faculty || []);
            } catch (error) {
                console.error("Faculty fetch error:", error);
                toast.add({
                    type: "error",
                    description: "Failed to load faculty members.",
                });
            } finally {
                setLoading(false);
            }
        }

        fetchFaculty();
    }, []);

    function handleDelete() {
        setMembers((current) =>
            current.filter((member) => member.id !== deleteFaculty.id)
        );
        setDeleteFaculty(null);
    }

    function handleAdd() {
        setSelectedFaculty(null);
        setDialogOpen(true);
    }

    function handleEdit(member) {
        setSelectedFaculty(member);
        setDialogOpen(true);
    }

    async function handleSave(formData) {
        const isEditing = Boolean(selectedFaculty);

        const url = isEditing
            ? `/api/admin/faculty/${selectedFaculty.id}`
            : "/api/admin/faculty";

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
                throw new Error(data.message || "Unable to save faculty member.");
            }

            if (isEditing) {
                setMembers((current) =>
                    current.map((member) =>
                        member.id === selectedFaculty.id
                            ? data.faculty
                            : member
                    )
                );

                toast.add({
                    type: "success",
                    description: "Faculty member updated successfully.",
                });
            } else {
                setMembers((current) => [data.faculty, ...current]);

                toast.add({
                    type: "success",
                    description: "Faculty member added successfully.",
                });
            }

            return true;
        } catch (error) {
            console.error("Faculty save error:", error);

            toast.add({
                type: "error",
                description: error.message || "Unable to save faculty member.",
            });

            throw error;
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
                        Administration / Faculty
                    </p>
                    <h1 className="font-serif text-2xl font-semibold tracking-tight text-primary-text sm:text-3xl">
                        Faculty Management
                    </h1>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                        Manage faculty profiles, qualifications and academic departments.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5">
                        <Users size={17} className="text-secondary-text" />
                        <span className="text-sm font-medium text-primary-text">
                            {members.length} Profiles
                        </span>
                    </div>
                    <Button onClick={handleAdd} className="gap-2">
                        <Plus size={17} />
                        Add Faculty
                    </Button>
                </div>
            </motion.section>

            <section className="overflow-hidden rounded-xl border border-border bg-card">
                <FacultyToolbar
                    search={search}
                    setSearch={setSearch}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    filteredCount={filteredFaculty.length}
                    totalCount={members.length}
                />
                <FacultyList members={filteredFaculty} onEdit={handleEdit} onDelete={setDeleteFaculty} />
            </section>

            <FacultyFormDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                faculty={selectedFaculty}
                onSave={handleSave}
            />

            <FacultyDeleteDialog
                faculty={deleteFaculty}
                onOpenChange={(open) => {
                    if (!open) setDeleteFaculty(null);
                }}
                onConfirm={handleDelete}
            />
        </div>
    );
}
