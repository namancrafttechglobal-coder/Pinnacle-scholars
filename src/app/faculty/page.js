import FacultyPageHero from "@/components/sections/faculty/FacultyPageHero";
import FacultyIntroduction from "@/components/sections/faculty/FacultyIntroduction";
import FacultyMembersSection from "@/components/sections/faculty/FacultyMembersSection";
import FacultyCTA from "@/components/sections/faculty/FacultyCTA";

export const metadata = {
    title: "Our Faculty",
    description:
        "Meet the educators and faculty at Pinnacle Scholars.",
};

export default function FacultyPage() {
    return (
        <>
            <FacultyPageHero />
            <FacultyIntroduction />
            <FacultyMembersSection />
            <FacultyCTA />
        </>
    );
}