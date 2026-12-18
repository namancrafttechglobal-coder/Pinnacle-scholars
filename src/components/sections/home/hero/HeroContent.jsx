
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroContent() {
  return (
    <div className="flex max-w-195 flex-col items-start text-white">
      {/* Eyebrow */}
      <div className="mb-8 flex items-center gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/90 sm:text-sm">
          A clearer path to your next milestone
        </span>
        <span className="hidden h-px w-20 bg-white/70 sm:block" />
      </div>

      {/* Heading */}
      <h1 className="max-w-212.5 font-heading text-[clamp(2.8rem,5.5vw,5.5rem)] font-medium leading-[1.08] tracking-tight text-white">
        Prepare with{" "}
        <span className="italic">purpose.</span>
        <br />
        Achieve with{" "}
        <span className="italic">confidence.</span>
      </h1>

      {/* Description */}
      <p className="mt-7 max-w-155 text-base leading-8 text-white/80 sm:text-lg">
        Focused preparation for JEE, NEET, CUET and international pathways
        like SAT, IELTS and Study Abroad — guided by experienced faculty
        and a structured academic approach.
      </p>

      {/* Actions */}
      <div className="mt-9 flex flex-wrap items-center gap-4">
        <Link
          href="/courses"
          className="group inline-flex h-14 items-center justify-center rounded-xl bg-white px-7 text-sm font-semibold text-brand-navy transition-all duration-300 hover:-translate-y-1 hover:bg-brand-ivory"
        >
          Explore Programmes
          <ArrowRight className="ml-3 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        <Link
          href="/about"
          className="inline-flex h-14 items-center justify-center rounded-xl border border-white/70 bg-transparent px-7 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-brand-navy"
        >
          Our Approach
        </Link>
      </div>

      {/* Exam labels */}
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 sm:gap-x-6">
        {["JEE", "NEET", "CUET", "SAT", "IELTS"].map((exam, index) => (
          <span key={exam} className="flex items-center gap-5 sm:gap-6">
            {exam}
            {index !== 4 && (
              <span className="h-4 w-px bg-white/50" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
