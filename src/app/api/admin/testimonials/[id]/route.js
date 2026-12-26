import { NextResponse } from "next/server";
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
    const fields = ["name", "course", "category", "image", "quote"];

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return "Invalid request body.";
    }

    const limits = {
        name: 150,
        course: 150,
        category: 50,
        image: 2048,
        quote: 3000,
    };

    for (const field of fields) {
        if (typeof body[field] !== "string" || !body[field].trim()) {
            return `${field} is required.`;
        }

        if (body[field].trim().length > limits[field]) {
            return `${field} exceeds the allowed length.`;
        }
    }

    return null;
}

export async function PUT(request, { params }) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isSameOrigin(request)) {
        return response({ message: "Invalid request origin." }, 403);
    }

    try {
        const { id } = await params;
        const body = await request.json();

        const validationError = validateFields(body);
        if (validationError) {
            return response({ message: validationError }, 400);
        }

        const rows = await sql`
            UPDATE student_testimonials
            SET
                name = ${body.name.trim()},
                course = ${body.course.trim()},
                category = ${body.category.trim()},
                image = ${body.image.trim()},
                quote = ${body.quote.trim()},
                updated_at = NOW()
            WHERE id = ${id}
            RETURNING
                id, name, course, category,
                image, quote, created_at, updated_at
        `;

        if (!rows.length) {
            return response({ message: "Testimonial not found." }, 404);
        }

        return response({
            message: "Testimonial updated successfully.",
            testimonial: rows[0],
        });
    } catch (error) {
        console.error("Update testimonial error:", error);
        return response({ message: "Unable to update testimonial." }, 500);
    }
}

export async function DELETE(request, { params }) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isSameOrigin(request)) {
        return response({ message: "Invalid request origin." }, 403);
    }

    try {
        const { id } = await params;

        const rows = await sql`
            DELETE FROM student_testimonials
            WHERE id = ${id}
            RETURNING id
        `;

        if (!rows.length) {
            return response({ message: "Testimonial not found." }, 404);
        }

        return response({
            message: "Testimonial deleted successfully.",
        });
    } catch (error) {
        console.error("Delete testimonial error:", error);
        return response({ message: "Unable to delete testimonial." }, 500);
    }
}