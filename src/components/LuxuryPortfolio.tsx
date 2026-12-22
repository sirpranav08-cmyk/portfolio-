"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpen, Cpu, FileText, GitBranch } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ADDITIONAL_PROJECTS,
  HERO_IDENTITY,
  PORTFOLIO_LINKS,
  PROJECTS,
  type ProjectItem,
  type WorldId,
} from "@/data/portfolioData";
import { useExperiencePrefs } from "@/hooks/useExperiencePrefs";
import { sceneState, type ChapterId } from "@/lib/sceneState";
import Navigation from "./Navigation";
import MagneticElement from "./MagneticElement";
import ChapterRail from "./ChapterRail";
import PortraitReveal from "./PortraitReveal";
import ProjectCard3D from "./ProjectCard3D";
import ProjectModal from "./ProjectModal";
import ExperienceTimeline from "./ExperienceTimeline";
import ResearchJournal from "./ResearchJournal";
import CredentialsArchive from "./CredentialsArchive";
import HackathonsArchive from "./HackathonsArchive";
import AchievementsSection from "./AchievementsSection";
import LeadershipSection from "./LeadershipSection";
import ContactMessageBox from "./ContactMessageBox";
import ResumeModal from "./ResumeModal";

const ExperienceStage = dynamic(() => import("./three/ExperienceStage"), {
  ssr: false,
});

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SECTION_CHAPTERS: ChapterId[] = [
  "home",
  "about",
  "projects",
  "experience",
  "research",
  "certifications",
  "hackathons",
  "achievements",
  "leadership",
  "contact",
];

export default function LuxuryPortfolio() {
  const prefs = useExperiencePrefs();
  const containerRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const projectsSectionRef = useRef<HTMLElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);

  const [activeWorld, setActiveWorld] = useState<WorldId>("veronica");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const activeWorldMeta =
    PROJECTS.find((p) => p.id === activeWorld) ?? PROJECTS[0];

  useEffect(() => {
    if (!prefs.mounted) return;

    if (prefs.reducedMotion) {
      sceneState.introProgress = 1;
      sceneState.introComplete = true;
      setIntroDone(true);
    }

    const ctx = gsap.context(() => {
      // 1. Snappy Cinematic Opening Sequence (does not block reading)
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
            duration: 1.35,
            ease: "power3.out",
            onUpdate: () => {
              sceneState.introProgress = introProxy.p;
            },
          })
          .fromTo(
            ".hero-veil",
            { opacity: 0.78 },
            { opacity: 0, duration: 0.65, ease: "power2.out" },
            0.05
          )
          .fromTo(
            ".hero-kicker",
            { yPercent: 90, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
            0.15
          )
          .fromTo(
            ".hero-line",
            { yPercent: 96, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.1,
              ease: "power4.out",
            },
            0.22
          )
          .fromTo(
            ".hero-rule-line",
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 0.7, ease: "power3.inOut" },
            0.45
          )
          .fromTo(
            ".hero-cta",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" },
            0.5
          );
      }

      // 2. Hero Scroll Depth
      if (heroSectionRef.current) {
        ScrollTrigger.create({
          trigger: heroSectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            sceneState.heroOut = self.progress;
          },
        });

        if (!prefs.reducedMotion) {
          gsap.to(".hero-parallax-front", {
            yPercent: -18,
            opacity: 0.25,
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

      // 3. About / Portrait Camera Tracking
      const aboutEl = document.getElementById("about");
      if (aboutEl) {
        ScrollTrigger.create({
          trigger: aboutEl,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
          onUpdate: (self) => {
            sceneState.portraitIn = Math.sin(self.progress * Math.PI);
          },
        });
      }

      // 4. Projects Section & Active 3D Sculpture Tracking
      if (projectsSectionRef.current) {
        ScrollTrigger.create({
          trigger: projectsSectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
          scrub: true,
          onUpdate: (self) => {
            sceneState.worldsIn = Math.sin(Math.min(1, self.progress) * Math.PI);
            sceneState.worldsProgress = self.progress;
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

      // 5. All 10 Section Chapter Indicators
      SECTION_CHAPTERS.forEach((chapterId) => {
        const el = document.getElementById(chapterId);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: () => {
            sceneState.chapter = chapterId;
          },
          onEnterBack: () => {
            sceneState.chapter = chapterId;
          },
        });
      });

      // 6. Contact Finale Monogram Re-emergence
      if (contactSectionRef.current) {
        ScrollTrigger.create({
          trigger: contactSectionRef.current,
          start: "top 85%",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            sceneState.contactIn = self.progress;
          },
          onLeaveBack: () => {
            sceneState.contactIn = 0;
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefs.mounted, prefs.reducedMotion]);

  // Feed normalized pointer directly to 3D Experience Stage (without cursor takeover)
  useEffect(() => {
    if (!prefs.mounted || prefs.isTouch || prefs.reducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [prefs.mounted, prefs.isTouch, prefs.reducedMotion]);

  const selectWorld = (id: WorldId) => {
    setActiveWorld(id);
    sceneState.activeWorld = id;
  };

  return (
    <div
      ref={containerRef}
      id="top"
      className="film-grain relative min-h-screen bg-[#08090D] text-[#F1F5F9]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-[#60A5FA] focus:bg-[#08090D] focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:tracking-[0.2em] focus:text-[#F1F5F9] focus:uppercase"
      >
        Skip to content
      </a>

      {/* Unified 3D Experience Stage */}
      {prefs.mounted && (
        <ExperienceStage
          isMobile={prefs.isMobile}
          reducedMotion={prefs.reducedMotion}
          webglSupported={prefs.webglSupported}
        />
      )}

      <Navigation
        reducedMotion={prefs.reducedMotion}
        isTouch={prefs.isTouch}
        onOpenResume={() => setResumeOpen(true)}
      />
      <ChapterRail />

      {!introDone && !prefs.reducedMotion && (
        <div
          aria-hidden="true"
          className="hero-veil pointer-events-none fixed inset-0 z-30 bg-[#08090D]"
        />
      )}

      <main id="main-content" className="relative z-10">
        {/* ================================================================
            01 · HOME — CINEMATIC INTRODUCTION
        ================================================================ */}
        <section
          ref={heroSectionRef}
          id="home"
          aria-labelledby="hero-heading"
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-20"
        >
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <div className="reveal-mask">
              <p className="hero-kicker font-display text-[11px] tracking-[0.34em] text-[#60A5FA] uppercase">
                {HERO_IDENTITY.name} · {HERO_IDENTITY.tagline}
              </p>
            </div>

            <div className="hero-cta mt-4 flex flex-wrap items-center justify-center gap-2">
              {HERO_IDENTITY.roles.map((role, i) => (
                <span
                  key={role}
                  className={`border px-2.5 py-1 font-display text-[9px] tracking-[0.18em] uppercase ${
                    i === 0
                      ? "border-[#2563EB]/60 bg-[#2563EB]/18 text-[#F1F5F9]"
                      : i === 1
                      ? "border-[#E11D48]/50 bg-[#E11D48]/12 text-[#F1F5F9]"
                      : "border-[#1C2230] bg-[#151923]/80 text-[#9299A8]"
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>

            <div className="hero-parallax-front mt-7 w-full">
              <h1
                id="hero-heading"
                className="font-serif text-5xl leading-[0.95] font-light tracking-[-0.015em] text-[#F1F5F9] sm:text-7xl md:text-8xl lg:text-[7.25rem]"
              >
                <span className="reveal-mask block">
                  <span className="hero-line block italic text-[#F1F5F9]">
                    {HERO_IDENTITY.headlineLine1}
                  </span>
                </span>
                <span className="reveal-mask mt-1 block">
                  <span className="hero-line block text-[#60A5FA]">
                    THE <span className="text-[#F1F5F9]">UNKNOWN</span>
                    <span className="text-[#E11D48]">.</span>
                  </span>
                </span>
              </h1>

              <div className="hero-rule-line mx-auto my-8 h-px w-56 origin-center bg-gradient-to-r from-transparent via-[#2563EB] to-transparent" />

              <p className="hero-cta mx-auto max-w-2xl font-sans text-sm leading-relaxed text-[#9299A8] md:text-base">
                {HERO_IDENTITY.supporting}
              </p>

              <div className="hero-cta mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch} strength={0.18}>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 border border-[#2563EB] bg-[#2563EB] px-6 py-3 font-display text-[10px] tracking-[0.22em] text-[#F1F5F9] uppercase shadow-[0_12px_36px_rgba(37,99,235,0.3)] transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
                  >
                    View My Projects
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </MagneticElement>

                <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch} strength={0.18}>
                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 border border-[#1C2230] bg-[#151923]/85 px-6 py-3 font-display text-[10px] tracking-[0.22em] text-[#F1F5F9] uppercase backdrop-blur-sm transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
                  >
                    Explore My Work
                  </a>
                </MagneticElement>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-[#E11D48]/55 bg-[#E11D48]/10 px-5 py-3 font-display text-[10px] tracking-[0.22em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#E11D48] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
                >
                  Contact Me
                </a>
              </div>

              <div className="hero-cta mt-6 flex flex-wrap items-center justify-center gap-5 font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase">
                <a
                  href={PORTFOLIO_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#60A5FA]"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
                <span aria-hidden="true" className="text-[#1C2230]">|</span>
                <a
                  href={PORTFOLIO_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#60A5FA]"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="hero-cta absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#9299A8] transition-colors hover:text-[#60A5FA]"
          >
            <span className="font-display text-[9px] tracking-[0.3em] uppercase">
              Scroll to Inspect
            </span>
            <motion.span
              animate={prefs.reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#60A5FA]" />
            </motion.span>
          </a>
        </section>

        <div className="blueprint-rule mx-auto max-w-6xl" />

        {/* ================================================================
            02 · ABOUT — ENGINEERING JOURNEY & PORTRAIT
        ================================================================ */}
        <PortraitReveal
          reducedMotion={prefs.reducedMotion}
          onOpenResume={() => setResumeOpen(true)}
        />

        <div className="blueprint-rule mx-auto max-w-6xl" />

        {/* ================================================================
            03 · PROJECTS — FLAGSHIP CASE STUDIES + ADDITIONAL ARCHIVE
        ================================================================ */}
        <section
          ref={projectsSectionRef}
          id="projects"
          aria-labelledby="projects-heading"
          className="relative mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-display text-[11px] tracking-[0.32em] text-[#E11D48] uppercase">
                03 · Flagship Engineering Systems
              </p>
              <h2
                id="projects-heading"
                className="mt-3 font-serif text-4xl font-light text-[#F1F5F9] sm:text-5xl md:text-6xl"
              >
                Showcasing <span className="italic text-[#60A5FA]">the Engineering</span>
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#9299A8]">
              Six flagship systems spanning local AI assistants, experimental PyTorch
              transformers, multi-agent cyber forensics, Tamil heritage &amp; medical
              knowledge engines, and 512×512 FITS sky-motion analysis.
            </p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Editorial Project Cards */}
            <div className="space-y-8 lg:col-span-7">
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

            {/* Right: Sticky Live 3D Telemetry Stage */}
            <aside
              aria-label="Active 3D System Telemetry"
              className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block"
            >
              <div className="relative flex min-h-[520px] flex-col justify-between border border-[#2563EB]/35 bg-[#08090D]/35 p-7 backdrop-blur-[2px]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-px -top-px h-6 w-6 border-l border-t border-[#60A5FA]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-px -top-px h-6 w-6 border-r border-t border-[#E11D48]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -left-px h-6 w-6 border-b border-l border-[#E11D48]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 border-b border-r border-[#60A5FA]"
                />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.26em] text-[#60A5FA] uppercase">
                      <Cpu className="h-3.5 w-3.5 text-[#E11D48]" />
                      3D System Stage · {activeWorldMeta.index}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl font-light text-[#F1F5F9]">
                      {activeWorldMeta.name}
                    </h3>
                    <p className="mt-1 font-display text-[10px] tracking-[0.18em] text-[#9299A8] uppercase">
                      {activeWorldMeta.worldLabel}
                    </p>
                  </div>

                  <span className="font-display text-[10px] tracking-[0.2em] text-[#E11D48]">
                    {activeWorldMeta.roman} / VI
                  </span>
                </div>

                {/* Center Reticle */}
                <div className="my-8 flex flex-1 items-center justify-center">
                  <div className="relative h-56 w-56 rounded-full border border-dashed border-[#2563EB]/35">
                    <div className="absolute inset-5 rounded-full border border-[#60A5FA]/15" />
                    <span className="sr-only">
                      3D sculptural representation of {activeWorldMeta.name}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 border-t border-[#1C2230] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECTS.map((item) => {
                      const selected = item.id === activeWorld;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectWorld(item.id)}
                          className={`border px-2.5 py-1 font-display text-[9px] tracking-[0.16em] uppercase transition-colors ${
                            selected
                              ? "border-[#2563EB] bg-[#2563EB] text-[#F1F5F9]"
                              : "border-[#1C2230] bg-[#151923]/80 text-[#9299A8] hover:border-[#60A5FA]/60 hover:text-[#F1F5F9]"
                          }`}
                        >
                          {item.index} · {item.name.split(" ")[0]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeWorldMeta)}
                      className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase transition-colors hover:text-[#60A5FA]"
                    >
                      Quick Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <Link
                      href={`/projects/${activeWorldMeta.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase transition-colors hover:text-[#E11D48]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Full Case Study
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Additional Projects Index */}
          <div className="mt-20 border-t border-[#1C2230] pt-14">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-display text-[10px] tracking-[0.28em] text-[#60A5FA] uppercase">
                  Additional Systems &amp; Repositories
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light text-[#F1F5F9]">
                  Supporting Builds &amp; <span className="italic text-[#9299A8]">Explorations</span>
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#9299A8]">
                Includes verified public repositories alongside tracked builds whose dedicated
                public links are pending verification.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ADDITIONAL_PROJECTS.map((proj) => (
                <article
                  key={proj.id}
                  className="flex flex-col justify-between border border-[#1C2230] bg-[#151923]/65 p-5 transition-colors hover:border-[#2563EB]/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[9px] tracking-[0.2em] text-[#60A5FA] uppercase">
                        {proj.category}
                      </span>
                      <span
                        className={`border px-2 py-0.5 font-display text-[8px] tracking-[0.14em] uppercase ${
                          proj.githubUrl
                            ? "border-[#2563EB]/50 bg-[#2563EB]/15 text-[#60A5FA]"
                            : "border-[#1C2230] bg-[#08090D] text-[#9299A8]"
                        }`}
                      >
                        {proj.status}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-serif text-2xl font-light text-[#F1F5F9]">
                      {proj.name}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#F1F5F9]/82">
                      {proj.summary}
                    </p>
                    <p className="mt-2 text-[11px] leading-relaxed text-[#9299A8]">
                      {proj.verifiedEvidence}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#1C2230] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="border border-[#1C2230] bg-[#08090D] px-2 py-0.5 font-display text-[9px] tracking-[0.12em] text-[#9299A8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.18em] text-[#60A5FA] uppercase hover:text-[#F1F5F9]"
                      >
                        <GitBranch className="h-3 w-3" />
                        GitHub Repo <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="blueprint-rule mx-auto max-w-6xl" />

        {/* ================================================================
            04 · EXPERIENCE — CAREER TIMELINE
        ================================================================ */}
        <ExperienceTimeline reducedMotion={prefs.reducedMotion} />

        <div className="blueprint-rule mx-auto max-w-6xl" />

        {/* ================================================================
            05 · RESEARCH & EXPERIMENTS — TECHNICAL LAB JOURNAL
        ================================================================ */}
        <ResearchJournal />

        <div className="blueprint-rule mx-auto max-w-6xl" />

        {/* ================================================================
            06 · CERTIFICATIONS — SEARCHABLE CREDENTIAL ARCHIVE
        ================================================================ */}
        <CredentialsArchive reducedMotion={prefs.reducedMotion} />

        <div className="blueprint-rule mx-auto max-w-6xl" />

        {/* ================================================================
            07 · HACKATHONS — COMPETITION ARCHIVE (15 EVENTS)
        ================================================================ */}
        <HackathonsArchive reducedMotion={prefs.reducedMotion} />

        <div className="blueprint-rule mx-auto max-w-6xl" />

        {/* ================================================================
            08 · ACHIEVEMENTS — RECOGNITION FEATURES
        ================================================================ */}
        <AchievementsSection />

        <div className="blueprint-rule mx-auto max-w-6xl" />

        {/* ================================================================
            09 · LEADERSHIP — COMMUNITY & COORDINATION
        ================================================================ */}
        <LeadershipSection />

        {/* ================================================================
            10 · CONTACT — INITIATE DIALOGUE
        ================================================================ */}
        <footer
          ref={contactSectionRef}
          id="contact"
          className="relative border-t border-[#2563EB]/25 bg-gradient-to-b from-[#08090D]/60 to-[#040508]/95 py-24 backdrop-blur-[2px] md:py-32"
        >
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="font-display text-[11px] tracking-[0.34em] text-[#60A5FA] uppercase">
              10 · Initiate Dialogue
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light text-[#F1F5F9] sm:text-6xl md:text-7xl">
              Let&apos;s engineer what{" "}
              <span className="italic text-[#60A5FA]">comes next.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#9299A8]">
              Open to AI/ML engineering internships, research collaborations, multi-agent
              architecture discussions, and impactful software builds.
            </p>

            <ContactMessageBox
              reducedMotion={prefs.reducedMotion}
              isTouch={prefs.isTouch}
            />

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch} strength={0.18}>
                <a
                  href={PORTFOLIO_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#2563EB]/55 bg-[#151923] px-5 py-3 font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase transition-colors hover:border-[#2563EB] hover:bg-[#2563EB]"
                >
                  github.com/sirpranav08-cmyk
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MagneticElement>

              <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch} strength={0.18}>
                <a
                  href={PORTFOLIO_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#1C2230] bg-[#08090D] px-5 py-3 font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                >
                  linkedin.com/in/rk-pranav
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MagneticElement>

              <MagneticElement disabled={prefs.reducedMotion || prefs.isTouch} strength={0.18}>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 border border-[#E11D48]/60 bg-[#E11D48]/12 px-5 py-3 font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#E11D48]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Resume Studio
                </button>
              </MagneticElement>
            </div>

            <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#1C2230] pt-8 font-display text-[10px] tracking-[0.22em] text-[#9299A8] uppercase sm:flex-row">
              <span>© {new Date().getFullYear()} RK PRANAV — Engineering The Unknown</span>
              <span className="text-[#60A5FA]">
                Obsidian · Electric Blue · Crimson
              </span>
            </div>
          </div>
        </footer>
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        reducedMotion={prefs.reducedMotion}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        reducedMotion={prefs.reducedMotion}
      />
    </div>
  );
}
