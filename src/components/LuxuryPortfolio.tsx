"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import {
  EXPERIENCE,
  HONORS,
  PORTFOLIO_LINKS,
  PROJECTS,
  type ProjectItem,
  type WorldId,
} from "@/data/portfolioData";
import { useExperiencePrefs } from "@/hooks/useExperiencePrefs";
import { sceneState } from "@/lib/sceneState";
import Navigation from "./Navigation";
import MagneticCursor from "./MagneticCursor";
import MagneticElement from "./MagneticElement";
import ChapterRail from "./ChapterRail";
import PortraitReveal from "./PortraitReveal";
import ProjectCard3D from "./ProjectCard3D";
import ProjectModal from "./ProjectModal";
import ContactMessageBox from "./ContactMessageBox";
import ResumeModal from "./ResumeModal";

const ExperienceStage = dynamic(() => import("./three/ExperienceStage"), {
  ssr: false,
});

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LuxuryPortfolio() {
  const prefs = useExperiencePrefs();
  const containerRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const worldsSectionRef = useRef<HTMLElement>(null);
  const experienceSectionRef = useRef<HTMLDivElement>(null);
  const honorsSectionRef = useRef<HTMLDivElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);

  const [activeWorld, setActiveWorld] = useState<WorldId>("veronica");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const activeWorldMeta =
    PROJECTS.find((p) => p.id === activeWorld) ?? PROJECTS[0];

  // Opening Sequence & Scroll-Controlled Master Choreography
  useEffect(() => {
    if (!prefs.mounted) return;

    if (prefs.reducedMotion) {
      sceneState.introProgress = 1;
      sceneState.introComplete = true;
      setIntroDone(true);
    }

    const ctx = gsap.context(() => {
      // 1. CINEMATIC OPENING SEQUENCE
      if (!prefs.reducedMotion) {
        sceneState.introProgress = 0;
        const introProxy = { p: 0 };

        const introTl = gsap.timeline({
          onComplete: () => {
            sceneState.introComplete = true;
            setIntroDone(true);
          },
        });

        introTl
          .to(introProxy, {
            p: 1,
            duration: 2.0,
            ease: "power3.inOut",
            onUpdate: () => {
              sceneState.introProgress = introProxy.p;
            },
          })
          .fromTo(
            ".hero-veil",
            { opacity: 0.92 },
            { opacity: 0, duration: 1.15, ease: "power2.out" },
            0.25
          )
          .fromTo(
            ".hero-kicker",
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
            0.55
          )
          .fromTo(
            ".hero-line",
            { yPercent: 108, skewY: 2.5, opacity: 0 },
            {
              yPercent: 0,
              skewY: 0,
              opacity: 1,
              duration: 1.15,
              stagger: 0.13,
              ease: "power4.out",
            },
            0.65
          )
          .fromTo(
            ".hero-rule-line",
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 1.0, ease: "power3.inOut" },
            1.0
          )
          .fromTo(
            ".hero-cta",
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power3.out" },
            1.15
          );
      }

      // 2. HERO SCROLL TRANSITION & LAYERED PARALLAX
      if (heroSectionRef.current) {
        ScrollTrigger.create({
          trigger: heroSectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            sceneState.heroOut = self.progress;
            if (self.progress < 0.55) {
              sceneState.chapter = "prologue";
            }
          },
        });

        if (!prefs.reducedMotion) {
          gsap.to(".hero-parallax-back", {
            yPercent: -18,
            ease: "none",
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to(".hero-parallax-front", {
            yPercent: -34,
            opacity: 0.15,
            ease: "none",
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }

      // 3. ARCHITECT / PORTRAIT CHAPTER TRACKING
      const architectEl = document.getElementById("architect");
      if (architectEl) {
        ScrollTrigger.create({
          trigger: architectEl,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
          onUpdate: (self) => {
            // Smooth bell-curve in-out so monogram moves gracefully left & returns
            const bell = Math.sin(self.progress * Math.PI);
            sceneState.portraitIn = bell;
            if (self.isActive) {
              sceneState.chapter = "architect";
            }
          },
        });
      }

      // 4. PROJECT WORLDS CHAPTER & ACTIVE SCULPTURE MORPHING
      if (worldsSectionRef.current) {
        ScrollTrigger.create({
          trigger: worldsSectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
          scrub: true,
          onUpdate: (self) => {
            sceneState.worldsIn = Math.sin(Math.min(1, self.progress) * Math.PI);
            sceneState.worldsProgress = self.progress;
            if (self.isActive) {
              sceneState.chapter = "worlds";
            }
          },
          onLeave: () => {
            sceneState.worldsIn = 0;
          },
          onLeaveBack: () => {
            sceneState.worldsIn = 0;
          },
        });

        gsap.utils.toArray<HTMLElement>(".world-card-slot").forEach((slot) => {
          const worldId = slot.dataset.world as WorldId | undefined;
          if (!worldId) return;

          ScrollTrigger.create({
            trigger: slot,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => {
              sceneState.activeWorld = worldId;
              setActiveWorld(worldId);
            },
            onEnterBack: () => {
              sceneState.activeWorld = worldId;
              setActiveWorld(worldId);
            },
          });
        });
      }

      // 5. EXPERIENCE & HONORS ARCHITECTURAL HAIRLINES
      if (experienceSectionRef.current) {
        ScrollTrigger.create({
          trigger: experienceSectionRef.current,
          start: "top 62%",
          end: "bottom 35%",
          onEnter: () => {
            sceneState.chapter = "trajectory";
          },
          onEnterBack: () => {
            sceneState.chapter = "trajectory";
          },
        });
      }

      if (honorsSectionRef.current) {
        ScrollTrigger.create({
          trigger: honorsSectionRef.current,
          start: "top 62%",
          end: "bottom 35%",
          onEnter: () => {
            sceneState.chapter = "recognition";
          },
          onEnterBack: () => {
            sceneState.chapter = "recognition";
          },
        });
      }

      if (!prefs.reducedMotion) {
        gsap.utils.toArray<HTMLElement>(".ledger-rule").forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: rule,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      }

      // 6. CONTACT FINALE — MONOGRAM RE-EMERGENCE
      if (contactSectionRef.current) {
        ScrollTrigger.create({
          trigger: contactSectionRef.current,
          start: "top 85%",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            sceneState.contactIn = self.progress;
            if (self.progress > 0.25) {
              sceneState.chapter = "dialogue";
            }
          },
          onLeaveBack: () => {
            sceneState.contactIn = 0;
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefs.mounted, prefs.reducedMotion]);

  const selectWorld = (id: WorldId) => {
    setActiveWorld(id);
    sceneState.activeWorld = id;
  };

  const cursorEnabled = prefs.mounted && !prefs.isTouch && !prefs.reducedMotion;

  return (
    <div
      ref={containerRef}
      id="top"
      className={`film-grain relative min-h-screen bg-[#211713] text-[#F5EFE5] ${
        cursorEnabled ? "custom-cursor-active" : ""
      }`}
    >
      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-[#E8D5B5] focus:bg-[#211713] focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:tracking-[0.2em] focus:text-[#E8D5B5] focus:uppercase"
      >
        Skip to content
      </a>

      {/* Unified 3D Experience Stage (RK Monogram, Volumetric Lights, Particles, World Sculptures) */}
      {prefs.mounted && (
        <ExperienceStage
          isMobile={prefs.isMobile}
          reducedMotion={prefs.reducedMotion}
          webglSupported={prefs.webglSupported}
        />
      )}

      {/* Custom Magnetic Cursor */}
      <MagneticCursor enabled={cursorEnabled} />

      {/* Header Navigation & Right-Hand Chapter Rail */}
      <Navigation
        reducedMotion={prefs.reducedMotion}
        isTouch={prefs.isTouch}
        onOpenResume={() => setResumeOpen(true)}
      />
      <ChapterRail />

      {/* Opening Dark Espresso Veil (dissolves smoothly into 3D stage) */}
      {!introDone && !prefs.reducedMotion && (
        <div
          aria-hidden="true"
          className="hero-veil pointer-events-none fixed inset-0 z-30 bg-[#211713]"
        />
      )}

      <main id="main-content" className="relative z-10">
        {/* ================================================================
            ACT I — PROLOGUE / CINEMATIC HERO
        ================================================================ */}
        <section
          ref={heroSectionRef}
          aria-labelledby="hero-heading"
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16"
        >
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <div className="hero-parallax-back">
              <div className="reveal-mask">
                <p className="hero-kicker font-display text-[11px] tracking-[0.42em] text-[#C9A66B] uppercase">
                  I · AI &amp; ML Researcher · Systems Architect
                </p>
              </div>
            </div>

            <div className="hero-parallax-front mt-6 w-full">
              <h1
                id="hero-heading"
                className="font-serif text-5xl leading-[0.98] font-light tracking-[-0.015em] text-[#F5EFE5] sm:text-7xl md:text-8xl lg:text-[7.25rem]"
              >
                <span className="reveal-mask block">
                  <span className="hero-line block text-[#E8D5B5]">
                    RK PRANAV
                  </span>
                </span>
                <span className="reveal-mask mt-2 block">
                  <span className="hero-line block italic text-[#F5EFE5]">
                    ENGINEERING
                  </span>
                </span>
                <span className="reveal-mask block">
                  <span className="hero-line block">
                    THE <span className="text-[#E8D5B5]">UNKNOWN.</span>
                  </span>
                </span>
              </h1>

              <div className="hero-rule-line mx-auto my-8 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[#C9A66B]/80 to-transparent" />

              <p className="hero-cta mx-auto max-w-xl font-sans text-sm leading-relaxed text-[#A99A8B] md:text-base">
                Designing autonomous assistants, neural orchestration architectures,
                and celestial intelligence systems with quiet precision.
              </p>

              <div className="hero-cta mt-10 flex flex-wrap items-center justify-center gap-4">
                <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch}>
                  <a
                    href="#worlds"
                    data-cursor="EXPLORE"
                    className="inline-flex items-center gap-2.5 border border-[#C9A66B] bg-[#3B2922]/85 px-7 py-3.5 font-display text-[11px] tracking-[0.24em] text-[#E8D5B5] uppercase shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#C9A66B] hover:text-[#211713] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D5B5]"
                  >
                    Explore Project Worlds
                  </a>
                </MagneticElement>
                <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch}>
                  <a
                    href="#architect"
                    data-cursor="ARCHITECT"
                    className="inline-flex items-center gap-2 border border-[#A99A8B]/40 bg-[#211713]/60 px-7 py-3.5 font-display text-[11px] tracking-[0.24em] text-[#F5EFE5] uppercase backdrop-blur-sm transition-colors hover:border-[#E8D5B5] hover:text-[#E8D5B5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D5B5]"
                  >
                    Meet The Architect
                  </a>
                </MagneticElement>
              </div>
            </div>
          </div>

          {/* Scroll Telemetry Cue */}
          <a
            href="#architect"
            aria-label="Scroll to The Architect section"
            className="hero-cta absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#A99A8B] transition-colors hover:text-[#E8D5B5]"
          >
            <span className="font-display text-[9px] tracking-[0.34em] uppercase">
              Scroll to Descend
            </span>
            <motion.span
              animate={prefs.reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#C9A66B]" />
            </motion.span>
          </a>
        </section>

        <div className="gold-rule mx-auto max-w-6xl" />

        {/* ================================================================
            ACT II — THE ARCHITECT (CINEMATIC PORTRAIT REVEAL)
        ================================================================ */}
        <PortraitReveal
          reducedMotion={prefs.reducedMotion}
          onOpenResume={() => setResumeOpen(true)}
        />

        <div className="gold-rule mx-auto max-w-6xl" />

        {/* ================================================================
            ACT III — CINEMATIC PROJECT WORLDS
        ================================================================ */}
        <section
          ref={worldsSectionRef}
          id="worlds"
          aria-labelledby="worlds-heading"
          className="relative mx-auto max-w-7xl px-6 py-28 md:px-12 md:py-36"
        >
          <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-display text-[11px] tracking-[0.34em] text-[#BF6035] uppercase">
                III. Selected Works
              </p>
              <h2
                id="worlds-heading"
                className="mt-3 font-serif text-4xl font-light text-[#F5EFE5] sm:text-5xl md:text-6xl"
              >
                Cinematic{" "}
                <span className="italic text-[#E8D5B5]">Project Worlds</span>
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-[#A99A8B]">
              Scroll or select any system to evolve the live 3D sculpture and
              ambient illumination. Open any dossier to inspect its architecture.
            </p>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: 3D Depth-Tilt Interactive Project Cards */}
            <div className="space-y-10 lg:col-span-7">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  data-world={project.id}
                  className="world-card-slot"
                >
                  <ProjectCard3D
                    project={project}
                    isActive={activeWorld === project.id}
                    onActivate={selectWorld}
                    onOpen={setSelectedProject}
                    reducedMotion={prefs.reducedMotion}
                    isTouch={prefs.isTouch}
                  />
                </div>
              ))}
            </div>

            {/* Right Column: Sticky Live 3D Sculpture Observation Reticle */}
            <aside
              aria-label="Active 3D World Telemetry"
              className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block"
            >
              <div className="relative flex min-h-[520px] flex-col justify-between border border-[#C9A66B]/28 bg-[#211713]/25 p-7 backdrop-blur-[2px]">
                {/* Precision corner brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-px -top-px h-6 w-6 border-l border-t border-[#E8D5B5]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-px -top-px h-6 w-6 border-r border-t border-[#E8D5B5]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -left-px h-6 w-6 border-b border-l border-[#E8D5B5]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 border-b border-r border-[#E8D5B5]"
                />

                {/* Top Telemetry */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.28em] text-[#C9A66B] uppercase">
                      <Sparkles className="h-3 w-3 text-[#BF6035]" />
                      Live 3D Stage · Scene {activeWorldMeta.index}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl font-light text-[#E8D5B5]">
                      {activeWorldMeta.name}
                    </h3>
                    <p className="mt-1 font-display text-[10px] tracking-[0.2em] text-[#A99A8B] uppercase">
                      {activeWorldMeta.worldLabel}
                    </p>
                  </div>

                  <span className="font-display text-[10px] tracking-[0.2em] text-[#BF6035]">
                    {activeWorldMeta.roman} / V
                  </span>
                </div>

                {/* Open Center Reticle framing the live Three.js sculpture behind */}
                <div className="my-8 flex flex-1 items-center justify-center">
                  <div className="relative h-56 w-56 rounded-full border border-dashed border-[#C9A66B]/25">
                    <div className="absolute inset-5 rounded-full border border-[#E8D5B5]/12" />
                    <span className="sr-only">
                      3D sculptural representation of {activeWorldMeta.name}
                    </span>
                  </div>
                </div>

                {/* Quick World Selector & Action */}
                <div className="space-y-4 border-t border-[#C9A66B]/20 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECTS.map((item) => {
                      const selected = item.id === activeWorld;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectWorld(item.id)}
                          className={`border px-2.5 py-1 font-display text-[9px] tracking-[0.2em] uppercase transition-colors ${
                            selected
                              ? "border-[#E8D5B5] bg-[#C9A66B] text-[#211713]"
                              : "border-[#C9A66B]/25 bg-[#211713]/70 text-[#A99A8B] hover:border-[#C9A66B]/60 hover:text-[#E8D5B5]"
                          }`}
                        >
                          {item.index} · {item.name.split(" ")[0]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-display text-[10px] tracking-[0.2em] text-[#A99A8B]">
                      {activeWorldMeta.coordinates}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeWorldMeta)}
                      data-cursor="DOSSIER"
                      className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.22em] text-[#E8D5B5] uppercase transition-colors hover:text-[#BF6035]"
                    >
                      Inspect Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <div className="gold-rule mx-auto max-w-6xl" />

        {/* ================================================================
            ACT IV & V — APPLIED TRAJECTORY & GLOBAL RECOGNITION
        ================================================================ */}
        <section className="mx-auto grid max-w-7xl gap-20 px-6 py-28 md:grid-cols-2 md:px-12 md:py-36">
          <div ref={experienceSectionRef} id="experience">
            <p className="font-display text-[11px] tracking-[0.34em] text-[#C9A66B] uppercase">
              IV. Trajectory
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F5EFE5] md:text-5xl">
              Applied <span className="italic text-[#E8D5B5]">Engineering</span>
            </h2>

            <div className="mt-12 space-y-10">
              {EXPERIENCE.map((item) => (
                <motion.article
                  key={item.org}
                  whileHover={prefs.reducedMotion ? undefined : { x: 6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className="group relative pt-6"
                >
                  <div className="ledger-rule mb-6 h-px w-full origin-left bg-gradient-to-r from-[#C9A66B]/60 via-[#E8D5B5]/20 to-transparent" />
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-xs tracking-[0.18em] text-[#E8D5B5] uppercase">
                      {item.index} · {item.role}
                    </span>
                    <span className="font-display text-xs tracking-[0.2em] text-[#BF6035]">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-light text-[#F5EFE5] transition-colors group-hover:text-[#E8D5B5]">
                    {item.org}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#A99A8B]">
                    {item.detail}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          <div ref={honorsSectionRef} id="honors">
            <p className="font-display text-[11px] tracking-[0.34em] text-[#C9A66B] uppercase">
              V. Recognition
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F5EFE5] md:text-5xl">
              Global <span className="italic text-[#E8D5B5]">Honors</span>
            </h2>

            <div className="mt-12 space-y-10">
              {HONORS.map((honor) => (
                <motion.article
                  key={honor.title}
                  whileHover={prefs.reducedMotion ? undefined : { x: 6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className="group relative pt-6"
                >
                  <div className="ledger-rule mb-6 h-px w-full origin-left bg-gradient-to-r from-[#C9A66B]/60 via-[#E8D5B5]/20 to-transparent" />
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-light text-[#E8D5B5] transition-colors group-hover:text-[#F5EFE5]">
                      {honor.title}
                    </h3>
                    <span className="shrink-0 font-display text-xs tracking-[0.2em] text-[#BF6035]">
                      {honor.year}
                    </span>
                  </div>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#A99A8B]">
                    {honor.detail}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            ACT VI — DIALOGUE / FINALE
        ================================================================ */}
        <footer
          ref={contactSectionRef}
          id="contact"
          className="relative border-t border-[#C9A66B]/25 bg-gradient-to-b from-[#211713]/40 to-[#18100D]/90 py-28 backdrop-blur-[2px] md:py-36"
        >
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="font-display text-[11px] tracking-[0.36em] text-[#C9A66B] uppercase">
              VI · Initiate Dialogue
            </p>
            <h2 className="mt-5 font-serif text-4xl font-light text-[#F5EFE5] sm:text-6xl md:text-7xl">
              Let&apos;s build what{" "}
              <span className="italic text-[#E8D5B5]">comes next.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg font-sans text-sm leading-relaxed text-[#A99A8B]">
              Open to research collaborations, autonomous AI architecture, and
              ambitious systems engineering conversations.
            </p>

            <ContactMessageBox
              reducedMotion={prefs.reducedMotion}
              isTouch={prefs.isTouch}
            />

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch}>
                <a
                  href={PORTFOLIO_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GITHUB"
                  className="inline-flex items-center gap-2 border border-[#C9A66B]/45 bg-[#3B2922]/60 px-6 py-3 font-display text-[11px] tracking-[0.22em] text-[#E8D5B5] uppercase transition-colors hover:border-[#E8D5B5] hover:bg-[#C9A66B] hover:text-[#211713]"
                >
                  github.com/sirpranav08
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MagneticElement>

              <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch}>
                <a
                  href={PORTFOLIO_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LINKEDIN"
                  className="inline-flex items-center gap-2 border border-[#C9A66B]/45 bg-[#211713]/70 px-6 py-3 font-display text-[11px] tracking-[0.22em] text-[#F5EFE5] uppercase transition-colors hover:border-[#E8D5B5] hover:text-[#E8D5B5]"
                >
                  linkedin.com/in/rk-pranav
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MagneticElement>

              <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch}>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  data-cursor="RESUME"
                  className="inline-flex items-center gap-2 border border-[#C9A66B] bg-[#3B2922]/75 px-6 py-3 font-display text-[11px] tracking-[0.22em] text-[#E8D5B5] uppercase transition-colors hover:bg-[#C9A66B] hover:text-[#211713]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Create Resume
                </button>
              </MagneticElement>

              <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch}>
                <a
                  href={PORTFOLIO_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="WEB"
                  className="inline-flex items-center gap-2 border border-[#A99A8B]/30 px-6 py-3 font-display text-[11px] tracking-[0.22em] text-[#A99A8B] uppercase transition-colors hover:border-[#E8D5B5] hover:text-[#E8D5B5]"
                >
                  pranavrk.netlify.app
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MagneticElement>
            </div>

            <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#C9A66B]/18 pt-8 font-display text-[10px] tracking-[0.24em] text-[#A99A8B] uppercase sm:flex-row">
              <span>© {new Date().getFullYear()} RK PRANAV — All Rights Reserved</span>
              <span className="text-[#C9A66B]/80">
                Mocha · Espresso · Champagne Gold
              </span>
            </div>
          </div>
        </footer>
      </main>

      {/* Case-Study Dossier Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        reducedMotion={prefs.reducedMotion}
      />

      {/* Interactive Resume Builder & Exporter */}
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        reducedMotion={prefs.reducedMotion}
      />
    </div>
  );
}
