'use client'

import Image from "next/image";
import { Award } from "lucide-react";

export default function ResultCard({ result }) {
    return (
        <article className="group relative flex min-h-65 overflow-hidden rounded-[24px] border border-[#D8E6F5] bg-white p-3 shadow-[0_5px_16px_rgba(30,75,120,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(30,75,120,0.12)]">

            {/* Blue image accent */}
            <div className="absolute bottom-0 left-0 top-0 w-3 rounded-l-[24px] bg-[#80B9F2]" />

            {/* Student image */}
            <div className="relative ml-2 w-[45%] shrink-0 overflow-hidden rounded-[20px] bg-[#E5F1FC]">
                {result.image && (
                    <Image
                        src={result.image}
                        alt={result.name || "Student portrait"}
                        fill
                        sizes="(max-width: 768px) 45vw, 180px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                )}
            </div>

            {/* Achievement details */}
            <div className="flex min-w-0 flex-1 flex-col justify-between py-3 pl-4 pr-2">
                <span className="w-fit rounded-full bg-[#E5F1FC] px-3 py-1.5 text-xs font-bold text-[#174B78]">
                    {result.exam}
                </span>

                <div className="py-3 text-center">
                    <Award className="mx-auto mb-1 h-7 w-7 text-[#91A9C5]" />

                    <p className="text-xs font-medium text-brand-slate">
                        Achievement
                    </p>

                    <p className="mt-1 wrap-break-word font-heading text-xl font-bold leading-tight text-brand-navy">
                        {result.achievement}
                    </p>
                </div>

                <div className="border-t border-[#E5EDF5] pt-3">
                    <h3 className="truncate text-sm font-bold text-brand-navy">
                        {result.name}
                    </h3>

                    {result.academicYear && (
                        <p className="mt-1 text-xs text-brand-slate">
                            {result.academicYear}
                        </p>
                    )}
                </div>
            </div>
        </article>
    );
}
