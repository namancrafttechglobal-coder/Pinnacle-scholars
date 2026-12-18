import TestimonialsPageHero from "@/components/sections/testimonials/TestimonialsPageHero";
import FeaturedTestimonialSection from "@/components/sections/testimonials/FeaturedTestimonialSection";
import StudentExperiencesGrid from "@/components/sections/testimonials/StudentExperiencesGrid";
import ClosingCTA from "@/components/sections/testimonials/ClosingCTA";

// export const metadata = {
//   title: "Student Testimonials",
//   description:
//     "Read student experiences and feedback about Pinnacle Scholars.",
// };

export default function TestimonialsPage() {
    return (
        <>
            <TestimonialsPageHero />
            <FeaturedTestimonialSection />
            <StudentExperiencesGrid />
            <ClosingCTA />
        </>
    );
}