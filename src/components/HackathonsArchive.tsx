"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Flag, Search, Users } from "lucide-react";
import { HACKATHONS, type HackathonCategory } from "@/data/portfolioData";

const HACK_FILTERS: ("All" | HackathonCategory)[] = [
  "All",
  "National-Level",
  "AI / ML",
  "Space & Science",
  "Cybersecurity",
  "Software Development",
  "Innovation",
  "Quizzes & Challenges",
];

export default function HackathonsArchive({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const [category, setCategory] = useState<"All" | HackathonCategory>("All");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string>(HACKATHONS[0]?.id ?? "");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HACKATHONS.filter((item) => {
      const matchCat =
        category === "All" || item.categories.includes(category);
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.organizer.toLowerCase().includes(q) ||
        item.institution.toLowerCase().includes(q) ||
        (item.teamName?.toLowerCase().includes(q) ?? false) ||
        (item.eventId?.toLowerCase().includes(q) ?? false);
      return matchCat && matchQ;
    });
  }, [category, query]);

  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-display text-[11px] tracking-[0.32em] text-[#E11D48] uppercase">
            07 · Competition Archive
          </p>
          <h2
            id="hackathons-heading"
            className="mt-3 font-serif text-4xl font-light text-[#F1F5F9] sm:text-5xl md:text-6xl"
          >
            Hackathons &amp; <span className="italic text-[#60A5FA]">Competitions</span>
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#9299A8]">
          Complete archive of {HACKATHONS.length} recorded hackathons, CTFs, and technical
          challenges—accurately scoped by participation, submission status, team name, and
          recorded event IDs.
        </p>
      </div>

      {/* Category Filter Bar + Search */}
      <div className="mb-8 flex flex-col gap-4 border border-[#1C2230] bg-[#151923]/75 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {HACK_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`border px-2.5 py-1.5 font-display text-[10px] tracking-[0.14em] uppercase transition-colors ${
                category === cat
                  ? "border-[#E11D48] bg-[#E11D48] text-[#F1F5F9]"
                  : "border-[#1C2230] bg-[#08090D] text-[#9299A8] hover:border-[#2563EB]/60 hover:text-[#F1F5F9]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9299A8]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search event, organizer, ID..."
            aria-label="Search hackathons"
            className="w-full border border-[#1C2230] bg-[#08090D] py-2 pl-9 pr-3 text-xs text-[#F1F5F9] placeholder:text-[#9299A8]/60 focus:border-[#2563EB] focus:outline-none"
          />
        </div>
      </div>

      {/* Structured Competition Ledger */}
      <div className="space-y-3">
        {filtered.map((event) => {
          const isOpen = expandedId === event.id;
          return (
            <article
              key={event.id}
              className={`border transition-colors ${
                isOpen
                  ? "border-[#2563EB]/70 bg-[#151923]/90"
                  : "border-[#1C2230] bg-[#08090D]/90 hover:border-[#2563EB]/45"
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? "" : event.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-col gap-3 p-5 text-left md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase">
                      #{event.index}
                    </span>
                    <span className="border border-[#2563EB]/35 bg-[#2563EB]/12 px-2 py-0.5 font-display text-[9px] tracking-[0.14em] text-[#60A5FA] uppercase">
                      {event.status}
                    </span>
                    {event.teamName && (
                      <span className="inline-flex items-center gap-1 border border-[#1C2230] bg-[#08090D] px-2 py-0.5 font-display text-[9px] tracking-[0.14em] text-[#F1F5F9] uppercase">
                        <Users className="h-2.5 w-2.5 text-[#E11D48]" />
                        Team {event.teamName}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl font-light text-[#F1F5F9]">
                    {event.title}
                  </h3>
                  <p className="text-xs text-[#9299A8]">
                    {event.organizer} · {event.institution}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 md:justify-end">
                  <span className="font-display text-[10px] tracking-[0.18em] text-[#9299A8] uppercase">
                    {event.date}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#9299A8] transition-transform ${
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
                    transition={{ duration: reducedMotion ? 0 : 0.24 }}
                    className="overflow-hidden border-t border-[#1C2230]"
                  >
                    <div className="grid gap-4 p-5 md:grid-cols-12">
                      <div className="space-y-3 md:col-span-8">
                        <p className="text-sm leading-relaxed text-[#F1F5F9]/88">
                          {event.detail}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {event.categories.map((c) => (
                            <span
                              key={c}
                              className="border border-[#1C2230] bg-[#08090D] px-2.5 py-1 font-display text-[9px] tracking-[0.14em] text-[#9299A8] uppercase"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border border-[#1C2230] bg-[#08090D]/80 p-4 text-xs md:col-span-4">
                        <p className="flex items-center gap-1.5 font-display text-[9px] tracking-[0.2em] text-[#60A5FA] uppercase">
                          <Flag className="h-3 w-3 text-[#E11D48]" />
                          Event Record
                        </p>
                        <p className="mt-2 text-[#9299A8]">
                          <strong className="text-[#F1F5F9]">Recorded ID:</strong>{" "}
                          {event.eventId ? (
                            <span className="font-mono text-[#60A5FA]">{event.eventId}</span>
                          ) : (
                            "Participation logged"
                          )}
                        </p>
                        <p className="mt-1 text-[#9299A8]">
                          <strong className="text-[#F1F5F9]">Certificate File:</strong>{" "}
                          {event.assetPath ? "Available" : "Pending asset upload"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="border border-[#1C2230] bg-[#151923]/50 p-10 text-center text-sm text-[#9299A8]">
          No competition entries matched your current filter.
        </div>
      )}
    </section>
  );
}
