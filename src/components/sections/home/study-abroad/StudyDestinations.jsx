"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { studyDestinations } from "@/data/study-abroad";

export default function StudyDestinations() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="grid gap-8 rounded-3xl bg-brand-navy p-7 text-white lg:grid-cols-[0.8fr_2fr] lg:items-center lg:p-10"
    >
      {/* Heading */}
      <div className="border-b border-white/25 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
          Study Destinations
        </span>

        <h3 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
          Explore top
          <span className="block italic text-[#A9D9F2]">
            destinations.
          </span>
        </h3>
      </div>

      {/* Destination links */}
      <div className="flex flex-wrap items-center gap-3">
        {studyDestinations.map((destination, index) => (
          <motion.div
            key={destination.id}
            initial={reducedMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.45,
              delay: reducedMotion ? 0 : index * 0.1,
            }}
          >
            <Link
              href={`/study-abroad#${destination.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-brand-navy transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAF0FA]"
            >
              <span className="text-xl">{destination.flag}</span>
              <span>{destination.name}</span>
            </Link>
          </motion.div>
        ))}

        <Link
          href="/study-abroad"
          className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white hover:text-brand-navy"
        >
          & More
          <ArrowRight size={17} />
        </Link>
      </div>
    </motion.div>
  );
}
