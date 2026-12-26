import "server-only";

import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/admin-auth";

export async function requireAdminApi() {
    try {
        const isAuthenticated = await verifyAdminSession();

        if (!isAuthenticated) {
            return NextResponse.json(
                { message: "Unauthorized." },
                {
                    status: 401,
                    headers: {
                        "Cache-Control": "no-store",
                    },
                }
            );
        }

        return null;
    } catch (error) {
        console.error("Admin API authentication error:", error);

        return NextResponse.json(
            { message: "Authentication failed." },
            {
                status: 500,
                headers: {
                    "Cache-Control": "no-store",
                },
            }
        );
    }
}
