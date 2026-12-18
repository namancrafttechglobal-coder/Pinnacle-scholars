"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    GraduationCap,
    CalendarDays,
    UserRound,
    ArrowRight,
} from "lucide-react";

export default function FacultyCard({ member, index = 0 }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="group overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-[0_8px_24px_rgba(16,45,80,0.08)] transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(16,45,80,0.14)]"
        >
            {/* Faculty Image */}
            <div className="relative h-51.25 overflow-hidden bg-[#DCEBFA]">
                <div className="absolute inset-0 rounded-br-[90px] bg-brand-navy" />

                <div className="absolute inset-0 overflow-hidden rounded-br-[90px] border-r-[5px] border-b-[5px] border-white">
                    <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
            </div>

            {/* Faculty Details */}
            <div className="flex min-h-62.25 flex-col p-5">
                <h3 className="font-heading text-xl font-bold text-brand-navy">
                    {member.name}
                </h3>

                <div className="mt-2 flex items-start gap-2 text-sm text-slate-700">
                    <GraduationCap size={19} className="mt-0.5 shrink-0" />
                    <span>{member.qualification}</span>
                </div>

                <div className="mt-3 w-fit rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-brand-navy">
                    {member.subject}
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-navy">
                    <CalendarDays size={19} />
                    <span>{member.experience}</span>
                </div>

                <div className="my-3 h-px bg-slate-200" />

                <div className="flex items-start gap-2 text-sm leading-6 text-slate-700">
                    <UserRound size={19} className="mt-1 shrink-0 text-brand-navy" />
                    <p>{member.description}</p>
                </div>
            </div>
        </motion.article>
    );
}
