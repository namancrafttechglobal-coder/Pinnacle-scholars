import { NextResponse } from "next/server";

import { sql } from "@/lib/db";
import { requireAdminApi } from "@/lib/admin-api-auth";

export async function GET() {
    const authError = await requireAdminApi();
    if (authError) return authError;

    try {
        const courses = await sql`
            SELECT id, title, slug, category
            FROM courses
            ORDER BY title ASC
        `;

        return NextResponse.json(
            { courses },
            {
                headers: {
                    "Cache-Control": "no-store",
                },
            }
        );
    } catch (error) {
        console.error("Fetch testimonial courses error:", error);

        return NextResponse.json(
            { message: "Unable to fetch courses." },
            { status: 500 }
        );
    }
}