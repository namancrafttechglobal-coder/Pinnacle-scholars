
import { NextResponse } from "next/server";
import { clearAdminSession } from "@/lib/admin-auth";

export async function POST(request) {
    try {
        const origin = request.headers.get("origin");
        const requestOrigin = new URL(request.url).origin;

        if (!origin || origin !== requestOrigin) {
            return NextResponse.json(
                { message: "Invalid request." },
                { status: 403 }
            );
        }

        await clearAdminSession();

        return NextResponse.json(
            { message: "Logged out successfully." },
            {
                status: 200,
                headers: {
                    "Cache-Control": "no-store",
                },
            }
        );
    } catch (error) {
        console.error("Admin logout error:", error);

        return NextResponse.json(
            { message: "Unable to log out. Please try again." },
            { status: 500 }
        );
    }
}
