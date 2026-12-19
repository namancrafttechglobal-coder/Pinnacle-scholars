"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function PrivacyPolicySidebar({ sections = [] }) {
    const [activeSection, setActiveSection] = useState(
        sections[0]?.id || ""
    );

    // Automatically detect the section currently being viewed
    useEffect(() => {
        if (!sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            a.boundingClientRect.top -
                            b.boundingClientRect.top
                    );

                if (visibleSections.length > 0) {
                    setActiveSection(visibleSections[0].target.id);
                }
            },
            {
                root: null,
                rootMargin: "-20% 0px -65% 0px",
                threshold: 0,
            }
        );

        sections.forEach((section) => {
            const element = document.getElementById(section.id);

            if (element) {
                observer.observe(element);
            }
        });

        return () => observer.disconnect();
    }, [sections]);

    // Smooth navigation on click
    const handleNavigation = (sectionId) => {
        const element = document.getElementById(sectionId);

        if (!element) return;

        setActiveSection(sectionId);

        element.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    if (!sections.length) return null;

    return (
        <aside className="h-fit w-full rounded-[24px] border border-border bg-secondary/90 p-6 lg:sticky lg:top-28">
            {/* Sidebar Heading */}
            <div className="mb-7 flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-light-text/20 text-primary-text">
                    <FileText size={25} strokeWidth={1.8} />
                </div>

                <h2 className="font-heading text-xl font-semibold text-primary-text sm:text-2xl">
                    On This Page
                </h2>
            </div>

            {/* Navigation */}
            <nav
                className="relative"
                aria-label="Privacy policy sections"
            >
                {/* Vertical Navigation Line */}
                <div className="absolute bottom-4 left-1.75 top-4 w-px bg-primary/50" />

                <div className="space-y-1">
                    {sections.map((section) => {
                        const isActive =
                            activeSection === section.id;

                        return (
                            <button
                                key={section.id}
                                type="button"
                                onClick={() =>
                                    handleNavigation(section.id)
                                }
                                aria-current={
                                    isActive ? "location" : undefined
                                }
                                className={`relative flex min-h-12 w-full items-center gap-4 rounded-lg px-3 py-3 text-left text-sm font-medium transition-all duration-200 sm:text-base ${
                                    isActive
                                        ? "bg-light-text/25 text-primary-text"
                                        : "text-primary-text hover:bg-light-text/25 hover:text-primary-text"
                                }`}
                            >
                                {/* Navigation Marker */}
                                <span
                                    className={`relative z-10 size-2.25 shrink-0 rounded-full transition-colors ${
                                        isActive
                                            ? "bg-secondary-text ring-4 ring-[#E3EDFC]"
                                            : "bg-[#AAB5C4] ring-4 ring-[#F2F6FD]"
                                    }`}
                                />

                                <span className="leading-6">
                                    {section.title}
                                </span>

                                {/* Active Indicator */}
                                {isActive && (
                                    <motion.span
                                        layoutId="privacy-sidebar-active"
                                        className="absolute bottom-0 left-0 top-0 w-1 rounded-full bg-secondary-text"
                                        transition={{
                                            type: "spring",
                                            stiffness: 350,
                                            damping: 30,
                                        }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </nav>
        </aside>
    );
}
