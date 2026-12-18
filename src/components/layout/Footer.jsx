import Image from "next/image";
import Link from "next/link";
import {
    MapPin,
    Phone,
    Mail,
    ArrowRight,
} from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaYoutube, FaWhatsapp, } from "react-icons/fa";
import CurrentYear from "./CurrentYear";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Courses", href: "/courses" },
    { label: "Faculty", href: "/faculty" },
    { label: "Results", href: "/results" },
    { label: "Study Abroad", href: "/study-abroad" },
    { label: "Contact", href: "/contact" },
];

const programmes = [
    { label: "JEE (Engineering)", href: "/courses/jee" },
    { label: "NEET (Medical)", href: "/courses/neet" },
    { label: "CUET (University)", href: "/courses/cuet" },
    { label: "SAT & IELTS", href: "/courses/sat" },
    { label: "Study Abroad", href: "/study-abroad" },
];

const socialLinks = [
    { icon: FaInstagram, label: "Instagram" },
    { icon: FaYoutube, label: "YouTube" },
    { icon: FaLinkedinIn, label: "LinkedIn" },
    { icon: FaWhatsapp, label: "WhatsApp" },
];

const linkClass = "text-sm text-white/75 transition-colors hover:text-silver";

export default function Footer() {
    return (
        <footer className="relative isolate overflow-hidden bg-primary text-white">

            {/* Footer background decoration */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_100%,rgba(30,91,139,0.28),transparent_45%)]" />

            <div className="mx-auto max-w-[1600px] px-6 pb-8 pt-16 sm:px-10 lg:px-12 lg:pt-20">

                {/* Main footer columns */}
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_0.9fr_1fr_1.1fr] lg:gap-10">

                    {/* Brand */}
                    <div>
                        <div className="inline-block">
                            <Image
                            src="/images/Logo.png"
                            alt="Pinnacle Scholars Logo"
                            width={150}
                            height={150}
                            className="h-auto w-auto rounded-md" 
                            />
                        </div>

                        <p className="mt-7 max-w-xs text-sm leading-8 text-white/75">
                            A focused learning platform for competitive exams
                            and global education opportunities.
                        </p>

                        <div className="mt-7 flex gap-3">
                            {socialLinks.map(({ icon: Icon, label }) => (
                                <span
                                    key={label}
                                    aria-label={label}
                                    title={label}
                                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-white transition-colors hover:bg-white/10"
                                >
                                    <Icon className="h-5 w-5" />
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="border-white/15 sm:border-l sm:pl-7">
                        <h3 className="text-lg font-semibold text-white">
                            Quick Links
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {quickLinks.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className={linkClass}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Programmes */}
                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Our Programmes
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {programmes.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className={linkClass}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Get in Touch
                        </h3>

                        <div className="mt-6 space-y-5">
                            <p className="flex items-start gap-4 text-sm leading-7 text-white/75">
                                <MapPin className="mt-1 h-5 w-5 shrink-0 text-silver" />
                                Institute address will be updated soon.
                            </p>

                            <p className="flex items-center gap-4 text-sm text-white/75">
                                <Phone className="h-5 w-5 shrink-0 text-silver" />
                                Contact number will be updated soon.
                            </p>

                            <p className="flex items-center gap-4 text-sm text-white/75">
                                <Mail className="h-5 w-5 shrink-0 text-silver" />
                                Official email will be updated soon.
                            </p>
                        </div>
                    </div>

                    {/* Stay updated */}
                    <div className="border-white/15 sm:border-l sm:pl-7">
                        <h3 className="text-lg font-semibold text-white">
                            Stay Updated
                        </h3>

                        <p className="mt-6 text-sm leading-7 text-white/75">
                            Get the latest updates on courses, batches and
                            academic opportunities.
                        </p>

                        <Link
                            href="/contact"
                            className="mt-7 inline-flex h-12 w-full items-center justify-between rounded-xl border border-white/40 px-4 text-sm text-white transition-colors hover:bg-white/10"
                        >
                            Get in Touch
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-navy">
                                <ArrowRight className="h-5 w-5" />
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-16 flex flex-col gap-5 border-t border-white/30 pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-white/75">
                        © <CurrentYear /> {process.env.NEXT_PUBLIC_SITE_NAME}.
                        {" "}All rights reserved.
                    </p>

                    <div className="flex gap-6 text-sm text-white/75">
                        <Link href="/privacy-policy" className="transition hover:text-sky-300">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="transition hover:text-sky-300">
                            Terms of Use
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
