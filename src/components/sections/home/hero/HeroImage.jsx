import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Image
        src="/images/hero-students.png"
        alt="Student studying in a modern library"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overall dark overlay */}
      <div className="absolute inset-0 bg-brand-navy/35" />

      {/* Strong gradient behind the content */}
      <div className="absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/95 via-35% to-brand-navy/10" />

      {/* Bottom gradient for programme bar */}
      <div className="absolute inset-0 bg-linear-to-t from-brand-navy/95 via-transparent to-brand-navy/20" />
    </div>
  );
}
