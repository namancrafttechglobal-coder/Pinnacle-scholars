import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
    getCourseBySlug,
    getAllCourseSlugs,
} from "@/lib/courses";
import CourseDetailHero from "@/components/sections/courses/detail/CourseDetailHero";
import CourseSubjects from "@/components/sections/courses/detail/CourseSubjects";
import CourseHighlights from "@/components/sections/courses/detail/CourseHighlights";
import CourseTimings from "@/components/sections/courses/detail/CourseTimings";

// Generate static course routes
export function generateStaticParams() {
    return getAllCourseSlugs();
}

// Generate dynamic metadata for each course
export async function generateMetadata({ params }) {
    const { slug } = await params;
    const course = getCourseBySlug(slug);

    if (!course) {
        return {
            title: "Programme Not Found",
        };
    }

    return {
        title: course.title,
        description: course.description,
    };
}

// Main page component
export default function CourseDetailPage({ params }) {
    return (
        <Suspense fallback={<div>Loading course...</div>}>
            <CourseContent params={params} />
        </Suspense>
    );
}

// Resolve course data inside Suspense
async function CourseContent({ params }) {
    const { slug } = await params;
    const course = getCourseBySlug(slug);

    if (!course) {
        notFound();
    }

    return (
        <>
            <CourseDetailHero course={course} />

            <CourseSubjects
                subjects={course.subjects}
            />

            <CourseHighlights
                highlights={course.highlights}
            />

            <CourseTimings
                timings={course.timings}
            />
        </>
    );
}
