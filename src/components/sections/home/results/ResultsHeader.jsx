"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  ChartNoAxesCombined,
  UsersRound,
  GraduationCap,
} from "lucide-react";
import { resultHighlights } from "@/data/results";

const icons = [
  Award,
  ChartNoAxesCombined,
  UsersRound,
  GraduationCap,
];

export default function ResultsHeader() {
  const reducedMotion = useReducedMotion();

  return (
    <div>
      {/* Heading */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="grid gap-7 lg:grid-cols-[1fr_0.8fr] lg:items-center"
      >
        <div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-navy">
              Results & Achievements Preview
            </span>
            <span className="h-px w-16 bg-brand-navy/40" />
          </div>

          <h2 className="mt-5 font-heading text-4xl font-semibold leading-[1.12] text-brand-navy sm:text-5xl lg:text-6xl">
            A track record of
            <span className="block italic">student success.</span>
          </h2>
        </div>

        <p className="max-w-lg border-l border-brand-navy/30 pl-6 text-base leading-7 text-brand-muted">
          Every academic achievement represents dedication, consistent
          effort and a commitment to learning. Explore the milestones
          achieved by our students.
        </p>
      </motion.div>

      {/* Achievement highlights */}
      <motion.div
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.12 },
          },
        }}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {resultHighlights.map((item, index) => {
          const Icon = icons[index];

          return (
            <motion.div
              key={item}
              variants={{
                hidden: {
                  opacity: 0,
                  y: reducedMotion ? 0 : 20,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6 },
                },
              }}
              className={`flex items-center gap-4 ${
                index !== 3
                  ? "lg:border-r lg:border-brand-navy/20 lg:pr-5"
                  : ""
              }`}
            >
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#E9EDF2] text-brand-navy">
                <Icon size={29} strokeWidth={1.6} />
              </div>

              <p className="max-w-45 text-sm font-semibold leading-6 text-brand-navy">
                {item}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
