"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function ResultCard({ student, index = 0 }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: reducedMotion ? 0 : index * 0.1,
      }}
      className="group flex gap-4 overflow-hidden rounded-2xl border border-border-dark/10 bg-secondary p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Student portrait */}
      <div className="relative aspect-3/4 w-[42%] shrink-0 overflow-hidden rounded-xl bg-secondary">
        <Image
          src={student.image}
          alt={`Illustrative student portrait for ${student.exam}`}
          fill
          sizes="150px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Achievement details */}
      <div className="flex min-w-0 flex-1 flex-col items-start justify-center py-3">
        <span className="text-center font-heading text-lg font-semibold leading-tight text-primary-text">
          {student.exam}
        </span>

        <div className="mt-4 w-full rounded-lg bg-muted px-2 py-3 text-center">
          <p className="text-sm font-bold leading-snug text-primary-text">
            {student.achievement}
          </p>
        </div>

        <div className="my-4 h-px w-8 bg-primary/40" />

        <h3 className="font-heading text-base font-semibold leading-snug text-primary-text">
          {student.name}
        </h3>
      </div>
    </motion.article>
  );
}
