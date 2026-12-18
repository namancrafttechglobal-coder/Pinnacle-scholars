"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function FacultyCard({ faculty, index = 0 }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 30 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: reducedMotion ? 0 : index * 0.12,
        ease: "easeOut",
      }}
      className="group overflow-hidden rounded-2xl border border-border-dark/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Faculty Image */}
      <div className="relative aspect-4/3 overflow-hidden bg-silver">
        <Image
          src={faculty.image}
          alt={faculty.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Faculty Information */}
      <div className="p-6">
        <h3 className="font-heading text-2xl font-semibold text-primary-text">
          {faculty.name}
        </h3>

        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary-text/70">
          {faculty.subject} · {faculty.exam}
        </p>

        <div className="mt-3 sm:mt-5 h-px w-10 bg-primary/60 transition-all duration-300 group-hover:w-16" />

        <p className="mt-3 sm:mt-5 text-sm leading-5 text-muted-foreground">
          {faculty.description}
        </p>
      </div>
    </motion.article>
  );
}
