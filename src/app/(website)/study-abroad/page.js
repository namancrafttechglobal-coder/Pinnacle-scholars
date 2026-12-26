import StudyAbroadHero from "@/components/sections/study-abroad/StudyAbroadHero";
import StudyAbroadDetails from "@/components/sections/study-abroad/StudyAbroadDetails";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME;

export const metadata = {
    title: `Study Abroad | ${siteName}`,
    description: `Explore international education guidance and opportunities with ${siteName}.`,
};

export default function StudyAbroadPage() {
    return (
        <>
            <StudyAbroadHero />
            <StudyAbroadDetails />
        </>
    );
}