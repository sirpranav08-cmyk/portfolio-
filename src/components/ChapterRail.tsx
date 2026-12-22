"use client";

import { useEffect, useState } from "react";
import { CHAPTERS, sceneState, type ChapterId } from "@/lib/sceneState";

export default function ChapterRail() {
  const [active, setActive] = useState<ChapterId>("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const sync = () => {
      setActive((prev) => (prev === sceneState.chapter ? prev : sceneState.chapter));
      setProgress(sceneState.scrollProgress);
      rafId = requestAnimationFrame(sync);
    };
    rafId = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <aside
      aria-label="Section index"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 2xl:flex"
    >
      <div className="relative h-20 w-px bg-[#1C2230]">
        <div
          className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#2563EB] via-[#60A5FA] to-[#E11D48]"
          style={{ height: `${Math.max(4, Math.min(100, progress * 100))}%` }}
        />
      </div>

      <nav className="flex flex-col items-end gap-2">
        {CHAPTERS.map((ch) => {
          const isCurrent = active === ch.id;
          return (
            <a
              key={ch.id}
              href={ch.href}
              aria-current={isCurrent ? "true" : undefined}
              className="group flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <span
                className={`font-display text-[9px] tracking-[0.2em] uppercase transition-all duration-300 ${
                  isCurrent
                    ? "translate-x-0 text-[#60A5FA] opacity-100"
                    : "translate-x-1 text-[#9299A8] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`font-display text-[9px] transition-colors duration-300 ${
                  isCurrent ? "text-[#F1F5F9]" : "text-[#9299A8]/55 group-hover:text-[#60A5FA]"
                }`}
              >
                {ch.index}
              </span>
              <span
                className={`h-[1.5px] transition-all duration-300 ${
                  isCurrent
                    ? "w-5 bg-[#E11D48]"
                    : "w-2 bg-[#2563EB]/40 group-hover:w-3.5 group-hover:bg-[#60A5FA]"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
