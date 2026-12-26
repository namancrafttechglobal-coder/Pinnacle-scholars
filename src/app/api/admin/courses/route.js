
import { randomUUID } from "node:crypto";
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
                .filter((item) => item.batch): [],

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

// GET: Fetch all courses
export async function GET() {
    const authError = await requireAdminApi();
    if (authError) return authError;

    try {
        const courses = await sql`
            SELECT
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
            FROM courses
            ORDER BY created_at DESC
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
        console.error("Fetch courses error:", error);

        return NextResponse.json(
            { message: "Unable to fetch courses." },
            { status: 500 }
        );
    }
}

// POST: Create a course
export async function POST(request) {
    const authError = await requireAdminApi();
    if (authError) return authError;

    if (!isSameOrigin(request)) {
        return NextResponse.json(
            { message: "Invalid request origin." },
            { status: 403 }
        );
    }

    try {
        const body = await request.json();
        const course = normalizeCourse(body);

        const validationError = validateCourse(course);

        if (validationError) {
            return NextResponse.json(
                { message: validationError },
                { status: 400 }
            );
        }

        const id = randomUUID();

        const [createdCourse] = await sql`
            INSERT INTO courses (
                id,
                slug,
                title,
                category,
                image,
                card_icon,
                card_features,
                description,
                overview,
                subjects,
                timings,
                highlights,
                href
            )
            VALUES (
                ${id},
                ${course.slug},
                ${course.title},
                ${course.category},
                ${course.image || null},
                ${course.cardIcon || null},
                ${JSON.stringify(course.cardFeatures)}::jsonb,
                ${course.description},
                ${course.overview || null},
                ${JSON.stringify(course.subjects)}::jsonb,
                ${JSON.stringify(course.timings)}::jsonb,
                ${JSON.stringify(course.highlights)}::jsonb,
                ${course.href || `/courses/${course.slug}`}
            )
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

        return NextResponse.json(
            {
                message: "Course created successfully.",
                course: createdCourse,
            },
            { status: 201 }
        );
    } catch (error) {
        if (error.code === "23505") {
            return NextResponse.json(
                { message: "A course with this URL slug already exists." },
                { status: 409 }
            );
        }

        console.error("Create course error:", error);

        return NextResponse.json(
            { message: "Unable to create course." },
            { status: 500 }
        );
    }
}
