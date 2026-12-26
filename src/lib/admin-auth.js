import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";
const SESSION_DURATION = 7 * 24 * 60 * 60;

function getSessionSecret() {
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!secret || secret.length < 64) {
        throw new Error("ADMIN_SESSION_SECRET is missing or invalid.");
    }

    return secret;
}

function signSession(expiresAt) {
    return createHmac("sha256", getSessionSecret())
        .update(String(expiresAt))
        .digest("hex");
}

export async function createAdminSession() {
    const expiresAt = Math.floor(Date.now() / 1000) + SESSION_DURATION;
    const signature = signSession(expiresAt);

    const cookieStore = await cookies();

    cookieStore.set(
        COOKIE_NAME,
        `${expiresAt}.${signature}`,
        {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: SESSION_DURATION,
        }
    );
}

export async function verifyAdminSession() {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) return false;

    const [expiresAtValue, signature] = token.split(".");
    const expiresAt = Number(expiresAtValue);

    if (
        !Number.isSafeInteger(expiresAt) ||
        expiresAt <= Math.floor(Date.now() / 1000) ||
        !signature
    ) {
        return false;
    }

    const expectedSignature = signSession(expiresAt);

    const actualBuffer = Buffer.from(signature, "hex");
    const expectedBuffer = Buffer.from(expectedSignature, "hex");

    if (
        actualBuffer.length !== expectedBuffer.length ||
        !timingSafeEqual(actualBuffer, expectedBuffer)
    ) {
        return false;
    }

    return true;
}

export async function clearAdminSession() {
    const cookieStore = await cookies();

    cookieStore.delete(COOKIE_NAME);
}
