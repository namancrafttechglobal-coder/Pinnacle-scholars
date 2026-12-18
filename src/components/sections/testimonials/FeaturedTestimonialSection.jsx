"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { featuredTestimonials } from "@/data/testimonials";
import FeaturedTestimonialHeader from "./FeaturedTestimonialHeader";
import FeaturedTestimonialCard from "./FeaturedTestimonialCard";
import FeaturedTestimonialControls from "./FeaturedTestimonialControls";

export default function FeaturedTestimonialSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    const total = featuredTestimonials.length;
    const activeTestimonial = featuredTestimonials[activeIndex];

    if (!total) return null;

    const goToPrevious = () => {
        setActiveIndex((current) => (current - 1 + total) % total);
    };

    const goToNext = () => {
        setActiveIndex((current) => (current + 1) % total);
    };

    return (
        <section className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
                <FeaturedTestimonialHeader />

                <AnimatePresence mode="wait">
                    <FeaturedTestimonialCard
                        key={activeTestimonial.id}
                        testimonial={activeTestimonial}
                    />
                </AnimatePresence>

                <FeaturedTestimonialControls
                    activeIndex={activeIndex}
                    total={total}
                    onPrevious={goToPrevious}
                    onNext={goToNext}
                    onSelect={setActiveIndex}
                />
            </div>
        </section>
    );
}
