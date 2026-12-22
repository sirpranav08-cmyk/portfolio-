"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_LINKS } from "@/data/portfolioData";
import { sceneState, type ChapterId } from "@/lib/sceneState";
import MagneticElement from "./MagneticElement";

const NAV_ITEMS: { label: string; href: string; chapter: ChapterId }[] = [
  { label: "Home", href: "#home", chapter: "home" },
  { label: "About", href: "#about", chapter: "about" },
  { label: "Projects", href: "#projects", chapter: "projects" },
  { label: "Experience", href: "#experience", chapter: "experience" },
  { label: "Research", href: "#research", chapter: "research" },
  { label: "Certifications", href: "#certifications", chapter: "certifications" },
  { label: "Hackathons", href: "#hackathons", chapter: "hackathons" },
  { label: "Achievements", href: "#achievements", chapter: "achievements" },
  { label: "Leadership", href: "#leadership", chapter: "leadership" },
  { label: "Contact", href: "#contact", chapter: "contact" },
];

export default function Navigation({
  reducedMotion,
  isTouch,
  onOpenResume,
}: {
  reducedMotion: boolean;
  isTouch: boolean;
  onOpenResume?: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeChapter, setActiveChapter] = useState<ChapterId>("home");
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const sync = () => {
      setScrolled(window.scrollY > 36);
      setActiveChapter((prev) =>
        prev === sceneState.chapter ? prev : sceneState.chapter
      );
      setScrollPct(sceneState.scrollProgress);
      rafId = requestAnimationFrame(sync);
    };
    rafId = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-[#2563EB]/25 bg-[#08090D]/88 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#08090D]/85 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
        <MagneticElement disabled={reducedMotion || isTouch} strength={0.18}>
          <a
            href="#home"
            className="inline-flex shrink-0 items-center gap-2.5 font-display text-xs tracking-[0.24em] text-[#F1F5F9] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
          >
            <img
              src="/rk-logo.png"
              alt="RK Pranav Logo"
              className="h-8 w-8 rounded-sm border border-[#2563EB]/50 object-cover"
            />
            <span className="hidden sm:inline">RK PRANAV</span>
          </a>
        </MagneticElement>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 xl:flex 2xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeChapter === item.chapter;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 font-display text-[10px] tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] ${
                  isCurrent
                    ? "text-[#F1F5F9]"
                    : "text-[#9299A8] hover:text-[#60A5FA]"
                }`}
              >
                {item.label}
                {isCurrent && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#E11D48]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden border border-[#2563EB]/45 bg-[#151923]/80 px-3.5 py-1.5 font-display text-[10px] tracking-[0.18em] text-[#60A5FA] uppercase transition-colors hover:border-[#60A5FA] hover:bg-[#2563EB] hover:text-[#F1F5F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:inline-block"
            >
              Resume
            </button>
          )}

          <a
            href={PORTFOLIO_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden border border-[#E11D48]/50 bg-[#151923]/75 px-3.5 py-1.5 font-display text-[10px] tracking-[0.18em] text-[#F1F5F9] uppercase transition-colors hover:border-[#E11D48] hover:bg-[#E11D48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] sm:inline-block"
          >
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 items-center justify-center border border-[#2563EB]/40 bg-[#151923]/80 text-[#F1F5F9] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll telemetry hairline */}
      <div aria-hidden="true" className="h-[1px] w-full bg-[#151923]/60">
        <div
          className="h-full bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#E11D48]"
          style={{ width: `${Math.min(100, Math.max(0, scrollPct * 100))}%` }}
        />
      </div>

      {/* Responsive Drawer for Tablet & Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.24 }}
            className="max-h-[82vh] overflow-y-auto border-b border-[#2563EB]/30 bg-[#08090D]/96 px-6 py-6 backdrop-blur-xl xl:hidden"
          >
            <nav aria-label="Mobile and tablet navigation" className="grid gap-2.5 sm:grid-cols-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between border px-4 py-3 font-display text-[11px] tracking-[0.2em] uppercase transition-colors ${
                    activeChapter === item.chapter
                      ? "border-[#2563EB] bg-[#151923] text-[#60A5FA]"
                      : "border-[#1C2230] bg-[#151923]/45 text-[#F1F5F9] hover:border-[#2563EB]/50"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] text-[#9299A8]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-4 flex flex-wrap gap-3 border-t border-[#1C2230] pt-4">
              {onOpenResume && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="border border-[#2563EB] bg-[#2563EB]/15 px-4 py-2 font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase"
                >
                  Resume Studio
                </button>
              )}
              <a
                href={PORTFOLIO_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="border border-[#E11D48]/60 bg-[#E11D48]/10 px-4 py-2 font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase"
              >
                GitHub →
              </a>
              <a
                href={PORTFOLIO_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="border border-[#1C2230] bg-[#151923] px-4 py-2 font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase"
              >
                LinkedIn →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
