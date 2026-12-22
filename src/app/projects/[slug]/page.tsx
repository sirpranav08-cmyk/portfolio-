import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cpu,
  GitBranch,
  Layers,
  Terminal,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolioData";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import CosmosFitsVisualizer from "@/components/CosmosFitsVisualizer";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.name} — ${project.category}`,
    description: project.shortIntro,
    openGraph: {
      title: `${project.name} | RK PRANAV`,
      description: project.shortIntro,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-[#08090D] text-[#F1F5F9]">
      {/* Sticky Case Study Header */}
      <header className="sticky top-0 z-40 border-b border-[#1C2230] bg-[#08090D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.2em] text-[#9299A8] uppercase transition-colors hover:text-[#60A5FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase sm:inline">
              Case Study {project.index} / 0{PROJECTS.length}
            </span>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#2563EB] bg-[#2563EB]/15 px-3.5 py-1.5 font-display text-[10px] tracking-[0.18em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#2563EB]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        {/* Hero Banner */}
        <section className="border-b border-[#1C2230] pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-[11px] tracking-[0.28em] text-[#60A5FA] uppercase">
              Project {project.index} · {project.category}
            </span>
            <span className="border border-[#E11D48]/50 bg-[#E11D48]/12 px-2.5 py-0.5 font-display text-[10px] tracking-[0.18em] text-[#F1F5F9] uppercase">
              {project.status}
            </span>
            <span className="font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase">
              {project.year}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-5xl leading-[1.02] font-light text-[#F1F5F9] sm:text-6xl md:text-7xl">
            {project.name}
          </h1>
          <p className="mt-3 font-display text-sm tracking-[0.14em] text-[#60A5FA] uppercase md:text-base">
            {project.subtitle}
          </p>
          <p className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-[#F1F5F9]/88 md:text-lg">
            {project.shortIntro}
          </p>

          {project.disclaimer && (
            <div className="mt-7 flex items-start gap-3 border border-[#E11D48]/50 bg-[#E11D48]/10 p-4 text-sm leading-relaxed text-[#F1F5F9]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
              <span>{project.disclaimer}</span>
            </div>
          )}

          {/* Stack Badges */}
          <div className="mt-8 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="border border-[#2563EB]/35 bg-[#151923] px-3 py-1.5 font-display text-[10px] tracking-[0.16em] text-[#60A5FA] uppercase"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Motivation, Problem Statement, Objectives & Solution */}
        <section className="grid gap-6 border-b border-[#1C2230] py-12 md:grid-cols-2">
          <div className="border border-[#1C2230] bg-[#151923]/70 p-6">
            <p className="font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
              01 · Motivation
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#F1F5F9]/88">
              {project.motivation}
            </p>
          </div>

          <div className="border border-[#1C2230] bg-[#151923]/70 p-6">
            <p className="font-display text-[10px] tracking-[0.24em] text-[#E11D48] uppercase">
              02 · Problem Statement
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#F1F5F9]/88">
              {project.problemStatement}
            </p>
          </div>

          <div className="border border-[#1C2230] bg-[#151923]/70 p-6">
            <p className="font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
              03 · Engineering Objectives
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#F1F5F9]/85">
              {project.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#1C2230] bg-[#151923]/70 p-6">
            <p className="font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
              04 · Proposed Solution
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#F1F5F9]/88">
              {project.proposedSolution}
            </p>
          </div>
        </section>

        {/* System Architecture & Interactive Diagram */}
        <section className="border-b border-[#1C2230] py-12">
          <div className="mb-6 flex items-center gap-2.5">
            <Layers className="h-4 w-4 text-[#60A5FA]" />
            <h2 className="font-display text-xs tracking-[0.24em] text-[#F1F5F9] uppercase">
              05 · System Architecture &amp; Module Responsibilities
            </h2>
          </div>

          <p className="mb-7 max-w-3xl text-sm leading-relaxed text-[#9299A8]">
            {project.architectureNote}
          </p>

          <ArchitectureDiagram
            projectId={project.id}
            nodes={project.architectureNodes}
            flows={project.architectureFlows}
          />

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {project.architectureComponents.map((comp) => (
              <div
                key={comp.title}
                className="border border-[#1C2230] bg-[#151923]/60 p-5"
              >
                <h3 className="font-display text-xs font-semibold tracking-[0.12em] text-[#60A5FA] uppercase">
                  {comp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F1F5F9]/85">
                  {comp.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* COSMOS 512x512 FITS Visualization */}
        {project.id === "cosmos" && (
          <section className="border-b border-[#1C2230] py-12">
            <CosmosFitsVisualizer />
          </section>
        )}

        {/* Implementation, Implemented Features vs Planned Features */}
        <section className="grid gap-8 border-b border-[#1C2230] py-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-[#60A5FA]" />
              <h2 className="font-display text-xs tracking-[0.24em] text-[#F1F5F9] uppercase">
                06 · Implementation Details
              </h2>
            </div>
            <ul className="mt-4 space-y-3 border-l border-[#2563EB]/50 pl-4 text-sm leading-relaxed text-[#F1F5F9]/85">
              {project.implementationNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="border border-[#2563EB]/30 bg-[#151923]/70 p-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" />
                <h3 className="font-display text-[11px] tracking-[0.2em] text-[#60A5FA] uppercase">
                  Implemented Features
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#F1F5F9]/85">
                {project.keyFeatures.map((feat) => (
                  <li key={feat}>• {feat}</li>
                ))}
              </ul>
            </div>

            <div className="border border-[#E11D48]/30 bg-[#151923]/70 p-5">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#E11D48]" />
                <h3 className="font-display text-[11px] tracking-[0.2em] text-[#E11D48] uppercase">
                  Planned / In-Progress
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#9299A8]">
                {project.plannedFeatures.map((feat) => (
                  <li key={feat}>• {feat}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Engineering Challenges, Technical Decisions & Future Work */}
        <section className="grid gap-6 border-b border-[#1C2230] py-12 md:grid-cols-3">
          <div className="border border-[#1C2230] bg-[#151923]/65 p-5">
            <h2 className="font-display text-[10px] tracking-[0.22em] text-[#E11D48] uppercase">
              07 · Engineering Challenges
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#F1F5F9]/85">
              {project.engineeringChallenges.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>

          <div className="border border-[#1C2230] bg-[#151923]/65 p-5">
            <h2 className="font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
              08 · Technical Decisions
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#F1F5F9]/85">
              {project.technicalDecisions.map((d) => (
                <li key={d}>• {d}</li>
              ))}
            </ul>
          </div>

          <div className="border border-[#1C2230] bg-[#151923]/65 p-5">
            <h2 className="font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
              09 · Future Directions
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#9299A8]">
              {project.futureImprovements.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Evidence, Demo & Repository Footer */}
        <section className="border-b border-[#1C2230] py-10">
          <div className="flex flex-col justify-between gap-6 border border-[#2563EB]/30 bg-[#151923]/80 p-6 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                <Cpu className="h-3.5 w-3.5" />
                <span>Repository &amp; Verification Status</span>
              </div>
              <p className="text-sm text-[#F1F5F9]/90">{project.evidenceSummary}</p>
              <p className="text-xs text-[#9299A8]">{project.demoNotes}</p>
            </div>

            <div className="shrink-0">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#2563EB] bg-[#2563EB] px-5 py-3 font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#1D4ED8]"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  Inspect Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-block border border-[#1C2230] bg-[#08090D] px-4 py-2.5 font-display text-[10px] tracking-[0.18em] text-[#9299A8] uppercase">
                  Public Repo Pending
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Case study navigation"
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group border border-[#1C2230] bg-[#151923]/60 p-5 transition-colors hover:border-[#2563EB]/60"
          >
            <span className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase">
              <ArrowLeft className="h-3 w-3" /> Previous Case Study
            </span>
            <p className="mt-2 font-serif text-2xl text-[#F1F5F9] group-hover:text-[#60A5FA]">
              {prevProject.index} · {prevProject.name}
            </p>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group border border-[#1C2230] bg-[#151923]/60 p-5 text-right transition-colors hover:border-[#2563EB]/60"
          >
            <span className="inline-flex items-center justify-end gap-1.5 font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase">
              Next Case Study <ArrowRight className="h-3 w-3" />
            </span>
            <p className="mt-2 font-serif text-2xl text-[#F1F5F9] group-hover:text-[#60A5FA]">
              {nextProject.index} · {nextProject.name}
            </p>
          </Link>
        </nav>
      </main>
    </div>
  );
}
