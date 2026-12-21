"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_LINKS } from "@/data/portfolioData";
import { sceneState, type ChapterId } from "@/lib/sceneState";
import MagneticElement from "./MagneticElement";

const NAV_ITEMS: { label: string; href: string; chapter: ChapterId }[] = [
  { label: "Architect", href: "#architect", chapter: "architect" },
  { label: "Worlds", href: "#worlds", chapter: "worlds" },
  { label: "Trajectory", href: "#experience", chapter: "trajectory" },
  { label: "Honors", href: "#honors", chapter: "recognition" },
  { label: "Dialogue", href: "#contact", chapter: "dialogue" },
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
  const [activeChapter, setActiveChapter] = useState<ChapterId>("prologue");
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
          ? "border-b border-[#C9A66B]/22 bg-[#211713]/82 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#211713]/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <MagneticElement disabled={reducedMotion || isTouch} strength={0.22}>
          <a
            href="#top"
            data-cursor="HOME"
            className="inline-flex items-center gap-3 font-display text-xs tracking-[0.28em] text-[#E8D5B5] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D5B5]"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-[#C9A66B]/50 font-serif text-sm tracking-normal text-[#E8D5B5]">
              RK
            </span>
            <span>PRANAV</span>
          </a>
        </MagneticElement>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeChapter === item.chapter;
            return (
              <MagneticElement
                key={item.href}
                disabled={reducedMotion || isTouch}
                strength={0.2}
              >
                <a
                  href={item.href}
                  className={`relative py-1 font-display text-[11px] tracking-[0.22em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D5B5] ${
                    isCurrent
                      ? "text-[#E8D5B5]"
                      : "text-[#A99A8B] hover:text-[#E8D5B5]"
                  }`}
                >
                  {item.label}
                  {isCurrent && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#E8D5B5] to-transparent"
                    />
                  )}
                </a>
              </MagneticElement>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {onOpenResume && (
            <MagneticElement disabled={reducedMotion || isTouch} strength={0.22}>
              <button
                type="button"
                onClick={onOpenResume}
                data-cursor="RESUME"
                className="hidden border border-[#C9A66B]/35 bg-[#211713]/65 px-4 py-1.5 font-display text-[11px] tracking-[0.2em] text-[#C9A66B] uppercase transition-colors hover:border-[#E8D5B5] hover:text-[#E8D5B5] sm:inline-block"
              >
                Resume
              </button>
            </MagneticElement>
          )}

          <MagneticElement disabled={reducedMotion || isTouch} strength={0.24}>
            <a
              href={PORTFOLIO_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GITHUB"
              className="hidden border border-[#C9A66B]/45 bg-[#3B2922]/40 px-4 py-1.5 font-display text-[11px] tracking-[0.2em] text-[#E8D5B5] uppercase transition-colors hover:border-[#E8D5B5] hover:bg-[#C9A66B] hover:text-[#211713] sm:inline-block"
            >
              GitHub
            </a>
          </MagneticElement>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 items-center justify-center border border-[#C9A66B]/35 text-[#E8D5B5] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll telemetry hairline */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#C9A66B]/60 via-[#E8D5B5] to-[#BF6035]"
          style={{ width: `${Math.min(100, Math.max(0, scrollPct * 100))}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            className="border-b border-[#C9A66B]/25 bg-[#211713]/96 px-6 py-6 backdrop-blur-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#C9A66B]/12 pb-3 font-display text-xs tracking-[0.26em] text-[#E8D5B5] uppercase"
                >
                  {item.label}
                </a>
              ))}
              {onOpenResume && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="border-b border-[#C9A66B]/12 pb-3 text-left font-display text-xs tracking-[0.26em] text-[#C9A66B] uppercase"
                >
                  Create Resume →
                </button>
              )}
              <a
                href={PORTFOLIO_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="pt-1 font-display text-xs tracking-[0.26em] text-[#BF6035] uppercase"
              >
                GitHub Profile →
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
