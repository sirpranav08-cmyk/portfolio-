"use client";

import { Compass } from "lucide-react";
import { LEADERSHIP } from "@/data/portfolioData";

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-display text-[11px] tracking-[0.32em] text-[#E11D48] uppercase">
            09 · Community &amp; Coordination
          </p>
          <h2
            id="leadership-heading"
            className="mt-3 font-serif text-4xl font-light text-[#F1F5F9] sm:text-5xl md:text-6xl"
          >
            Leadership &amp; <span className="italic text-[#60A5FA]">Community</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#9299A8]">
          Campus ambassador cohorts, technical coordination, and developer community
          involvement documented without inflated metrics.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {LEADERSHIP.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between border border-[#1C2230] bg-[#08090D]/90 p-6 transition-colors hover:border-[#2563EB]/55"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                  <Compass className="h-3.5 w-3.5 text-[#2563EB]" />
                  {item.index} · {item.period}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-light text-[#F1F5F9]">
                {item.role}
              </h3>
              <p className="mt-1 font-display text-[11px] tracking-[0.12em] text-[#9299A8] uppercase">
                {item.organization}
              </p>

              <p className="mt-3 inline-block border border-[#2563EB]/30 bg-[#151923] px-2.5 py-1 font-display text-[9px] tracking-[0.16em] text-[#60A5FA] uppercase">
                {item.scope}
              </p>

              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#F1F5F9]/85">
                {item.contributions.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>

            {item.credentialId && (
              <div className="mt-5 border-t border-[#1C2230] pt-3 font-mono text-[11px] text-[#E11D48]">
                ID: {item.credentialId}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
