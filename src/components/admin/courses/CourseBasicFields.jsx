
"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { courseCategories } from "@/data/courses";
import CourseCardIconField from "./CourseCardIconField";
import ImageUploadField from "@/components/admin/shared/ImageUploadField";

export default function CourseBasicFields({
    form,
    updateField,
    onUploadingChange,
}) {
    const inputClass =
        "h-11 rounded-lg border-border bg-background focus-visible:ring-primary";

    return (
        <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                    Course Title *
                </label>

                <Input
                    className={inputClass}
                    placeholder="Enter course title"
                    value={form.title}
                    onChange={(e) => updateField("title", e.target.value)}
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                    Category *
                </label>

                <Select
                    value={form.category}
                    onValueChange={(value) => updateField("category", value)}
                >
                    <SelectTrigger className={inputClass}>
                        <SelectValue
                            placeholder="Select course category"
                            className="w-full!"
                        />
                    </SelectTrigger>

                    <SelectContent className="w-full">
                        {courseCategories.map((category) => (
                            <SelectItem
                                key={category.id}
                                value={category.title}
                            >
                                {category.title}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <CourseCardIconField
                    value={form.cardIcon}
                    onChange={(value) => updateField("cardIcon", value)}
                />
            </div>

            <div className="sm:col-span-2">
                <ImageUploadField
                    label="Course Image"
                    value={form.image}
                    onChange={(value) => updateField("image", value)}
                    folder="courses"
                    uploadUrl="/api/admin/courses/upload"
                    onUploadingChange={onUploadingChange}
                />
            </div>

            <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-foreground">
                    Short Description *
                </label>

                <Textarea
                    className="min-h-20 rounded-lg border-border bg-background"
                    placeholder="Enter a short course description"
                    value={form.description}
                    onChange={(e) => updateField("description", e.target.value)}
                />
            </div>

            <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-foreground">
                    Course Overview
                </label>

                <Textarea
                    className="min-h-24 rounded-lg border-border bg-background"
                    placeholder="Enter the course overview"
                    value={form.overview}
                    onChange={(e) => updateField("overview", e.target.value)}
                />
            </div>
        </div>
    );
}
