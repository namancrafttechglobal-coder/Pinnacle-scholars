"use client";

import { useState } from "react";
import { Menu, UserRound } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import AdminNavigation from "./AdminNavigation";

export default function AdminHeader() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card/95 px-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
                <Sheet open={open} onOpenChange={setOpen}>
                        <button
                            type="button"
                            className="rounded-lg p-2 text-foreground transition-colors hover:bg-muted md:hidden"
                            aria-label="Open navigation"
                        >
                            <Menu size={21} />
                        </button>

                    <SheetContent
                        side="left"
                        className="w-70 max-w-[85vw] gap-0 border-r border-border bg-card p-0"
                    >
                        <SheetHeader className="sr-only">
                            <SheetTitle>Admin Navigation</SheetTitle>
                        </SheetHeader>

                        <AdminNavigation onNavigate={() => setOpen(false)} />
                    </SheetContent>
                </Sheet>

                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-primary-text">
                        Administration
                    </p>
                    <p className="hidden text-xs text-muted-foreground sm:block">
                        Manage your institute
                    </p>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                <div className="flex items-center gap-2 pl-3 sm:pl-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-muted text-primary-text">
                        <UserRound size={19} />
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-medium text-primary-text">
                            Administrator
                        </p>
                        <p className="text-xs text-muted-foreground">Admin</p>
                    </div>
                </div>
            </div>
        </header>
    );
}
