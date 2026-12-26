
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { requireAdminApi } from "@/lib/admin-api-auth";

function isSameOrigin(request) {
    const origin = request.headers.get("origin");
    return origin && origin === new URL(request.url).origin;
}

function normalizeCourse(body) {
    return {
        title: String(body.title || "").trim(),
        slug: String(body.slug || "").trim().toLowerCase(),
        category: String(body.category || "").trim(),
        image: String(body.image || "").trim(),
        cardIcon: String(body.cardIcon || "").trim(),
        description: String(body.description || "").trim(),
        overview: String(body.overview || "").trim(),
        href: String(body.href || "").trim(),

        subjects: Array.isArray(body.subjects)
            ? body.subjects.map((item) => String(item).trim()).filter(Boolean)
            : [],

        timings: Array.isArray(body.timings)
            ? body.timings
                .filter((item) => item && typeof item === "object")
                .map((item) => ({
                    batch: String(item.batch || "").trim(),
                    slots: Array.isArray(item.slots)
                        ? item.slots.map((slot) => String(slot).trim()).filter(Boolean)
                        : [],
                }))
                .filter((item) => item.batch)
            : [],

        highlights: Array.isArray(body.highlights)
            ? body.highlights
                .filter((item) => item && typeof item === "object")
                .map((item) => ({
                    icon: String(item.icon || "").trim(),
                    title: String(item.title || "").trim(),
                    description: String(item.description || "").trim(),
                }))
                .filter((item) => item.title && item.description)
            : [],

        cardFeatures: Array.isArray(body.cardFeatures)
            ? body.cardFeatures
                .filter((item) => item && typeof item === "object")
                .map((item) => ({
                    icon: String(item.icon || "").trim(),
                    label: String(item.label || "").trim(),
                    second: String(item.second || "").trim(),
                }))
                .filter((item) => item.icon && item.label && item.second)
            : [],
    };
}

function validateCourse(course) {
    if (
        !course.title ||
        !course.slug ||
        !course.category ||
        !course.description
    ) {
        return "Title, slug, category and description are required.";
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(course.slug)) {
        return "Invalid course URL slug.";
    }

    if (course.cardFeatures.length > 3) {
        return "A maximum of 3 card features is allowed.";
    }

    return null;
}

// PUT: Update a course
export async function PUT(request, { params }) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isSameOrigin(request)) {
        return NextResponse.json(
            { message: "Invalid request origin." },
            { status: 403 }
        );
    }

    try {
        const { id } = await params;

        if (!id) {
            return NextResponse.json(
                { message: "Course ID is required." },
                { status: 400 }
            );
        }

        const body = await request.json();
        const course = normalizeCourse(body);

        const validationError = validateCourse(course);

        if (validationError) {
            return NextResponse.json(
                { message: validationError },
                { status: 400 }
            );
        }

        const [updatedCourse] = await sql`
            UPDATE courses
            SET
                slug = ${course.slug},
                title = ${course.title},
                category = ${course.category},
                image = ${course.image || null},
                card_icon = ${course.cardIcon || null},
                card_features = ${JSON.stringify(course.cardFeatures)}::jsonb,
                description = ${course.description},
                overview = ${course.overview || null},
                subjects = ${JSON.stringify(course.subjects)}::jsonb,
                timings = ${JSON.stringify(course.timings)}::jsonb,
                highlights = ${JSON.stringify(course.highlights)}::jsonb,
                href = ${course.href || `/courses/${course.slug}`},
                updated_at = NOW()
            WHERE id = ${id}
            RETURNING
                id,
                slug,
                title,
                category,
                image,
                card_icon AS "cardIcon",
                card_features AS "cardFeatures",
                description,
                overview,
                subjects,
                timings,
                highlights,
                href,
                created_at AS "createdAt",
                updated_at AS "updatedAt"
        `;

        if (!updatedCourse) {
            return NextResponse.json(
                { message: "Course not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Course updated successfully.",
            course: updatedCourse,
        });
    } catch (error) {
        if (error.code === "23505") {
            return NextResponse.json(
                { message: "A course with this URL slug already exists." },
                { status: 409 }
            );
        }

        console.error("Update course error:", error);

        return NextResponse.json(
            { message: "Unable to update course." },
            { status: 500 }
        );
    }
}

// DELETE: Remove a course
export async function DELETE(request, { params }) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isSameOrigin(request)) {
        return NextResponse.json(
            { message: "Invalid request origin." },
            { status: 403 }
        );
    }

    try {
        const { id } = await params;

        if (!id) {
            return NextResponse.json(
                { message: "Course ID is required." },
                { status: 400 }
            );
        }

        const [deletedCourse] = await sql`
            DELETE FROM courses
            WHERE id = ${id}
            RETURNING id
        `;

        if (!deletedCourse) {
            return NextResponse.json(
                { message: "Course not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Course deleted successfully.",
            id: deletedCourse.id,
        });
    } catch (error) {
        console.error("Delete course error:", error);

        return NextResponse.json(
            { message: "Unable to delete course." },
            { status: 500 }
        );
    }
}
