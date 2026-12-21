"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem, WorldId } from "@/data/portfolioData";
import { sceneState } from "@/lib/sceneState";

function WorldEmblem({ id, accent }: { id: WorldId; accent: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-24 w-24 transition-transform duration-700 ease-out group-hover:scale-110"
      fill="none"
      aria-hidden="true"
    >
      {id === "veronica" && (
        <>
          <circle cx="60" cy="60" r="44" stroke={accent} strokeWidth="0.8" strokeDasharray="3 4" />
          <ellipse cx="60" cy="60" rx="34" ry="14" stroke="#E8D5B5" strokeWidth="1" transform="rotate(-24 60 60)" />
          <ellipse cx="60" cy="60" rx="34" ry="14" stroke="#BF6035" strokeWidth="0.9" transform="rotate(32 60 60)" />
          <circle cx="60" cy="60" r="10" stroke="#E8D5B5" strokeWidth="1.2" fill="rgba(59,41,34,0.65)" />
        </>
      )}
      {id === "pranora" && (
        <>
          <polygon points="60,16 100,44 84,96 36,96 20,44" stroke={accent} strokeWidth="0.8" />
          <line x1="60" y1="16" x2="60" y2="60" stroke="#E8D5B5" strokeWidth="0.7" />
          <line x1="100" y1="44" x2="60" y2="60" stroke="#E8D5B5" strokeWidth="0.7" />
          <line x1="20" y1="44" x2="60" y2="60" stroke="#E8D5B5" strokeWidth="0.7" />
          <line x1="84" y1="96" x2="60" y2="60" stroke="#BF6035" strokeWidth="0.8" />
          <line x1="36" y1="96" x2="60" y2="60" stroke="#BF6035" strokeWidth="0.8" />
          {[
            [60, 16],
            [100, 44],
            [84, 96],
            [36, 96],
            [20, 44],
            [60, 60],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx === 5 ? 6 : 3.8} fill={idx === 5 ? "#E8D5B5" : accent} />
          ))}
        </>
      )}
      {id === "cybertrace" && (
        <>
          <polygon points="60,14 98,37 98,83 60,106 22,83 22,37" stroke="#BF6035" strokeWidth="1" />
          <polygon points="60,30 84,45 84,75 60,90 36,75 36,45" stroke="#E8D5B5" strokeWidth="0.7" strokeDasharray="2 3" />
          <line x1="22" y1="37" x2="98" y2="83" stroke="#BF6035" strokeWidth="0.6" />
          <line x1="98" y1="37" x2="22" y2="83" stroke="#BF6035" strokeWidth="0.6" />
          <circle cx="60" cy="60" r="8" fill="#BF6035" fillOpacity="0.25" stroke="#E8D5B5" strokeWidth="1.2" />
        </>
      )}
      {id === "tamira" && (
        <>
          <rect x="34" y="16" width="52" height="88" stroke={accent} strokeWidth="1" rx="2" />
          <circle cx="60" cy="60" r="18" stroke="#E8D5B5" strokeWidth="1.1" />
          <circle cx="60" cy="60" r="9" stroke="#C9A66B" strokeWidth="0.8" />
          <line x1="42" y1="28" x2="78" y2="28" stroke="#E8D5B5" strokeWidth="1" />
          <line x1="46" y1="35" x2="74" y2="35" stroke="#C9A66B" strokeWidth="0.8" />
          <line x1="42" y1="88" x2="78" y2="88" stroke="#E8D5B5" strokeWidth="1" />
          <line x1="46" y1="95" x2="74" y2="95" stroke="#C9A66B" strokeWidth="0.8" />
        </>
      )}
      {id === "cosmos" && (
        <>
          <circle cx="60" cy="60" r="18" fill="rgba(201,166,107,0.22)" stroke="#E8D5B5" strokeWidth="1.2" />
          <ellipse cx="60" cy="60" rx="46" ry="15" stroke="#C9A66B" strokeWidth="1" transform="rotate(-18 60 60)" />
          <ellipse cx="60" cy="60" rx="34" ry="9" stroke="#BF6035" strokeWidth="0.7" strokeDasharray="3 4" transform="rotate(-18 60 60)" />
          <circle cx="96" cy="48" r="3" fill="#E8D5B5" />
          <circle cx="28" cy="34" r="1.8" fill="#E8D5B5" />
          <circle cx="88" cy="88" r="1.6" fill="#C9A66B" />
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
  const cardRef = useRef<HTMLButtonElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const smoothX = useSpring(px, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(py, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [6.5, -6.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-7.5, 7.5]);
  const glowBg = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) =>
      `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(232, 213, 181, 0.14), rgba(191, 96, 53, 0.04) 40%, transparent 72%)`
  );

  const disableTilt = reducedMotion || isTouch;

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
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
      <motion.button
        ref={cardRef}
        type="button"
        onClick={() => onOpen(project)}
        onPointerEnter={handleEnter}
        onFocus={handleEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        data-cursor="ENTER"
        style={
          disableTilt
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        aria-label={`Inspect ${project.name} — ${project.subtitle}`}
        className={`group relative flex w-full flex-col justify-between overflow-hidden border p-7 text-left transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D5B5] md:p-9 ${
          isActive
            ? "border-[#E8D5B5]/55 bg-[#2A1D18]/85 shadow-[0_28px_70px_rgba(12,8,6,0.7)]"
            : "border-[#C9A66B]/22 bg-[#211713]/75 hover:border-[#C9A66B]/55"
        }`}
      >
        {/* Dynamic specular spotlight tracking pointer */}
        {!disableTilt && (
          <motion.div
            aria-hidden="true"
            style={{ background: glowBg }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Active corner hairlines */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t transition-colors duration-500 ${
            isActive ? "border-[#E8D5B5]" : "border-[#C9A66B]/30 group-hover:border-[#E8D5B5]"
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r transition-colors duration-500 ${
            isActive ? "border-[#E8D5B5]" : "border-[#C9A66B]/30 group-hover:border-[#E8D5B5]"
          }`}
        />

        {/* Top Row: Index, Coordinates & Emblem */}
        <div
          style={disableTilt ? undefined : { transform: "translateZ(26px)" }}
          className="relative flex w-full items-start justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-3 font-display text-[10px] tracking-[0.28em] text-[#C9A66B] uppercase">
              <span>{project.index}</span>
              <span className="h-px w-6 bg-[#C9A66B]/40" />
              <span>{project.category}</span>
            </div>
            <p className="mt-2 font-display text-[9px] tracking-[0.22em] text-[#A99A8B]/80 uppercase">
              {project.coordinates}
            </p>
          </div>
          <WorldEmblem id={project.id} accent={project.accentHex} />
        </div>

        {/* Middle Row: Elevated Title & Subtitle */}
        <div
          style={disableTilt ? undefined : { transform: "translateZ(38px)" }}
          className="relative mt-6"
        >
          <h3 className="font-serif text-3xl font-light tracking-[0.01em] text-[#E8D5B5] transition-colors group-hover:text-[#F5EFE5] md:text-4xl">
            {project.name}
          </h3>
          <p className="mt-2 font-display text-[11px] tracking-[0.18em] text-[#BF6035] uppercase">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-[#F5EFE5]/78">
            {project.description}
          </p>
        </div>

        {/* Bottom Row: Tech chips & enter trigger */}
        <div
          style={disableTilt ? undefined : { transform: "translateZ(22px)" }}
          className="relative mt-8 flex w-full flex-wrap items-center justify-between gap-4 border-t border-[#C9A66B]/18 pt-5"
        >
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="border border-[#C9A66B]/25 bg-[#3B2922]/55 px-2.5 py-1 font-display text-[9px] tracking-[0.16em] text-[#E8D5B5] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.24em] text-[#E8D5B5] uppercase transition-colors group-hover:text-[#BF6035]">
            Open Dossier
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </motion.button>
    </div>
  );
}
