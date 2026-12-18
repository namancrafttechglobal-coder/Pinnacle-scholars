"use client";

import { motion, useReducedMotion } from "framer-motion";
import StudyAbroadIntro from "./StudyAbroadIntro";
import StudyDestinations from "./StudyDestinations";
import StudyAbroadCTA from "./StudyAbroadCTA";

export default function StudyAbroadSection() {
    const reducedMotion = useReducedMotion();

    return (
        <section className="overflow-hidden bg-background py-18 lg:py-25">
            <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
                <StudyAbroadIntro />

                <div className="mt-20">
                    <StudyDestinations />
                </div>

                <div className="mt-5">
                    <StudyAbroadCTA />
                </div>
            </div>
        </section>
    );
}
