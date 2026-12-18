import { courses } from "@/data/courses";

export function getCourseBySlug(slug) {
    return courses.find((course) => course.slug === slug) || null;
}

export function getAllCourseSlugs() {
    return courses.map((course) => ({
        slug: course.slug,
    }));
}
