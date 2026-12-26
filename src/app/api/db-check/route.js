import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
    try {
        const result = await sql`SELECT 1 AS connected`;

        return NextResponse.json({
            success: true,
            message: "Neon database connected successfully.",
            connected: result[0].connected === 1,
        });
    } catch (error) {
        console.error("Database connection failed:", error);

        return NextResponse.json(
            { success: false, message: "Database connection failed." },
            { status: 500 }
        );
    }
}