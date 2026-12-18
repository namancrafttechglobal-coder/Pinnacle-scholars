"use client";

import { motion, useReducedMotion } from "framer-motion";
import { studyAbroadServices } from "@/data/study-abroad";

export default function StudyAbroadServices() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.12 },
        },
      }}
      className="grid grid-cols-2 gap-3 sm:gap-4"
    >
      {studyAbroadServices.map((service) => {
        const Icon = service.icon;

        return (
          <motion.div
            key={service.id}
            variants={{
              hidden: { opacity: 0, y: reducedMotion ? 0 : 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55 },
              },
            }}
            className="group flex min-h-41.25 flex-col rounded-2xl border border-brand-navy/10 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/30 hover:shadow-lg sm:min-h-45 sm:p-5"
          >
            <Icon
              size={34}
              strokeWidth={1.5}
              className="text-brand-navy transition-transform duration-300 group-hover:scale-110"
            />

            <h3 className="mt-5 text-sm font-semibold leading-5 text-brand-navy sm:text-base">
              {service.title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-brand-muted sm:text-sm">
              {service.description}
            </p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
