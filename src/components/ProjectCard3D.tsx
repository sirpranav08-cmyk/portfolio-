"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { ProjectItem, WorldId } from "@/data/portfolioData";
import { sceneState } from "@/lib/sceneState";

function WorldEmblem({ id }: { id: WorldId }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-20 w-20 shrink-0 transition-transform duration-500 ease-out group-hover:scale-105 sm:h-24 sm:w-24"
      fill="none"
      aria-hidden="true"
    >
      {id === "veronica" && (
        <>
          <circle cx="60" cy="60" r="44" stroke="#2563EB" strokeWidth="0.9" strokeDasharray="3 4" />
          <ellipse cx="60" cy="60" rx="34" ry="14" stroke="#60A5FA" strokeWidth="1" transform="rotate(-24 60 60)" />
          <ellipse cx="60" cy="60" rx="34" ry="14" stroke="#E11D48" strokeWidth="0.9" transform="rotate(32 60 60)" />
          <circle cx="60" cy="60" r="10" stroke="#F1F5F9" strokeWidth="1.2" fill="rgba(21,25,35,0.85)" />
        </>
      )}
      {id === "pranora" && (
        <>
          <polygon points="60,16 100,44 84,96 36,96 20,44" stroke="#2563EB" strokeWidth="0.9" />
          <line x1="60" y1="16" x2="60" y2="60" stroke="#60A5FA" strokeWidth="0.8" />
          <line x1="100" y1="44" x2="60" y2="60" stroke="#60A5FA" strokeWidth="0.8" />
          <line x1="20" y1="44" x2="60" y2="60" stroke="#60A5FA" strokeWidth="0.8" />
          <line x1="84" y1="96" x2="60" y2="60" stroke="#E11D48" strokeWidth="0.8" />
          <line x1="36" y1="96" x2="60" y2="60" stroke="#E11D48" strokeWidth="0.8" />
          {[
            [60, 16],
            [100, 44],
            [84, 96],
            [36, 96],
            [20, 44],
            [60, 60],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx === 5 ? 6 : 3.6} fill={idx === 5 ? "#F1F5F9" : idx % 2 === 0 ? "#60A5FA" : "#E11D48"} />
          ))}
        </>
      )}
      {id === "cybertrace" && (
        <>
          <polygon points="60,14 98,37 98,83 60,106 22,83 22,37" stroke="#E11D48" strokeWidth="1" />
          <polygon points="60,30 84,45 84,75 60,90 36,75 36,45" stroke="#60A5FA" strokeWidth="0.8" strokeDasharray="2 3" />
          <line x1="22" y1="37" x2="98" y2="83" stroke="#2563EB" strokeWidth="0.7" />
          <line x1="98" y1="37" x2="22" y2="83" stroke="#2563EB" strokeWidth="0.7" />
          <circle cx="60" cy="60" r="8" fill="#E11D48" fillOpacity="0.22" stroke="#F1F5F9" strokeWidth="1.2" />
        </>
      )}
      {id === "tamira" && (
        <>
          <rect x="34" y="16" width="52" height="88" stroke="#2563EB" strokeWidth="1" rx="2" />
          <circle cx="60" cy="60" r="18" stroke="#60A5FA" strokeWidth="1.1" />
          <circle cx="60" cy="60" r="9" stroke="#E11D48" strokeWidth="0.9" />
          <line x1="42" y1="28" x2="78" y2="28" stroke="#F1F5F9" strokeWidth="1" />
          <line x1="46" y1="35" x2="74" y2="35" stroke="#60A5FA" strokeWidth="0.8" />
          <line x1="42" y1="88" x2="78" y2="88" stroke="#F1F5F9" strokeWidth="1" />
          <line x1="46" y1="95" x2="74" y2="95" stroke="#60A5FA" strokeWidth="0.8" />
        </>
      )}
      {id === "tamizh-maruthuvam" && (
        <>
          <circle cx="60" cy="60" r="40" stroke="#2563EB" strokeWidth="0.9" />
          <circle cx="48" cy="60" r="22" stroke="#60A5FA" strokeWidth="0.9" />
          <circle cx="72" cy="60" r="22" stroke="#E11D48" strokeWidth="0.9" />
          <circle cx="60" cy="60" r="5" fill="#F1F5F9" />
        </>
      )}
      {id === "cosmos" && (
        <>
          <circle cx="60" cy="60" r="18" fill="rgba(37,99,235,0.22)" stroke="#60A5FA" strokeWidth="1.2" />
          <ellipse cx="60" cy="60" rx="46" ry="15" stroke="#2563EB" strokeWidth="1" transform="rotate(-18 60 60)" />
          <ellipse cx="60" cy="60" rx="34" ry="9" stroke="#E11D48" strokeWidth="0.8" strokeDasharray="3 4" transform="rotate(-18 60 60)" />
          <circle cx="96" cy="48" r="3" fill="#F1F5F9" />
          <circle cx="28" cy="34" r="1.8" fill="#60A5FA" />
          <circle cx="88" cy="88" r="1.8" fill="#E11D48" />
        </>
      )}
    </svg>
  );
}

interface ProjectCard3DProps {
  project: ProjectItem;
  isActive: boolean;
  onActivate: (id: WorldId) => void;
  onOpen: (project: ProjectItem) => void;
  reducedMotion: boolean;
  isTouch: boolean;
}

export default function ProjectCard3D({
  project,
  isActive,
  onActivate,
  onOpen,
  reducedMotion,
  isTouch,
}: ProjectCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const smoothX = useSpring(px, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(py, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5.5, 5.5]);
  const glowBg = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) =>
      `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(37, 99, 235, 0.14), rgba(225, 29, 72, 0.05) 45%, transparent 72%)`
  );

  const disableTilt = reducedMotion || isTouch;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disableTilt || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleEnter = () => {
    onActivate(project.id);
    sceneState.activeWorld = project.id;
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={cardRef}
        onPointerEnter={handleEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          disableTilt
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={`group relative flex w-full flex-col justify-between overflow-hidden border p-6 text-left transition-colors duration-500 md:p-8 ${
          isActive
            ? "border-[#2563EB]/70 bg-[#151923]/92 shadow-[0_28px_70px_rgba(0,0,0,0.75)]"
            : "border-[#1C2230] bg-[#08090D]/88 hover:border-[#2563EB]/50"
        }`}
      >
        {!disableTilt && (
          <motion.div
            aria-hidden="true"
            style={{ background: glowBg }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t transition-colors duration-500 ${
            isActive ? "border-[#60A5FA]" : "border-[#2563EB]/40 group-hover:border-[#60A5FA]"
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r transition-colors duration-500 ${
            isActive ? "border-[#E11D48]" : "border-[#1C2230] group-hover:border-[#E11D48]"
          }`}
        />

        {/* Top Row: Index, Category, Status & Emblem */}
        <div
          style={disableTilt ? undefined : { transform: "translateZ(20px)" }}
          className="relative flex w-full items-start justify-between gap-4"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
              <span>{project.index}</span>
              <span className="h-px w-5 bg-[#2563EB]/50" />
              <span>{project.category}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="border border-[#E11D48]/45 bg-[#E11D48]/10 px-2 py-0.5 font-display text-[9px] tracking-[0.16em] text-[#F1F5F9] uppercase">
                {project.status}
              </span>
              <span className="font-display text-[9px] tracking-[0.18em] text-[#9299A8] uppercase">
                {project.coordinates}
              </span>
            </div>
          </div>
          <WorldEmblem id={project.id} />
        </div>

        {/* Middle Row: Title, Subtitle & Short Intro */}
        <div
          style={disableTilt ? undefined : { transform: "translateZ(30px)" }}
          className="relative mt-5"
        >
          <h3 className="font-serif text-3xl font-light tracking-[0.01em] text-[#F1F5F9] transition-colors group-hover:text-[#60A5FA] md:text-4xl">
            {project.name}
          </h3>
          <p className="mt-1.5 font-display text-[11px] tracking-[0.14em] text-[#60A5FA] uppercase">
            {project.subtitle}
          </p>
          <p className="mt-3.5 max-w-xl font-sans text-sm leading-relaxed text-[#9299A8]">
            {project.shortIntro}
          </p>
        </div>

        {/* Implemented Tech & Actions */}
        <div
          style={disableTilt ? undefined : { transform: "translateZ(18px)" }}
          className="relative mt-6 flex w-full flex-col gap-4 border-t border-[#1C2230] pt-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="border border-[#2563EB]/25 bg-[#08090D]/90 px-2.5 py-1 font-display text-[9px] tracking-[0.14em] text-[#F1F5F9]/85 uppercase"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-1.5 border border-[#1C2230] bg-[#151923] px-3.5 py-2 font-display text-[10px] tracking-[0.18em] text-[#F1F5F9] uppercase transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              Quick Dossier
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 border border-[#2563EB] bg-[#2563EB]/18 px-3.5 py-2 font-display text-[10px] tracking-[0.18em] text-[#60A5FA] uppercase transition-colors hover:bg-[#2563EB] hover:text-[#F1F5F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Case Study
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
