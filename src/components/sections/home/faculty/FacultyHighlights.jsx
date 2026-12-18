"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  GraduationCap,
  Award,
  UsersRound,
  BookOpen,
} from "lucide-react";
import { facultyHighlights } from "@/data/faculty";

const icons = [
  GraduationCap,
  Award,
  UsersRound,
  BookOpen,
];

export default function FacultyHighlights() {
  const reducedMotion = useReducedMotion();

  return (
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
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {facultyHighlights.map((item, index) => {
        const Icon = icons[index];

        return (
          <motion.div
            key={item.title}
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
                ? "lg:border-r lg:border-border-dark/20 lg:pr-5"
                : ""
            }`}
          >
            <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-silver/20 text-primary-text transition-colors duration-300 hover:bg-primary hover:text-white-text">
              <Icon size={31} strokeWidth={1.5} />
            </div>

            <div>
              <h3 className="max-w-42.5 text-base font-semibold leading-6 text-primary-text">
                {item.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {item.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
