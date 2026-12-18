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
      className="grid gap-8 rounded-3xl bg-primary p-7 text-white-text lg:grid-cols-[0.8fr_2fr] lg:items-center lg:p-10"
    >
      {/* Heading */}
      <div className="border-b border-background/25 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white-text/70">
          Study Destinations
        </span>

        <h3 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
          Explore top
          <span className="block italic text-light-text">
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
              className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold text-primary-text transition-all duration-300 hover:-translate-y-1 hover:bg-muted"
            >
              <span className="text-xl">{destination.flag}</span>
              <span>{destination.name}</span>
            </Link>
          </motion.div>
        ))}

        <Link
          href="/study-abroad"
          className="inline-flex items-center gap-2 rounded-xl border border-border/30 px-5 py-3 text-sm font-semibold text-white-text transition-all hover:bg-background hover:text-primary-text"
        >
          & More
          <ArrowRight size={17} />
        </Link>
      </div>
    </motion.div>
  );
}
