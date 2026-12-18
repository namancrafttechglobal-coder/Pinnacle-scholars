"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowUpRight, Menu } from "lucide-react";
import Logo from "@/components/layout/Logo";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetClose,
} from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navigationLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Faculty", href: "/faculty" },
    { label: "Results", href: "/results" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
];

const courseLinks = [
    { label: "JEE Main & Advanced", href: "/courses/jee" },
    { label: "NEET UG", href: "/courses/neet" },
    { label: "CUET UG", href: "/courses/cuet" },
    { label: "SAT Preparation", href: "/courses/sat" },
    { label: "IELTS Preparation", href: "/courses/ielts" },
    { label: "Study Abroad", href: "/study-abroad" },
    { label: "View All Programmes", href: "/courses" },
];

const navLinkClass = "relative text-sm font-medium text-brand-slate transition-colors duration-300 hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full";

const mobileLinkClass = "rounded-xl px-4 py-3 text-sm font-medium text-brand-slate transition-colors hover:bg-brand-navy/5 hover:text-primary";

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);

    const getNavLinkClass = (href) => {
        const isActive = href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

        return `${navLinkClass} ${isActive
            ? "text-primary after:w-full"
            : ""
            }`;
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 w-full transition-all duration-500 ${scrolled ? "py-3" : "py-5"
                }`}
        >
            <div className="mx-auto max-w-360 px-4 sm:px-8 lg:px-12">
                <nav
                    aria-label="Main navigation"
                    className={`flex min-h-17 items-center bg-white/75 justify-between rounded-full px-5 sm:px-7 transition-all duration-500 ${scrolled
                        ? "border border-brand-navy/10 shadow-lg shadow-brand-navy/5 backdrop-blur-xl"
                        : "border border-brand-navy/5  backdrop-blur-sm"
                        }`}
                >
                    {/* Logo */}
                    <div className="shrink-0">
                        <Logo />
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-7 xl:flex">
                        {navigationLinks.slice(0, 2).map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={getNavLinkClass(item.href)}
                            >
                                {item.label}
                            </Link>
                        ))}

                        {/* Courses Dropdown */}
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                className={`relative inline-flex items-center gap-1 text-sm font-medium transition-colors duration-300
    after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-primary after:transition-all after:duration-300
    ${pathname.startsWith("/courses") || pathname === "/study-abroad"
                                        ? "text-primary after:w-full"
                                        : "text-brand-slate after:w-0 hover:after:w-full"
                                    }`}
                            >
                                Courses
                                <ChevronDown className="h-4 w-4" />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                                align="center"
                                className="w-64 rounded-2xl border-brand-navy/10 bg-white p-2 shadow-xl"
                            >
                                {courseLinks.map((course) => (
                                    <DropdownMenuItem
                                        key={course.href}
                                        render={<Link href={course.href} />}
                                        className="cursor-pointer text-primary-text rounded-xl px-3 py-2.5 text-sm"
                                    >
                                        {course.label}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {navigationLinks.slice(2).map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={getNavLinkClass(item.href)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <Link
                        href="/contact"
                        className="hidden h-11 items-center rounded-full bg-brand-navy px-5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-slate xl:inline-flex"
                    >
                        Talk to Our Team
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>

                    {/* Mobile Navigation */}
                    <div className="xl:hidden">
                        <Sheet>
                            <SheetTrigger
                                aria-label="Open navigation menu"
                                className="inline-flex size-10 items-center justify-center rounded-full border border-brand-navy/10 text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                            >
                                <Menu className="h-5 w-5" />
                            </SheetTrigger>

                            <SheetContent
                                side="right"
                                className="flex w-[85%] flex-col border-l-brand-navy/10 bg-brand-ivory sm:max-w-sm"
                            >
                                <SheetHeader className="border-b border-brand-navy/10 pb-6 text-left">
                                    <SheetTitle>
                                        <Logo />
                                    </SheetTitle>
                                </SheetHeader>

                                <nav
                                    aria-label="Mobile navigation"
                                    className="flex flex-1 flex-col gap-1 overflow-y-auto py-5"
                                >
                                    {navigationLinks.slice(0, 2).map((item) => (
                                        <SheetClose
                                            key={item.href}
                                            render={<Link href={item.href} />}
                                            className={mobileLinkClass}
                                        >
                                            {item.label}
                                        </SheetClose>
                                    ))}

                                    <div className="px-4 pb-2 pt-5 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                                        Our Programmes
                                    </div>

                                    {courseLinks.map((course) => (
                                        <SheetClose
                                            key={course.href}
                                            render={<Link href={course.href} />}
                                            className={mobileLinkClass}
                                        >
                                            {course.label}
                                        </SheetClose>
                                    ))}

                                    <div className="my-3 border-t border-brand-navy/10" />

                                    {navigationLinks.slice(2).map((item) => (
                                        <SheetClose
                                            key={item.href}
                                            render={<Link href={item.href} />}
                                            className={mobileLinkClass}
                                        >
                                            {item.label}
                                        </SheetClose>
                                    ))}
                                </nav>

                                <div className="border-t border-brand-navy/10 pt-5">
                                    <SheetClose
                                        render={<Link href="/contact" />}
                                        className="flex h-12 w-full items-center justify-center rounded-full bg-brand-navy text-sm font-medium text-white transition-colors hover:bg-brand-slate"
                                    >
                                        Talk to Our Team
                                        <ArrowUpRight className="ml-2 h-4 w-4" />
                                    </SheetClose>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </nav>
            </div>
        </header>
    );
}
