"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin,
} from "lucide-react";

export default function PrivacyContactSection({
    email,
    phone,
    address,
}) {
    const shouldReduceMotion = useReducedMotion();

    const contactItems = [
        {
            label: "Email Us",
            value: email,
            icon: Mail,
            href: email ? `mailto:${email}` : null,
        },
        {
            label: "Call Us",
            value: phone,
            icon: Phone,
            href: phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : null,
        },
        {
            label: "Our Address",
            value: address,
            icon: MapPin,
            href: null,
        },
    ].filter((item) => item.value);

    if (!contactItems.length) return null;

    return (
        <section className="relative isolate overflow-hidden bg-background py-15 sm:py-20 lg:py-24">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -right-36 -top-40 -z-10 size-120 rounded-full bg-[#E5EEFC]/70" />
            <div className="pointer-events-none absolute -bottom-64 -left-40 -z-10 size-120 rounded-full bg-[#E5EEFC]/70" />

            <div className="container mx-auto px-5 sm:px-8">
                {/* Main Card */}
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 28 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="grid items-center gap-9 rounded-[28px] border border-border bg-secondary p-7 shadow-[0_10px_35px_rgba(16,39,70,0.045)] sm:p-10 lg:grid-cols-[1.1fr_1px_1.5fr] lg:gap-10 lg:p-12"
                >

                    {/* Left Content */}
                    <div>
                        <div className="mb-6 flex items-center gap-5">
                            <span className="text-sm font-bold uppercase tracking-wider text-primary-text">
                                Privacy Enquiries
                            </span>

                            <span className="h-px w-16 bg-primary/60" />
                        </div>

                        <h2 className="font-heading text-4xl font-semibold leading-[1.15] text-primary-text sm:text-5xl">
                            Have Questions About{" "}
                            <span className="italic text-secondary-text">
                                Your Privacy?
                            </span>
                        </h2>

                        <p className="mt-5 sm:mt-6 max-w-xl text-base leading-7 sm:leading-8 text-muted-foreground sm:text-lg">
                            If you have any questions, concerns or requests
                            regarding this Privacy Policy or the way we
                            handle your information, feel free to contact us.
                        </p>
                    </div>

                    {/* Vertical Divider */}
                    <div className="hidden h-full min-h-70 w-px bg-primary/30 lg:block" />

                    {/* Right Content */}
                    <div className="grid items-center gap-6 sm:grid-cols-[1fr_220px] lg:grid-cols-[1fr_240px]">
                        {/* Contact Information */}
                        <div className="space-y-4">
                            {contactItems.map((item, index) => {
                                const Icon = item.icon;

                                const content = (
                                    <>
                                        <div className="flex size-12 sm:size-15 shrink-0 items-center justify-center rounded-[20px] bg-light-text/25 text-primary-text transition-colors group-hover:bg-light-text/40">
                                            <Icon
                                                className="h-6 w-6 sm:h-7 sm:w-7"
                                                strokeWidth={1.8}
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="text-sm font-bold text-primary-text sm:text-lg">
                                                {item.label}
                                            </h3>

                                            <p className="mt-1 wrap-break-word text-sm leading-6 text-primary-text/75">
                                                {item.value}
                                            </p>
                                        </div>
                                    </>
                                );

                                return item.href ? (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="group flex min-h-24 items-center gap-5 rounded-[20px] border border-border bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-4"
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    <div
                                        key={item.label}
                                        className="flex min-h-24 items-center gap-5 rounded-[20px] border border-border bg-white p-3 sm:p-4"
                                    >
                                        {content}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Privacy Illustration */}
                        <div className="relative mx-auto h-55 w-full max-w-60 sm:h-67.5">
                            <Image
                                src="/images/privacy-contact.png"
                                alt="Privacy enquiry letter in a secure envelope"
                                fill
                                sizes="(max-width: 640px) 80vw, 240px"
                                className="object-contain"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
