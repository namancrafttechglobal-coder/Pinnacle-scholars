"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    MapPin,
    CarFront,
    Landmark,
    Navigation,
    Phone,
} from "lucide-react";
import { contactInfo } from "@/data/contact";

export default function ContactMap() {
    const shouldReduceMotion = useReducedMotion();

    const locationDetails = [
        {
            icon: MapPin,
            title: "Institute Address",
            description: contactInfo.address,
        },
        {
            icon: CarFront,
            title: "How to Reach",
            description: "Contact the institute for local travel directions.",
        },
        {
            icon: Landmark,
            title: "Nearby Landmark",
            description: "Landmark details will be updated soon.",
        },
    ].filter((item) => item.description);

    if (!contactInfo.address) return null;

    return (
        <section className="relative overflow-hidden bg-background px-5 py-15 sm:px-8 lg:px-12 lg:py-25">
            <div className="relative z-10 mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
                {/* Location information */}
                <motion.div
                    initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
                        Our Location
                        <span className="ml-5 inline-block h-px w-16 bg-primary/50 align-middle" />
                    </p>

                    <h2 className="mt-5 sm:mt-6 font-heading text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl">
                        Find Us on the{" "}
                        <span className="italic text-secondary-text">Map</span>
                    </h2>

                    <p className="mt-5 max-w-xl text-base leading-7 sm:leading-8 text-muted-foreground sm:text-lg">
                        Visit our institute and explore our academic
                        environment, meet our faculty and get personalised
                        guidance.
                    </p>

                    <div className="mt-8 sm:mt-9 space-y-5 sm:space-y-6">
                        {locationDetails.map(({ icon: Icon, title, description }) => (
                            <div key={title} className="flex items-center gap-5">
                                <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-2xl bg-light-text/25 text-primary-text">
                                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.6} />
                                </div>

                                <div className="min-w-0 border-l border-light-text/70 pl-5">
                                    <h3 className="text-lg font-bold text-primary-text sm:text-xl">
                                        {title}
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-primary-text sm:text-base">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-9 flex flex-wrap gap-4">
                        {contactInfo.googleMapsUrl && (
                            <a
                                href={contactInfo.googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex group h-13 sm:h-14 items-center gap-3 rounded-2xl bg-primary px-6 font-semibold text-white-text transition hover:bg-primary/90"
                            >
                                <Navigation className="h-5 w-5" />
                                Get Directions
                                <span className="transition-transform duration-300 group-hover:translate-x-1 text-xl">→</span>
                            </a>
                        )}

                        {contactInfo.phone && (
                            <a
                                href={`tel:${contactInfo.phone}`}
                                className="inline-flex h-13 sm:h-14 items-center gap-3 rounded-2xl border border-light-text/70 px-6 font-semibold text-primary transition hover:bg-primary hover:text-white-text"
                            >
                                <Phone className="h-5 w-5" />
                                Call Us Now
                            </a>
                        )}
                    </div>
                </motion.div>

                {/* Google Map */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : 30,
                    }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative min-h-95 overflow-hidden rounded-[28px] border border-light-text/70 bg-secondary p-2 shadow-[0_12px_35px_rgba(30,70,120,0.08)] sm:min-h-120"
                >
                    {contactInfo.googleMapsEmbedUrl ? (
                        <iframe
                            src={contactInfo.googleMapsEmbedUrl}
                            title="Institute location on Google Maps"
                            width="100%"
                            height="100%"
                            className="absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] rounded-[22px]"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    ) : (
                        <div className="flex h-full min-h-95 flex-col items-center justify-center rounded-[22px] bg-light-text/30 p-8 text-center sm:min-h-120">
                            <MapPin className="h-14 w-14 text-primary" />
                            <h3 className="mt-5 font-heading text-2xl font-semibold text-primary-text">
                                Institute Location
                            </h3>
                            <p className="mt-2 max-w-sm text-sm leading-6 text-primary-text/70">
                                Add your Google Maps embed URL to display the
                                interactive location here.
                            </p>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Decorative wave */}
            <div className="pointer-events-none absolute bottom-0 left-0 h-12 w-full bg-[#DCEBFC] [clip-path:polygon(0_45%,15%_75%,32%_35%,50%_80%,68%_30%,85%_65%,100%_25%,100%_100%,0_100%)] sm:h-16" />
        </section>
    );
}
