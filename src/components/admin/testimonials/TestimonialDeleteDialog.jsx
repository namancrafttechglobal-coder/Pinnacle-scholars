"use client";

import { toast } from "@/components/ui/toast"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function TestimonialDeleteDialog({
    open,
    onOpenChange,
    testimonial,
    onConfirm,
}) {
    function handleDelete() {
        onConfirm();
        toast.success("Testimonial deleted.");
    }

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="max-w-[calc(100%-2rem)] sm:max-w-md">
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Delete testimonial?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        Are you sure you want to delete the testimonial from{" "}
                        <span className="font-semibold text-foreground">
                            {testimonial?.name || "this student"}
                        </span>
                        ? This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>

                    <AlertDialogAction
                        onClick={handleDelete}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}