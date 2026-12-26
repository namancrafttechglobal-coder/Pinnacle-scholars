import { NextResponse } from "next/server";
import { handleUpload } from "@vercel/blob/client";

import { requireAdminApi } from "@/lib/admin-api-auth";

export async function POST(request) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    const origin = request.headers.get("origin");

    if (!origin || origin !== new URL(request.url).origin) {
        return NextResponse.json(
            { message: "Invalid request origin." },
            { status: 403 }
        );
    }

    try {
        const body = await request.json();

        const jsonResponse = await handleUpload({
            body,
            request,

            onBeforeGenerateToken: async (pathname) => {
                if (!pathname.startsWith("testimonials/")) {
                    throw new Error("Invalid upload path.");
                }

                return {
                    access: "public",
                    addRandomSuffix: true,
                    allowedContentTypes: [
                        "image/jpeg",
                        "image/png",
                        "image/webp",
                    ],
                    maximumSizeInBytes: 5 * 1024 * 1024,
                };
            },
        });

        return NextResponse.json(jsonResponse);
    } catch (error) {
        console.error("Testimonial image upload error:", error);

        return NextResponse.json(
            { message: "Unable to authorize image upload." },
            { status: 400 }
        );
    }
}