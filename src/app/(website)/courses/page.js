import CoursesPageHero from "@/components/sections/courses/CoursesPageHero";
import CourseGrid from "@/components/sections/courses/CourseGrid";

export const metadata = {
    title: "Courses & Programmes",
    description:
        "Explore JEE, NEET, CUET, SAT, IELTS and Study Abroad programmes at Pinnacle Scholars.",
};

export default function CoursesPage() {
    return (
        <>
            <CoursesPageHero />
            <CourseGrid />
        </>
    );
}
