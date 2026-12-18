import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ProgrammeHighlight from "../trust/ProgrammeHighlight";

export default function HeroSection() {
  return (
    <section className="relative isolate -mt-30 min-h-212.5 overflow-hidden bg-brand-navy pb-10 pt-47.5 lg:min-h-225 lg:pt-55">
      {/* Full background image */}
      <HeroImage />

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
        <HeroContent />
      </div>

      {/* Programme highlights */}
      <div className="relative z-10 mx-auto mt-20 max-w-360 px-5 sm:px-8 lg:mt-24 lg:px-12">
        <ProgrammeHighlight />
      </div>
    </section>
  );
}
