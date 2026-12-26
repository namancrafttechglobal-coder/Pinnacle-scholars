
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

function validateFaculty(data) {
    const requiredFields = [
        "name",
        "qualification",
        "subject",
        "category",
    ];

    for (const field of requiredFields) {
        if (typeof data[field] !== "string" || !data[field].trim()) {
            return `${field} is required.`;
        }
    }

    for (const field of ["experience", "description", "image"]) {
        if (
            data[field] !== undefined &&
            data[field] !== null &&
            typeof data[field] !== "string"
        ) {
            return `${field} must be a string.`;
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

        const validationError = validateFaculty(data);

        if (validationError) {
            return NextResponse.json(
                { message: validationError },
                { status: 400 }
            );
        }

        const [member] = await sql`
            UPDATE faculty
            SET
                name = ${data.name.trim()},
                qualification = ${data.qualification.trim()},
                subject = ${data.subject.trim()},
                category = ${data.category.trim()},
                experience = ${data.experience?.trim() || null},
                description = ${data.description?.trim() || null},
                image = ${data.image?.trim() || null},
                updated_at = NOW()
            WHERE id = ${id}
            RETURNING
                id,
                name,
                qualification,
                subject,
                category,
                experience,
                description,
                image,
                created_at AS "createdAt",
                updated_at AS "updatedAt"
        `;

        if (!member) {
            return NextResponse.json(
                { message: "Faculty member not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Faculty member updated successfully.",
            faculty: member,
        });
    } catch (error) {
        console.error("Faculty PUT error:", error);

        return NextResponse.json(
            { message: "Unable to update faculty member." },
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

        const [member] = await sql`
            DELETE FROM faculty
            WHERE id = ${id}
            RETURNING id
        `;

        if (!member) {
            return NextResponse.json(
                { message: "Faculty member not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Faculty member deleted successfully.",
        });
    } catch (error) {
        console.error("Faculty DELETE error:", error);

        return NextResponse.json(
            { message: "Unable to delete faculty member." },
            { status: 500 }
        );
    }
}
