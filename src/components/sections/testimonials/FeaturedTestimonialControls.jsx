"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

export default function FeaturedTestimonialControls({
    activeIndex,
    total,
    onPrevious,
    onNext,
    onSelect,
}) {
    return (
        <div className="mt-8 flex items-center justify-between px-2 sm:px-6 lg:pl-[42%]">
            {/* Pagination dots */}
            <div className="flex items-center gap-3">
                {Array.from({ length: total }).map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        onClick={() => onSelect(index)}
                        aria-label={`Show testimonial ${index + 1}`}
                        aria-current={activeIndex === index ? "true" : undefined}
                        className={`h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full transition-all duration-300 ${activeIndex === index
                                ? "scale-110 bg-primary"
                                : "bg-gray-300 hover:bg-gray-400"
                            }`}
                    />
                ))}
            </div>

            {/* Previous and next buttons */}
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onPrevious}
                    aria-label="Previous testimonial"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-light-text/50 bg-secondary text-primary-text transition hover:bg-light-text/30"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>

                <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next testimonial"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white-text transition hover:bg-primary/90"
                >
                    <ArrowRight className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
}
