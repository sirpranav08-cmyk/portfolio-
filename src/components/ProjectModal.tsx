"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowUpRight, BookOpen, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolioData";
import { sceneState } from "@/lib/sceneState";
import ArchitectureDiagram from "./ArchitectureDiagram";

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
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="absolute inset-0 bg-[#040508]/84 backdrop-blur-md"
          />

          <motion.div
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#2563EB]/45 bg-[#08090D] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.9)] md:p-10"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-6 border-b border-[#1C2230] pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-[10px] tracking-[0.28em] text-[#60A5FA] uppercase">
                    Project {project.index} · {project.category}
                  </span>
                  <span className="border border-[#E11D48]/45 bg-[#E11D48]/12 px-2 py-0.5 font-display text-[9px] tracking-[0.18em] text-[#F1F5F9] uppercase">
                    {project.status}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-3 font-serif text-4xl font-light text-[#F1F5F9] md:text-5xl"
                >
                  {project.name}
                </h2>
                <p className="mt-2 font-display text-xs tracking-[0.16em] text-[#60A5FA] uppercase">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#1C2230] bg-[#151923] text-[#F1F5F9] transition-colors hover:border-[#E11D48] hover:text-[#E11D48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-7 space-y-7">
              {project.disclaimer && (
                <div className="flex items-start gap-3 border border-[#E11D48]/45 bg-[#E11D48]/10 p-4 text-xs leading-relaxed text-[#F1F5F9]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                  <span>{project.disclaimer}</span>
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <div className="border border-[#1C2230] bg-[#151923]/65 p-5">
                  <h3 className="font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                    Problem Statement
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F1F5F9]/88">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="border border-[#1C2230] bg-[#151923]/65 p-5">
                  <h3 className="font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                    Proposed Solution
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F1F5F9]/88">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              <ArchitectureDiagram
                projectId={project.id}
                nodes={project.architectureNodes}
                flows={project.architectureFlows}
              />

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                    Implemented &amp; Core Capabilities
                  </h3>
                  <ul className="mt-3 space-y-2 border-l border-[#2563EB]/50 pl-4 text-sm text-[#F1F5F9]/85">
                    {project.keyFeatures.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-[10px] tracking-[0.22em] text-[#E11D48] uppercase">
                    Planned / In-Progress Roadmap
                  </h3>
                  <ul className="mt-3 space-y-2 border-l border-[#E11D48]/45 pl-4 text-sm text-[#9299A8]">
                    {project.plannedFeatures.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                  Stack &amp; Dependencies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-[#2563EB]/30 bg-[#151923] px-3 py-1 font-display text-[10px] tracking-[0.14em] text-[#F1F5F9] uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1C2230] pt-6">
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 border border-[#2563EB] bg-[#2563EB] px-5 py-2.5 font-display text-[10px] tracking-[0.22em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#1D4ED8]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Open Full Case Study
                </Link>

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#1C2230] bg-[#151923] px-5 py-2.5 font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase transition-colors hover:border-[#60A5FA]"
                  >
                    GitHub Repository <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-display text-[10px] tracking-[0.18em] text-[#9299A8] uppercase">
                    Public Repository Pending Release
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
