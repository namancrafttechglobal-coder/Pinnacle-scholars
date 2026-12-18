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
                        className={`h-3.5 w-3.5 rounded-full transition-all duration-300 ${activeIndex === index
                                ? "scale-110 bg-[#174B78]"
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
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8D0E8] text-brand-navy transition hover:bg-[#E5F1FC]"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>

                <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next testimonial"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-white transition hover:bg-[#174B78]"
                >
                    <ArrowRight className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
}
