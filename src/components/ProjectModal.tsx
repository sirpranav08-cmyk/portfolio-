"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolioData";
import { sceneState } from "@/lib/sceneState";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  reducedMotion: boolean;
}

export default function ProjectModal({
  project,
  onClose,
  reducedMotion,
}: ProjectModalProps) {
  useEffect(() => {
    sceneState.modalOpen = Boolean(project);
    if (project) {
      sceneState.activeWorld = project.id;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      sceneState.modalOpen = false;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.28 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
        >
          {/* Backdrop allowing the live 3D sculpture to shine through */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="absolute inset-0 bg-[#140E0B]/78 backdrop-blur-md"
          />

          <motion.div
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 28, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.97 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-[#C9A66B]/45 bg-[#211713]/95 p-7 shadow-[0_40px_120px_rgba(0,0,0,0.85)] md:p-11"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-6 border-b border-[#C9A66B]/22 pb-6">
              <div>
                <p className="font-display text-[10px] tracking-[0.32em] text-[#C9A66B] uppercase">
                  Scene {project.index} · {project.category} · {project.year}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-3 font-serif text-4xl font-light text-[#E8D5B5] md:text-5xl"
                >
                  {project.name}
                </h2>
                <p className="mt-2 font-display text-xs tracking-[0.18em] text-[#BF6035] uppercase">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                data-cursor="CLOSE"
                aria-label="Close modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C9A66B]/35 text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#3B2922] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-8 space-y-7">
              <div>
                <h3 className="font-display text-[10px] tracking-[0.26em] text-[#C9A66B] uppercase">
                  System Overview
                </h3>
                <p className="mt-3 font-sans text-base leading-relaxed text-[#F5EFE5]/90">
                  {project.description}
                </p>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#A99A8B]">
                  {project.architectureNote}
                </p>
              </div>

              <div>
                <h3 className="font-display text-[10px] tracking-[0.26em] text-[#C9A66B] uppercase">
                  Architectural Highlights
                </h3>
                <ul className="mt-3 space-y-2.5 border-l border-[#C9A66B]/35 pl-4">
                  {project.details.map((d) => (
                    <li key={d} className="text-sm leading-relaxed text-[#F5EFE5]/80">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-[10px] tracking-[0.26em] text-[#C9A66B] uppercase">
                  Stack &amp; Domain
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-[#C9A66B]/30 bg-[#3B2922]/65 px-3 py-1.5 font-display text-[10px] tracking-[0.18em] text-[#E8D5B5] uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C9A66B]/22 pt-6">
                <span className="font-display text-[10px] tracking-[0.2em] text-[#A99A8B] uppercase">
                  {project.worldLabel}
                </span>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GITHUB"
                  className="inline-flex items-center gap-2 border border-[#C9A66B] bg-[#3B2922]/85 px-6 py-2.5 font-display text-[10px] tracking-[0.24em] text-[#E8D5B5] uppercase transition-colors hover:bg-[#C9A66B] hover:text-[#211713]"
                >
                  View Repository <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
