
import "server-only";

import { createHmac } from "node:crypto";
import { sql } from "@/lib/db";

const MAX_ATTEMPTS = 5;

function hashIpAddress(ipAddress) {
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!secret || secret.length < 64) {
        throw new Error("ADMIN_SESSION_SECRET is missing or invalid.");
    }

    return createHmac("sha256", secret)
        .update(ipAddress || "unknown")
        .digest("hex");
}

export async function checkAdminLoginRateLimit(ipAddress) {
    const ipHash = hashIpAddress(ipAddress);

    const rows = await sql`
        INSERT INTO admin_login_attempts (
            ip_hash,
            attempts,
            window_started_at,
            updated_at
        )
        VALUES (${ipHash}, 1, NOW(), NOW())

        ON CONFLICT (ip_hash)
        DO UPDATE SET
            attempts = CASE
                WHEN admin_login_attempts.window_started_at
                    <= NOW() - INTERVAL '15 minutes'
                THEN 1
                ELSE admin_login_attempts.attempts + 1
            END,

            window_started_at = CASE
                WHEN admin_login_attempts.window_started_at
                    <= NOW() - INTERVAL '15 minutes'
                THEN NOW()
                ELSE admin_login_attempts.window_started_at
            END,

            blocked_until = CASE
                WHEN admin_login_attempts.blocked_until > NOW()
                THEN admin_login_attempts.blocked_until

                WHEN admin_login_attempts.window_started_at
                    <= NOW() - INTERVAL '15 minutes'
                THEN NULL

                WHEN admin_login_attempts.attempts + 1 >= ${MAX_ATTEMPTS}
                THEN NOW() + INTERVAL '15 minutes'

                ELSE NULL
            END,

            updated_at = NOW()

        RETURNING (blocked_until > NOW()) AS blocked
    `;

    return Boolean(rows[0]?.blocked);
}

export async function resetAdminLoginAttempts(ipAddress) {
    const ipHash = hashIpAddress(ipAddress);

    await sql`
        DELETE FROM admin_login_attempts
        WHERE ip_hash = ${ipHash}
    `;
}
