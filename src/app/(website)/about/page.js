import AboutPageHero from "@/components/sections/about/AboutPageHero";
import VisionMissionSection from "@/components/sections/about/VisionMissionSection";
import TeachingPhilosophy from "@/components/sections/about/TeachingPhilosophy";
import AcademicApproach from "@/components/sections/about/AcademicApproach";

// export const metadata = {
//     title: "About Us",
//     description:
//         "Learn about Pinnacle Scholars, our educational vision, mission, and teaching philosophy.",
// };

export default function AboutPage() {
    return (
        <>
            <AboutPageHero />
            <VisionMissionSection />
            <TeachingPhilosophy />
            <AcademicApproach />
        </>
    );
}