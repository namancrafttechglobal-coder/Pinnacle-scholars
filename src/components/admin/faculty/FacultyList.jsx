"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    Search,
    GraduationCap,
    BriefcaseBusiness,
    Pencil,
    Trash2,
    Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { facultyCategories } from "@/data/faculty";

export default function FacultyList({ members, onEdit, onDelete }) {

    return (
        <div className="divide-y divide-border">
            {members.length > 0 ? (
                members.map((member, index) => {
                    const category = facultyCategories.find(
                        (item) => item.value === member.category
                    );

                    return (
                        <motion.article
                            key={member.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, delay: index * 0.04 }}
                            className="flex min-w-0 flex-col gap-4 p-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:p-5"
                        >
                            <div className="flex min-w-0 flex-1 items-start gap-4">
                                <div className="relative size-17 shrink-0 overflow-hidden rounded-lg border border-border bg-muted sm:size-20">
                                    <Image
                                        src={member.image || "/images/faculty/placeholder.png"}
                                        alt={member.name}
                                        fill
                                        sizes="80px"
                                        className="object-cover"
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-sm font-semibold text-primary-text sm:text-base">
                                            {member.name}
                                        </h3>
                                        <span className="rounded-md bg-muted px-2 py-1 text-[11px] font-medium text-secondary-text">
                                            {category?.label || member.category}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-sm text-secondary-text">
                                        {member.subject}
                                    </p>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <GraduationCap size={15} />
                                        <span>{member.qualification}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <BriefcaseBusiness size={15} />
                                        <span>{member.experience}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 sm:shrink-0 sm:items-start sm:justify-start sm:border-t-0 sm:pl-5 sm:pt-0">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => onEdit(member)}
                                    className="sm:py-4 bg-secondary border border-border-dark/15"
                                >
                                    <Eye size={14} />
                                    View
                                </Button>

                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => onEdit(member)}
                                    className="sm:py-4 bg-secondary border border-border-dark/15"
                                >
                                    <Pencil size={14} />
                                    Edit
                                </Button>

                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => onDelete(member)}
                                    className="bg-destructive/10 text-destructive hover:text-destructive sm:py-4 hover:bg-destructive/15 border border-destructive/20"
                                >
                                    <Trash2 size={14} />
                                    Delete
                                </Button>
                            </div>
                        </motion.article>
                    );
                })
            ) : (
                <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                    <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                        <Search size={21} />
                    </div>
                    <h3 className="text-sm font-semibold text-primary-text">
                        No faculty found
                    </h3>
                    <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">
                        Try another search term or select a different department.
                    </p>
                </div>
            )}
        </div>
    );
}
