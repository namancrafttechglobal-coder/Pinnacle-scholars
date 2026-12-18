import HeroSection from "@/components/sections/home/hero/HeroSection";
import AboutPreview from "@/components/sections/home/about/AboutPreview";
import WhyChooseUs from "@/components/sections/home/why-choose-us/WhyChooseUs";
import CoursesSection from "@/components/sections/home/courses/CoursesSection";
import CTASection from "@/components/sections/home/cta/CTASection";
import TeachingApproach from "@/components/sections/home/teaching/TeachingApproach";
import FacultySection from "@/components/sections/home/faculty/FacultySection";
import ResultsSection from "@/components/sections/home/results/ResultsSection";
import StudyAbroadSection from "@/components/sections/home/study-abroad/StudyAbroadSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <TeachingApproach />
      <CoursesSection />
      <WhyChooseUs />
      <FacultySection />
      <ResultsSection />
      <StudyAbroadSection/>
      <CTASection />
    </>
  );
}
