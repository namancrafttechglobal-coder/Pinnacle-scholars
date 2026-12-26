
import { handleUpload } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-api-auth";

export async function POST(request) {
    const authResponse = await requireAdminApi();

    if (authResponse) {
        return authResponse;
    }

    const origin = request.headers.get("origin");
    const host = request.headers.get("host");

    if (!origin || !host) {
        return NextResponse.json(
            { message: "Invalid request origin." },
            { status: 403 }
        );
    }

    try {
        const originUrl = new URL(origin);

        if (originUrl.host !== host) {
            return NextResponse.json(
                { message: "Cross-origin requests are not allowed." },
                { status: 403 }
            );
        }

        const body = await request.json();

        const jsonResponse = await handleUpload({
            body,
            request,
            onBeforeGenerateToken: async (pathname) => {
                if (!pathname.startsWith("faculty/")) {
                    throw new Error("Invalid upload path.");
                }

                return {
                    allowedContentTypes: [
                        "image/jpeg",
                        "image/png",
                        "image/webp",
                    ],
                    maximumSizeInBytes: 5 * 1024 * 1024,
                    addRandomSuffix: true,
                };
            },
            onUploadCompleted: async () => { },
        });

        return NextResponse.json(jsonResponse);
    } catch (error) {
        console.error("Faculty image upload error:", error);

        return NextResponse.json(
            { message: error.message || "Image upload failed." },
            { status: 400 }
        );
    }
}
