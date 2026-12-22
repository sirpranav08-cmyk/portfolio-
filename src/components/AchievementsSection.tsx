"use client";

import { Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolioData";

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-display text-[11px] tracking-[0.32em] text-[#60A5FA] uppercase">
            08 · Recognition Features
          </p>
          <h2
            id="achievements-heading"
            className="mt-3 font-serif text-4xl font-light text-[#F1F5F9] sm:text-5xl md:text-6xl"
          >
            Achievements &amp; <span className="italic text-[#60A5FA]">Recognition</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#9299A8]">
          Verified honors, global competition nominations, ambassador selections, and
          community technical participations.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {ACHIEVEMENTS.map((item, idx) => (
          <article
            key={item.id}
            className={`relative border p-6 transition-colors sm:p-8 ${
              idx === 0
                ? "border-[#2563EB]/65 bg-gradient-to-br from-[#151923]/95 via-[#08090D]/95 to-[#151923]/80"
                : "border-[#1C2230] bg-[#151923]/70 hover:border-[#2563EB]/50"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                <Trophy className="h-3.5 w-3.5 text-[#E11D48]" />
                {item.index} · {item.organization}
              </span>
              <span className="border border-[#E11D48]/50 bg-[#E11D48]/12 px-2.5 py-0.5 font-display text-[9px] tracking-[0.18em] text-[#F1F5F9] uppercase">
                {item.recognitionType}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-3xl font-light text-[#F1F5F9]">
              {item.title}
            </h3>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[10px] tracking-[0.16em] text-[#9299A8] uppercase">
              <span>{item.dateOrPeriod}</span>
              {item.teamOrId && (
                <>
                  <span>•</span>
                  <span className="text-[#60A5FA]">{item.teamOrId}</span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#F1F5F9]/88">
              {item.summary}
            </p>

            <ul className="mt-4 space-y-1.5 border-t border-[#1C2230] pt-4 text-xs text-[#9299A8]">
              {item.details.map((detail) => (
                <li key={detail}>• {detail}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
