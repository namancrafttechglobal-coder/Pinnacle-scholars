
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { requireAdminApi } from "@/lib/admin-api-auth";

function validateOrigin(request) {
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
        const auth = await requireAdminApi();
        if (auth) return auth;

        const [settings] = await sql`
            SELECT email, phone, address,
                updated_at AS "updatedAt"
            FROM site_settings
            WHERE id = 1
        `;

        return NextResponse.json({ settings });
    } catch (error) {
        console.error("Settings GET error:", error);
        return NextResponse.json(
            { message: "Unable to fetch settings." },
            { status: 500 }
        );
    }
}

export async function PUT(request) {
    try {
        const auth = await requireAdminApi();
        if (auth) return auth;

        if (!validateOrigin(request)) {
            return NextResponse.json(
                { message: "Invalid request origin." },
                { status: 403 }
            );
        }

        const data = await request.json();
        const { email, phone, address } = data;

        if (
            typeof email !== "string" ||
            typeof phone !== "string" ||
            typeof address !== "string"
        ) {
            return NextResponse.json(
                { message: "Invalid settings data." },
                { status: 400 }
            );
        }

        if (
            email.length > 254 ||
            phone.length > 30 ||
            address.length > 1000
        ) {
            return NextResponse.json(
                { message: "One or more fields exceed the allowed length." },
                { status: 400 }
            );
        }

        const [settings] = await sql`
            INSERT INTO site_settings (id, email, phone, address)
            VALUES (
                1,
                ${email.trim()},
                ${phone.trim()},
                ${address.trim()}
            )
            ON CONFLICT (id) DO UPDATE SET
                email = EXCLUDED.email,
                phone = EXCLUDED.phone,
                address = EXCLUDED.address,
                updated_at = NOW()
            RETURNING email, phone, address,
                updated_at AS "updatedAt"
        `;

        return NextResponse.json({
            message: "Settings updated successfully.",
            settings,
        });
    } catch (error) {
        console.error("Settings PUT error:", error);
        return NextResponse.json(
            { message: "Unable to update settings." },
            { status: 500 }
        );
    }
}
