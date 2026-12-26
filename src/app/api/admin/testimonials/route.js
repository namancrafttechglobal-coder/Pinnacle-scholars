
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

import { sql } from "@/lib/db";
import { requireAdminApi } from "@/lib/admin-api-auth";

function response(data, status = 200) {
    return NextResponse.json(data, {
        status,
        headers: { "Cache-Control": "no-store" },
    });
}

function isSameOrigin(request) {
    const origin = request.headers.get("origin");
    return origin && origin === new URL(request.url).origin;
}

function validateFields(body) {
    const fields = [
        "name",
        "course",
        "category",
        "image",
        "quote",
    ];

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return "Invalid request body.";
    }

    for (const field of fields) {
        if (typeof body[field] !== "string" || !body[field].trim()) {
            return `${field} is required.`;
        }
    }

    const limits = {
        name: 150,
        course: 150,
        category: 50,
        image: 2048,
        quote: 3000,
    };

    for (const [field, limit] of Object.entries(limits)) {
        if (body[field].trim().length > limit) {
            return `${field} exceeds the allowed length.`;
        }
    }

    return null;
}

export async function GET() {
    const authError = await requireAdminApi();
    if (authError) return authError;

    try {
        const testimonials = await sql`
            SELECT
                id,
                name,
                course,
                category,
                image,
                quote,
                created_at,
                updated_at
            FROM student_testimonials
            ORDER BY created_at DESC
        `;

        return response({ testimonials });
    } catch (error) {
        console.error("Fetch testimonials error:", error);
        return response({ message: "Unable to fetch testimonials." }, 500);
    }
}

export async function POST(request) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isSameOrigin(request)) {
        return response({ message: "Invalid request origin." }, 403);
    }

    try {
        const body = await request.json();
        const validationError = validateFields(body);

        if (validationError) {
            return response({ message: validationError }, 400);
        }

        const testimonial = {
            id: randomUUID(),
            name: body.name.trim(),
            course: body.course.trim(),
            category: body.category.trim(),
            image: body.image.trim(),
            quote: body.quote.trim(),
        };

        const rows = await sql`
            INSERT INTO student_testimonials (
                id, name, course, category, image, quote
            )
            VALUES (
                ${testimonial.id},
                ${testimonial.name},
                ${testimonial.course},
                ${testimonial.category},
                ${testimonial.image},
                ${testimonial.quote}
            )
            RETURNING
                id, name, course, category, image, quote,
                created_at, updated_at
        `;

        return response({
            message: "Testimonial created successfully.",
            testimonial: rows[0],
        }, 201);
    } catch (error) {
        console.error("Create testimonial error:", error);
        return response({ message: "Unable to create testimonial." }, 500);
    }
}
