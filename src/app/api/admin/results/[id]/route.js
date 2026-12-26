
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { requireAdminApi } from "@/lib/admin-api-auth";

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

function validateResult(data) {
    for (const field of ["name", "exam", "achievement", "image"]) {
        if (typeof data[field] !== "string" || !data[field].trim()) {
            return `${field} is required.`;
        }
    }

    return null;
}

export async function PUT(request, { params }) {
    try {
        const authResponse = await requireAdminApi();
        if (authResponse) return authResponse;

        if (!validateRequestOrigin(request)) {
            return NextResponse.json(
                { message: "Invalid request origin." },
                { status: 403 }
            );
        }

        const { id } = await params;
        const data = await request.json();
        const validationError = validateResult(data);

        if (validationError) {
            return NextResponse.json(
                { message: validationError },
                { status: 400 }
            );
        }

        const [result] = await sql`
            UPDATE student_results
            SET
                name = ${data.name.trim()},
                exam = ${data.exam.trim()},
                achievement = ${data.achievement.trim()},
                image = ${data.image.trim()},
                updated_at = NOW()
            WHERE id = ${id}
            RETURNING
                id,
                name,
                exam,
                achievement,
                image,
                created_at AS "createdAt",
                updated_at AS "updatedAt"
        `;

        if (!result) {
            return NextResponse.json(
                { message: "Student result not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Student result updated successfully.",
            result,
        });
    } catch (error) {
        console.error("Results PUT error:", error);

        return NextResponse.json(
            { message: "Unable to update student result." },
            { status: 500 }
        );
    }
}

export async function DELETE(request, { params }) {
    try {
        const authResponse = await requireAdminApi();
        if (authResponse) return authResponse;

        if (!validateRequestOrigin(request)) {
            return NextResponse.json(
                { message: "Invalid request origin." },
                { status: 403 }
            );
        }

        const { id } = await params;

        const [result] = await sql`
            DELETE FROM student_results
            WHERE id = ${id}
            RETURNING id
        `;

        if (!result) {
            return NextResponse.json(
                { message: "Student result not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Student result deleted successfully.",
        });
    } catch (error) {
        console.error("Results DELETE error:", error);

        return NextResponse.json(
            { message: "Unable to delete student result." },
            { status: 500 }
        );
    }
}
