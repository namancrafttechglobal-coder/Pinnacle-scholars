"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    UsersRound,
    CalendarDays,
    GraduationCap,
} from "lucide-react";
import { contactInfo } from "@/data/contact";

const benefits = [
    {
        icon: MapPin,
        title: "Easy Location",
        description: "Well-connected and accessible",
    },
    {
        icon: UsersRound,
        title: "Dedicated Support",
        description: "Guidance at every step",
    },
    {
        icon: CalendarDays,
        title: "Flexible Interaction",
        description: "Reach out at your convenience",
    },
    {
        icon: GraduationCap,
        title: "Academic & Abroad Guidance",
        description: "For your higher education goals",
    },
];

export default function ContactDetails() {
    const shouldReduceMotion = useReducedMotion();
    const hours = contactInfo.businessHours || [];

    const details = [
        {
            label: "Visit Our Institute",
            value: contactInfo.address,
            icon: MapPin,
            href: contactInfo.googleMapsUrl,
        },
        {
            label: "Call Us",
            value: contactInfo.phone,
            icon: Phone,
            href: contactInfo.phone
                ? `tel:${contactInfo.phone}`
                : "",
        },
        {
            label: "Email Us",
            value: contactInfo.email,
            icon: Mail,
            href: contactInfo.email
                ? `mailto:${contactInfo.email}`
                : "",
        },
    ].filter((item) => item.value);

    const cards = [
        ...details,
        ...(hours.length
            ? [{
                label: "Our Timings",
                value: hours,
                icon: Clock,
                href: "",
            }]
            : []),
    ];

    if (!cards.length) return null;

    return (
        <section className="overflow-hidden bg-background px-5 py-15 sm:px-8 lg:px-12 lg:py-25">
            <div className="mx-auto max-w-[1600px]">

                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <div className="flex items-center justify-center gap-5">
                        <span className="h-px w-16 bg-primary-text" />
                        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary-text">
                            Contact Details
                        </p>
                        <span className="h-px w-16 bg-primary-text/50" />
                    </div>

                    <h2 className="mt-5 font-heading text-4xl font-semibold text-primary-text sm:text-5xl lg:text-6xl">
                        We're Here to{" "}
                        <span className="italic text-secondary-text">Help</span>
                    </h2>

                    <p className="mt-5 sm:mt-6 text-base leading-7 sm:leading-8 text-muted-foreground sm:text-lg">
                        Reach out to us for course details, academic guidance,
                        or study abroad support. Our team will get back to you
                        as soon as possible.
                    </p>
                </motion.div>

                {/* Contact cards */}
                <div className="mt-10 sm:mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.article
                                key={item.label}
                                initial={{
                                    opacity: 0,
                                    y: shouldReduceMotion ? 0 : 24,
                                }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.55,
                                    delay: index * 0.1,
                                }}
                                className="min-h-48 sm:min-h-51.25 rounded-[24px] border border-border bg-secondary p-6 shadow-[0_8px_30px_rgba(30,70,120,0.04)] sm:p-7"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-light-text/25 text-primary-text">
                                        <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.6} />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <div>
                                            <h3 className="font-heading text-lg font-semibold text-primary-text">
                                                {item.label}
                                            </h3>
                                            <div className="mt-3 h-1 w-14 rounded-full bg-light-text" />
                                        </div>

                                        <div className="mt-5 pl-1 text-sm leading-7 text-primary-text">
                                            {Array.isArray(item.value) ? (
                                                <div className="space-y-1">
                                                    {item.value.map((entry) => (
                                                        <p key={entry.day} className="flex flex-col">
                                                            <span>{entry.day}:</span> 
                                                            <span>{entry.hours}</span>
                                                        </p>
                                                    ))}
                                                </div>
                                            ) : item.href ? (
                                                <a
                                                    href={item.href}
                                                    target={item.label === "Visit Our Institute" ? "_blank" : undefined}
                                                    rel={item.label === "Visit Our Institute" ? "noopener noreferrer" : undefined}
                                                    className="transition-colors hover:text-secondary-text"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p>{item.value}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Bottom benefits strip */}
                <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative mt-10 sm:mt-12 grid gap-7 overflow-hidden rounded-[26px] bg-primary-text px-7 py-9 text-white-text sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-8"
                >
                    {benefits.map(({ icon: Icon, title, description }, index) => (
                        <div
                            key={title}
                            className={`flex items-center gap-4 lg:px-5 ${index > 0
                                    ? "lg:border-l lg:border-border/30"
                                    : ""
                                }`}
                        >
                            <Icon className="h-8 w-8 sm:h-8 sm:w-8 shrink-0 text-white-text" strokeWidth={1.5} />

                            <div>
                                <h3 className="text-base font-semibold leading-6">
                                    {title}
                                </h3>
                                <p className="mt-1 text-sm leading-5 text-white-text/70">
                                    {description}
                                </p>
                            </div>
                        </div>
                    ))}

                    <div className="pointer-events-none absolute -bottom-12 right-0 h-24 w-full rounded-[50%] bg-white-text/[0.035]" />
                </motion.div>
            </div>
        </section>
    );
}
