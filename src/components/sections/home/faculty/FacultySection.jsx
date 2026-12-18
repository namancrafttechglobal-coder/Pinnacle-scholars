"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { facultyMembers } from "@/data/faculty";
import FacultyHighlights from "./FacultyHighlights";
import FacultyCard from "./FacultyCard";

export default function FacultySection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-secondary py-18 lg:py-32">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">

        {/* Section heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          animate='visible'
          className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr_auto] lg:items-center"
        >
          <div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-text">
                Our Faculty
              </span>
              <span className="h-px w-16 bg-primary/40" />
            </div>

            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight text-primary-text sm:text-5xl">
              Guidance from
              <span className="block italic">experienced educators.</span>
            </h2>
          </div>

          <p className="max-w-lg border-l border-border-dark/30 pl-6 text-base leading-7 text-muted-foreground">
            A dedicated academic team focused on subject understanding,
            structured preparation and student learning.
          </p>

          <Link
            href="/faculty"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary-text transition-colors hover:text-muted-foreground"
          >
            Meet All Faculty
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Faculty highlights */}
        <div className="mt-14">
          <FacultyHighlights />
        </div>

        {/* Faculty cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facultyMembers.map((faculty, index) => (
            <FacultyCard
              key={faculty.id}
              faculty={faculty}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
