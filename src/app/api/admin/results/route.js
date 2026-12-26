
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { requireAdminApi } from "@/lib/admin-api-auth";

function validateResult(data) {
    for (const field of ["name", "exam", "achievement", "image"]) {
        if (typeof data[field] !== "string" || !data[field].trim()) {
            return `${field} is required.`;
        }
    }

    return null;
}

function validateRequestOrigin(request) {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");

    if (!origin || !host) return false;

    try {
        return new URL(origin).host === host;
    } catch {
        return false;
    }
}

export async function GET() {
    try {
        const authResponse = await requireAdminApi();
        if (authResponse) return authResponse;

        const results = await sql`
            SELECT
                id,
                name,
                exam,
                achievement,
                image,
                created_at AS "createdAt",
                updated_at AS "updatedAt"
            FROM student_results
            ORDER BY created_at DESC
        `;

        return NextResponse.json({ results });
    } catch (error) {
        console.error("Results GET error:", error);

        return NextResponse.json(
            { message: "Unable to fetch student results." },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    try {
        const authResponse = await requireAdminApi();
        if (authResponse) return authResponse;

        if (!validateRequestOrigin(request)) {
            return NextResponse.json(
                { message: "Invalid request origin." },
                { status: 403 }
            );
        }

        const data = await request.json();
        const validationError = validateResult(data);

        if (validationError) {
            return NextResponse.json(
                { message: validationError },
                { status: 400 }
            );
        }

        const id = randomUUID();

        const [result] = await sql`
            INSERT INTO student_results (
                id,
                name,
                exam,
                achievement,
                image
            )
            VALUES (
                ${id},
                ${data.name.trim()},
                ${data.exam.trim()},
                ${data.achievement.trim()},
                ${data.image.trim()}
            )
            RETURNING
                id,
                name,
                exam,
                achievement,
                image,
                created_at AS "createdAt",
                updated_at AS "updatedAt"
        `;

        return NextResponse.json(
            {
                message: "Student result added successfully.",
                result,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Results POST error:", error);

        return NextResponse.json(
            { message: "Unable to add student result." },
            { status: 500 }
        );
    }
}
