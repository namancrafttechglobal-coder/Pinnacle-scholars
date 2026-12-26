
import { NextResponse } from "next/server";

export function proxy(request) {
    const pathname =
        request.nextUrl.pathname.replace(/\/+$/, "") || "/";

    // Public admin authentication endpoints.
    if (
        pathname === "/api/admin/auth/login" ||
        pathname === "/api/admin/auth/logout" ||
        pathname === "/admin-login"
    ) {
        return NextResponse.next();
    }

    const session = request.cookies.get("admin_session")?.value;

    // Protect admin dashboard pages.
    const isAdminPage =
        pathname === "/admin" ||
        pathname.startsWith("/admin/");

    if (isAdminPage && !session) {
        return NextResponse.redirect(
            new URL("/admin-login", request.url)
        );
    }

    // Protect admin API endpoints.
    const isAdminApi = pathname.startsWith("/api/admin/");

    if (isAdminApi && !session) {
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

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/admin/:path*",
        "/admin-login",
        "/api/admin/:path*",
    ],
};
