"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    BookOpen,
    Trophy,
    MessageSquareQuote,
    Settings,
    GraduationCap,
} from "lucide-react";

const navigation = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Faculty", href: "/admin/faculty", icon: Users },
    { label: "Courses", href: "/admin/courses", icon: BookOpen },
    { label: "Results", href: "/admin/results", icon: Trophy },
    { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
    { label: "Settings", href: "/admin/settings", icon: Settings  },
];

export default function AdminNavigation({ compact = false, onNavigate }) {
    const pathname = usePathname();

    return (
        <div className="flex h-full min-h-0 flex-col">
            <div className={`flex h-20 shrink-0 items-center gap-3 border-b border-border ${compact ? "justify-center px-2 lg:justify-start lg:px-6" : "px-6"}`}>
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <GraduationCap size={22} />
                </div>

                <div className={`${compact ? "hidden lg:block" : "block"} min-w-0`}>
                    <p className="truncate text-sm font-semibold text-foreground">
                        {process.env.NEXT_PUBLIC_SITE_NAME || "Institute"}
                    </p>
                    <p className="text-xs text-muted-foreground">Admin Panel</p>
                </div>
            </div>

            <nav className={`flex-1 space-y-1 overflow-y-auto ${compact ? "p-2 lg:p-4" : "p-4"}`}>
                <p className={`${compact ? "hidden lg:block" : "block"} mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground`}>
                    Main Menu
                </p>

                {navigation.map((item) => {
                    const Icon = item.icon;
                    const active = item.href === "/admin"
                        ? pathname === "/admin"
                        : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onNavigate}
                            title={compact ? item.label : undefined}
                            aria-current={active ? "page" : undefined}
                            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                                compact ? "justify-center lg:justify-start" : ""
                            } ${
                                active
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-primary-text"
                            }`}
                        >
                            <Icon size={19} className="shrink-0" />
                            <span className={compact ? "hidden lg:inline" : "inline"}>
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            <div className={`shrink-0 border-t border-border ${compact ? "p-2 lg:p-4" : "p-4"}`}>
                <Link
                    href="/"
                    onClick={onNavigate}
                    title={compact ? "Back to Website" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary-text ${
                        compact ? "justify-center lg:justify-start" : ""
                    }`}
                >
                    <Settings size={19} className="shrink-0" />
                    <span className={compact ? "hidden lg:inline" : "inline"}>
                        Back to Website
                    </span>
                </Link>
            </div>
        </div>
    );
}
