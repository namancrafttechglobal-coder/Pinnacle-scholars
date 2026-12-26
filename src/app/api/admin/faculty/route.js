
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { requireAdminApi } from "@/lib/admin-api-auth";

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

    const optionalFields = ["experience", "description", "image"];

    for (const field of optionalFields) {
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

        const faculty = await sql`
            SELECT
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
            FROM faculty
            ORDER BY created_at DESC
        `;

        return NextResponse.json({ faculty });
    } catch (error) {
        console.error("Faculty GET error:", error);

        return NextResponse.json(
            { message: "Unable to fetch faculty members." },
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
        const validationError = validateFaculty(data);

        if (validationError) {
            return NextResponse.json(
                { message: validationError },
                { status: 400 }
            );
        }

        const id = randomUUID();

        const [member] = await sql`
            INSERT INTO faculty (
                id,
                name,
                qualification,
                subject,
                category,
                experience,
                description,
                image
            )
            VALUES (
                ${id},
                ${data.name.trim()},
                ${data.qualification.trim()},
                ${data.subject.trim()},
                ${data.category.trim()},
                ${data.experience?.trim() || null},
                ${data.description?.trim() || null},
                ${data.image?.trim() || null}
            )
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

        return NextResponse.json(
            {
                message: "Faculty member added successfully.",
                faculty: member,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Faculty POST error:", error);

        return NextResponse.json(
            { message: "Unable to add faculty member." },
            { status: 500 }
        );
    }
}
