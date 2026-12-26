import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createAdminSession } from "@/lib/admin-auth";
import {
    checkAdminLoginRateLimit,
    resetAdminLoginAttempts,
} from "@/lib/admin-rate-limit";

function jsonResponse(body, status) {
    return NextResponse.json(body, {
        status,
        headers: {
            "Cache-Control": "no-store",
        },
    });
}

export async function POST(request) {
    try {
        // Prevent cross-origin login requests.
        const origin = request.headers.get("origin");
        const requestOrigin = new URL(request.url).origin;

        if (!origin || origin !== requestOrigin) {
            return jsonResponse(
                { message: "Invalid request." },
                403
            );
        }

        const ipAddress =
            request.headers.get("x-real-ip") ||
            request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
            "unknown";

        const isBlocked = await checkAdminLoginRateLimit(ipAddress);

        if (isBlocked) {
            return jsonResponse(
                { message: "Too many login attempts. Try again later." },
                429
            );
        }

        const contentType = request.headers.get("content-type") || "";

        if (!contentType.includes("application/json")) {
            return jsonResponse(
                { message: "Invalid request." },
                415
            );
        }

        const body = await request.json();
        const email =
            typeof body.email === "string"
                ? body.email.trim().toLowerCase()
                : "";

        const password =
            typeof body.password === "string"
                ? body.password
                : "";

        if (
            !email ||
            !password ||
            email.length > 254 ||
            password.length > 128
        ) {
            return jsonResponse(
                { message: "Invalid email or password." },
                400
            );
        }

        const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const passwordHash = process.env.ADMIN_PASSWORD_HASH;

        console.log(adminEmail, passwordHash, password)

        if (!adminEmail || !passwordHash) {
            throw new Error("Admin credentials are not configured.");
        }

        const emailMatches = email === adminEmail;
        const passwordMatches = await bcrypt.compare(
            password,
            passwordHash
        );

        if (!emailMatches || !passwordMatches) {
            return jsonResponse(
                { message: "Invalid email or password." },
                401
            );
        }

        await resetAdminLoginAttempts(ipAddress);
        await createAdminSession();

        return jsonResponse(
            { message: "Login successful." },
            200
        );
    } catch (error) {
        console.error("Admin login error:", error);

        return jsonResponse(
            { message: "Unable to process login. Please try again." },
            500
        );
    }
}
