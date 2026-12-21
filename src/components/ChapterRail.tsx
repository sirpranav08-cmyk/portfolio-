"use client";

import { useEffect, useState } from "react";
import { CHAPTERS, sceneState, type ChapterId } from "@/lib/sceneState";

export default function ChapterRail() {
  const [active, setActive] = useState<ChapterId>("prologue");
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
      aria-label="Chapter navigation"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-5 xl:flex"
    >
      <div className="relative h-24 w-px bg-[#C9A66B]/20">
        <div
          className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#E8D5B5] to-[#BF6035]"
          style={{ height: `${Math.max(4, Math.min(100, progress * 100))}%` }}
        />
      </div>

      <nav className="flex flex-col items-end gap-3">
        {CHAPTERS.map((ch) => {
          const isCurrent = active === ch.id;
          return (
            <a
              key={ch.id}
              href={ch.href}
              aria-current={isCurrent ? "true" : undefined}
              className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5]"
            >
              <span
                className={`font-display text-[9px] tracking-[0.22em] uppercase transition-all duration-300 ${
                  isCurrent
                    ? "translate-x-0 text-[#E8D5B5] opacity-100"
                    : "translate-x-1 text-[#A99A8B] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`font-serif text-xs transition-colors duration-300 ${
                  isCurrent ? "text-[#E8D5B5]" : "text-[#A99A8B]/55 group-hover:text-[#C9A66B]"
                }`}
              >
                {ch.roman}
              </span>
              <span
                className={`h-px transition-all duration-300 ${
                  isCurrent
                    ? "w-5 bg-[#E8D5B5]"
                    : "w-2 bg-[#C9A66B]/30 group-hover:w-3.5 group-hover:bg-[#C9A66B]"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
