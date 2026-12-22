"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FileCheck2, MapPin } from "lucide-react";
import { EXPERIENCE, type ExperienceStatus } from "@/data/portfolioData";

function statusStyle(status: ExperienceStatus) {
  switch (status) {
    case "Active":
      return "border-[#2563EB] bg-[#2563EB]/20 text-[#60A5FA]";
    case "Completed":
      return "border-[#60A5FA]/50 bg-[#151923] text-[#F1F5F9]";
    case "Selected":
      return "border-[#E11D48]/55 bg-[#E11D48]/12 text-[#F1F5F9]";
    case "Shortlisted":
    case "Enrolled":
      return "border-[#9299A8]/40 bg-[#08090D] text-[#9299A8]";
  }
}

export default function ExperienceTimeline({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE[0]?.id ?? "");

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-display text-[11px] tracking-[0.32em] text-[#60A5FA] uppercase">
            04 · Professional Journey
          </p>
          <h2
            id="experience-heading"
            className="mt-3 font-serif text-4xl font-light text-[#F1F5F9] sm:text-5xl md:text-6xl"
          >
            Engineering <span className="italic text-[#60A5FA]">Experience</span>
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#9299A8]">
          Interactive timeline separating confirmed active or completed work from verified
          selections, enrollments, and shortlisted opportunities. Select any entry to inspect
          responsibilities and evidence.
        </p>
      </div>

      {/* Vertical Career Timeline */}
      <div className="relative space-y-5 border-l border-[#2563EB]/35 pl-6 sm:pl-9">
        {EXPERIENCE.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article key={item.id} className="relative">
              {/* Timeline Node Dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] top-6 h-3 w-3 rounded-full border transition-colors sm:-left-[41px] ${
                  isOpen
                    ? "border-[#60A5FA] bg-[#2563EB] shadow-[0_0_12px_rgba(37,99,235,0.8)]"
                    : "border-[#2563EB]/60 bg-[#08090D]"
                }`}
              />

              <div
                className={`border transition-colors ${
                  isOpen
                    ? "border-[#2563EB]/70 bg-[#151923]/92"
                    : "border-[#1C2230] bg-[#08090D]/88 hover:border-[#2563EB]/45"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? "" : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col gap-3 p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                        {item.index}
                      </span>
                      <span
                        className={`border px-2 py-0.5 font-display text-[9px] tracking-[0.16em] uppercase ${statusStyle(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                      <span className="inline-flex items-center gap-1 font-display text-[10px] tracking-[0.12em] text-[#9299A8] uppercase">
                        <MapPin className="h-3 w-3 text-[#E11D48]" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-light text-[#F1F5F9] sm:text-3xl">
                      {item.role}
                    </h3>
                    <p className="font-display text-xs tracking-[0.14em] text-[#9299A8] uppercase">
                      {item.org}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-display text-[11px] tracking-[0.16em] text-[#60A5FA] uppercase">
                      {item.period}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9299A8] transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#60A5FA]" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.28, ease: "easeOut" }}
                      className="overflow-hidden border-t border-[#1C2230]"
                    >
                      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
                        <div className="space-y-4 lg:col-span-7">
                          <p className="text-sm leading-relaxed text-[#F1F5F9]/90">
                            {item.summary}
                          </p>
                          <div>
                            <p className="font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase">
                              Documented Scope &amp; Contributions
                            </p>
                            <ul className="mt-2.5 space-y-2 border-l border-[#2563EB]/45 pl-4 text-sm text-[#9299A8]">
                              {item.responsibilities.map((resp) => (
                                <li key={resp}>{resp}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="space-y-4 lg:col-span-5">
                          <div>
                            <p className="font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase">
                              Tools &amp; Focus Areas
                            </p>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {item.tools.map((tool) => (
                                <span
                                  key={tool}
                                  className="border border-[#2563EB]/30 bg-[#08090D] px-2.5 py-1 font-display text-[10px] tracking-[0.12em] text-[#F1F5F9]"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="border border-[#1C2230] bg-[#08090D]/80 p-4">
                            <p className="flex items-center gap-1.5 font-display text-[10px] tracking-[0.18em] text-[#E11D48] uppercase">
                              <FileCheck2 className="h-3.5 w-3.5" />
                              Supporting Evidence
                            </p>
                            <ul className="mt-2 space-y-1 text-xs text-[#9299A8]">
                              {item.evidence.map((ev) => (
                                <li key={ev}>• {ev}</li>
                              ))}
                            </ul>
                            {item.certificateNote && (
                              <p className="mt-2 border-t border-[#1C2230] pt-2 text-[11px] text-[#60A5FA]">
                                {item.certificateNote}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
