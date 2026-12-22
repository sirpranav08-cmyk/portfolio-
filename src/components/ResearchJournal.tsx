"use client";

import { useState } from "react";
import { ArrowRight, FlaskConical } from "lucide-react";
import { RESEARCH_EXPERIMENTS } from "@/data/portfolioData";

export default function ResearchJournal() {
  const [selectedId, setSelectedId] = useState<string>(RESEARCH_EXPERIMENTS[0].id);
  const active =
    RESEARCH_EXPERIMENTS.find((r) => r.id === selectedId) ?? RESEARCH_EXPERIMENTS[0];

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-display text-[11px] tracking-[0.32em] text-[#E11D48] uppercase">
            05 · Research &amp; Experiments
          </p>
          <h2
            id="research-heading"
            className="mt-3 font-serif text-4xl font-light text-[#F1F5F9] sm:text-5xl md:text-6xl"
          >
            Technical <span className="italic text-[#60A5FA]">Lab Journal</span>
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#9299A8]">
          Ongoing engineering exploration across reasoning architectures, memory systems,
          local execution, and scientific pipelines—explicitly separating experimental hypotheses
          from validated prototype behavior.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left: Selectable Research Areas */}
        <div className="space-y-2.5 lg:col-span-5">
          {RESEARCH_EXPERIMENTS.map((entry) => {
            const isSelected = entry.id === active.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedId(entry.id)}
                className={`w-full border p-4 text-left transition-colors ${
                  isSelected
                    ? "border-[#2563EB] bg-[#151923] shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                    : "border-[#1C2230] bg-[#08090D]/85 hover:border-[#2563EB]/45"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase">
                    {entry.index} · {entry.area}
                  </span>
                  <span
                    className={`border px-2 py-0.5 font-display text-[9px] tracking-[0.14em] uppercase ${
                      entry.maturity === "Prototype Validated"
                        ? "border-[#2563EB]/50 bg-[#2563EB]/15 text-[#60A5FA]"
                        : entry.maturity === "Experimental"
                        ? "border-[#E11D48]/50 bg-[#E11D48]/12 text-[#F1F5F9]"
                        : "border-[#1C2230] bg-[#08090D] text-[#9299A8]"
                    }`}
                  >
                    {entry.maturity}
                  </span>
                </div>
                <p className="mt-2 font-display text-sm font-medium text-[#F1F5F9]">
                  {entry.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Detailed Lab Note Viewer */}
        <div className="border border-[#2563EB]/35 bg-[#151923]/85 p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C2230] pb-5">
            <div className="flex items-center gap-2.5">
              <FlaskConical className="h-4 w-4 text-[#60A5FA]" />
              <span className="font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
                {active.index} · {active.area}
              </span>
            </div>
            <span className="border border-[#E11D48]/50 bg-[#E11D48]/12 px-2.5 py-1 font-display text-[9px] tracking-[0.18em] text-[#F1F5F9] uppercase">
              {active.maturity}
            </span>
          </div>

          <h3 className="mt-5 font-serif text-3xl font-light text-[#F1F5F9] sm:text-4xl">
            {active.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#F1F5F9]/88">
            {active.summary}
          </p>

          {/* Pipeline Diagram Strip */}
          <div className="mt-6 border border-[#1C2230] bg-[#08090D]/90 p-4">
            <p className="font-display text-[9px] tracking-[0.22em] text-[#9299A8] uppercase">
              Experimental Flow
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {active.pipelineSteps.map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="border border-[#2563EB]/40 bg-[#151923] px-3 py-1.5 font-display text-[10px] tracking-[0.12em] text-[#F1F5F9]">
                    {step}
                  </span>
                  {idx < active.pipelineSteps.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-[#60A5FA]" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase">
                Technical Notes
              </h4>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#F1F5F9]/85">
                {active.technicalNotes.map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase">
                Observations &amp; Findings
              </h4>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#F1F5F9]/85">
                {active.findings.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#1C2230] pt-4">
              <h4 className="font-display text-[10px] tracking-[0.2em] text-[#E11D48] uppercase">
                Known Limitations
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#9299A8]">
                {active.limitations.map((l) => (
                  <li key={l}>• {l}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#1C2230] pt-4">
              <h4 className="font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase">
                Next Research Direction
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#9299A8]">
                {active.futureDirections.map((fd) => (
                  <li key={fd}>• {fd}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
