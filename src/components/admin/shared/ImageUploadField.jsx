
"use client";

import { useEffect, useState } from "react";
import { upload } from "@vercel/blob/client";
import { Image as ImageIcon, X } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Image from "next/image";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ImageUploadField({
    label = "Image",
    value = "",
    onChange,
    folder,
    uploadUrl,
    onUploadingChange,
}) {
    const [preview, setPreview] = useState(value);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        setPreview(value || "");
    }, [value]);

    async function handleUpload(event) {
        const file = event.target.files?.[0];
        if (!file) return;

        event.target.value = "";

        if (!ALLOWED_TYPES.includes(file.type)) {
            toast.add({
                type: "error",
                description: "Only JPG, PNG and WebP images are allowed.",
                priority: "high",
            });
            return;
        }

        if (file.size > MAX_SIZE) {
            toast.add({
                type: "error",
                description: "Image must be smaller than 5 MB.",
                priority: "high",
            });
            return;
        }

        setUploading(true);
        onUploadingChange?.(true);

        try {
            const blob = await upload(
                `${folder}/${file.name}`,
                file,
                {
                    access: "public",
                    handleUploadUrl: uploadUrl,
                }
            );

            setPreview(blob.url);
            onChange(blob.url);

            toast.add({
                type: "success",
                description: "Image uploaded successfully.",
            });
        } catch (error) {
            console.error("Image upload error:", error);

            toast.add({
                type: "error",
                description: error.message || "Image upload failed.",
            });
        } finally {
            setUploading(false);
            onUploadingChange?.(false);
        }
    }

    function removeImage() {
        setPreview("");
        onChange("");
    }

    return (
        <div className="space-y-2">
            <Label>{label}</Label>

            <div className="flex items-center gap-4">
                <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
                    {preview ? (
                        <Image
                            src={preview}
                            width={50}
                            height={50}
                            alt={`${label} preview`}
                            className="size-full object-cover"
                            loading="lazy"
                        />
                    ) : (
                        <ImageIcon
                            size={24}
                            className="text-muted-foreground"
                        />
                    )}
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                    <Input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleUpload}
                        disabled={uploading}
                    />

                    <p className="text-xs text-muted-foreground">
                        JPG, PNG or WebP. Maximum 5 MB.
                    </p>
                </div>
            </div>

            {uploading && (
                <p className="text-xs text-muted-foreground">
                    Uploading image...
                </p>
            )}

            {preview && (
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={removeImage}
                    disabled={uploading}
                >
                    <X size={14} />
                    Remove image
                </Button>
            )}
        </div>
    );
}
