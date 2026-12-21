"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  FileText,
  Printer,
  RotateCcw,
  X,
} from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  HONORS,
  PORTFOLIO_LINKS,
  PORTRAIT_CONFIG,
  PROJECTS,
  SKILLS,
} from "@/data/portfolioData";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  reducedMotion: boolean;
}

type ResumeTheme = "ivory" | "espresso";

const DEFAULT_HEADLINE = `${PORTRAIT_CONFIG.designation} · ${PORTRAIT_CONFIG.specialization}`;
const DEFAULT_SUMMARY =
  "AI & ML Researcher and Systems Architect engineering local-first voice assistants, multi-agent neural orchestration frameworks, cyber intelligence pipelines, and space-technology visualization systems.";

export default function ResumeModal({
  open,
  onClose,
  reducedMotion,
}: ResumeModalProps) {
  const [headline, setHeadline] = useState(DEFAULT_HEADLINE);
  const [summary, setSummary] = useState(DEFAULT_SUMMARY);
  const [theme, setTheme] = useState<ResumeTheme>("ivory");
  const [includePhoto, setIncludePhoto] = useState(true);
  const [selectedProjects, setSelectedProjects] = useState<string[]>(() =>
    PROJECTS.map((p) => p.id)
  );
  const [selectedExperience, setSelectedExperience] = useState<string[]>(() =>
    EXPERIENCE.map((e) => e.org)
  );
  const [selectedHonors, setSelectedHonors] = useState<string[]>(() =>
    HONORS.map((h) => h.title)
  );
  const [selectedSkillGroups, setSelectedSkillGroups] = useState<
    (keyof typeof SKILLS)[]
  >(["languages", "aiMl", "backend", "tools"]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const activeProjects = useMemo(
    () => PROJECTS.filter((p) => selectedProjects.includes(p.id)),
    [selectedProjects]
  );
  const activeExperience = useMemo(
    () => EXPERIENCE.filter((e) => selectedExperience.includes(e.org)),
    [selectedExperience]
  );
  const activeHonors = useMemo(
    () => HONORS.filter((h) => selectedHonors.includes(h.title)),
    [selectedHonors]
  );

  const toggleItem = <T extends string>(
    list: T[],
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    value: T
  ) => {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  };

  const handleReset = () => {
    setHeadline(DEFAULT_HEADLINE);
    setSummary(DEFAULT_SUMMARY);
    setTheme("ivory");
    setIncludePhoto(true);
    setSelectedProjects(PROJECTS.map((p) => p.id));
    setSelectedExperience(EXPERIENCE.map((e) => e.org));
    setSelectedHonors(HONORS.map((h) => h.title));
    setSelectedSkillGroups(["languages", "aiMl", "backend", "tools"]);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadMarkdown = () => {
    const skillLabels: Record<keyof typeof SKILLS, string> = {
      languages: "Languages",
      aiMl: "AI & Machine Learning",
      backend: "Backend & Data",
      tools: "Tools & Platforms",
      interests: "Research Interests",
    };

    const lines: string[] = [
      `# RK PRANAV`,
      `**${headline}**`,
      `${PORTRAIT_CONFIG.location} | ${PORTFOLIO_LINKS.email} | ${PORTFOLIO_LINKS.github} | ${PORTFOLIO_LINKS.linkedin} | ${PORTFOLIO_LINKS.website}`,
      ``,
      `## Profile`,
      summary,
      ``,
      `## Education`,
      `**${EDUCATION.degree} — ${EDUCATION.specialization}**`,
      `${EDUCATION.institution}, ${EDUCATION.location} (${EDUCATION.year} · ${EDUCATION.status})`,
      `Focus: ${EDUCATION.focus.join(", ")}`,
      ``,
    ];

    if (activeExperience.length > 0) {
      lines.push(`## Experience`);
      activeExperience.forEach((exp) => {
        lines.push(`### ${exp.role} — ${exp.org} (${exp.period})`);
        lines.push(exp.detail);
        exp.highlights?.forEach((h) => lines.push(`- ${h}`));
        lines.push(``);
      });
    }

    if (activeProjects.length > 0) {
      lines.push(`## Selected Projects`);
      activeProjects.forEach((proj) => {
        lines.push(`### ${proj.name} — ${proj.subtitle} (${proj.year})`);
        lines.push(proj.description);
        lines.push(`Tech: ${proj.tech.join(", ")}`);
        lines.push(``);
      });
    }

    if (selectedSkillGroups.length > 0) {
      lines.push(`## Technical Skills`);
      selectedSkillGroups.forEach((key) => {
        lines.push(`- **${skillLabels[key]}:** ${SKILLS[key].join(", ")}`);
      });
      lines.push(``);
    }

    if (activeHonors.length > 0) {
      lines.push(`## Honors & Certifications`);
      activeHonors.forEach((h) => {
        lines.push(`- **${h.title}** (${h.year}): ${h.detail}`);
      });
    }

    const blob = new Blob([lines.join("\n")], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "RK-Pranav-Resume.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const isIvory = theme === "ivory";

  const resumeDocument = (
    <article
      className={`mx-auto w-full max-w-[800px] border p-7 sm:p-10 ${
        isIvory
          ? "border-[#C9A66B]/45 bg-[#FAF7F2] text-[#211713]"
          : "border-[#C9A66B]/40 bg-[#211713] text-[#F5EFE5]"
      }`}
    >
      {/* Resume Header */}
      <header
        className={`flex flex-col justify-between gap-6 border-b pb-6 sm:flex-row sm:items-center ${
          isIvory ? "border-[#3B2922]/20" : "border-[#C9A66B]/30"
        }`}
      >
        <div className="flex items-center gap-5">
          {includePhoto && (
            <img
              src={PORTRAIT_CONFIG.src}
              alt={PORTRAIT_CONFIG.alt}
              className={`h-20 w-20 shrink-0 rounded-sm border object-cover object-top ${
                isIvory ? "border-[#C9A66B]" : "border-[#E8D5B5]/60"
              }`}
            />
          )}
          <div>
            <h1
              className={`font-serif text-3xl font-semibold tracking-[0.04em] sm:text-4xl ${
                isIvory ? "text-[#211713]" : "text-[#E8D5B5]"
              }`}
            >
              RK PRANAV
            </h1>
            <p
              className={`mt-1 font-display text-[11px] tracking-[0.16em] uppercase ${
                isIvory ? "text-[#BF6035]" : "text-[#C9A66B]"
              }`}
            >
              {headline}
            </p>
            <p
              className={`mt-1.5 text-xs ${
                isIvory ? "text-[#5C4940]" : "text-[#A99A8B]"
              }`}
            >
              {PORTRAIT_CONFIG.location}
            </p>
          </div>
        </div>

        <div
          className={`space-y-1 text-left text-[11px] sm:text-right ${
            isIvory ? "text-[#3B2922]" : "text-[#E8D5B5]/90"
          }`}
        >
          <p>{PORTFOLIO_LINKS.email}</p>
          <p>github.com/sirpranav08</p>
          <p>linkedin.com/in/rk-pranav</p>
          <p>pranavrk.netlify.app</p>
        </div>
      </header>

      {/* Summary */}
      <section className="mt-5">
        <h2
          className={`font-display text-[10px] font-semibold tracking-[0.26em] uppercase ${
            isIvory ? "text-[#BF6035]" : "text-[#C9A66B]"
          }`}
        >
          Profile
        </h2>
        <p
          className={`mt-2 text-xs leading-relaxed sm:text-[13px] ${
            isIvory ? "text-[#2C201B]" : "text-[#F5EFE5]/88"
          }`}
        >
          {summary}
        </p>
      </section>

      {/* Education */}
      <section className="mt-5">
        <h2
          className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.26em] uppercase ${
            isIvory
              ? "border-[#3B2922]/15 text-[#BF6035]"
              : "border-[#C9A66B]/20 text-[#C9A66B]"
          }`}
        >
          Education
        </h2>
        <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">
              {EDUCATION.degree} in {EDUCATION.specialization}
            </p>
            <p
              className={`text-xs ${
                isIvory ? "text-[#5C4940]" : "text-[#A99A8B]"
              }`}
            >
              {EDUCATION.institution} · {EDUCATION.location}
            </p>
          </div>
          <span
            className={`font-display text-[10px] tracking-[0.14em] uppercase ${
              isIvory ? "text-[#3B2922]" : "text-[#E8D5B5]"
            }`}
          >
            {EDUCATION.year} · {EDUCATION.status}
          </span>
        </div>
      </section>

      {/* Experience */}
      {activeExperience.length > 0 && (
        <section className="mt-5">
          <h2
            className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.26em] uppercase ${
              isIvory
                ? "border-[#3B2922]/15 text-[#BF6035]"
                : "border-[#C9A66B]/20 text-[#C9A66B]"
            }`}
          >
            Experience
          </h2>
          <div className="mt-3 space-y-3.5">
            {activeExperience.map((exp) => (
              <div key={exp.org}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold">
                    {exp.role}{" "}
                    <span
                      className={`font-normal ${
                        isIvory ? "text-[#5C4940]" : "text-[#C9A66B]"
                      }`}
                    >
                      — {exp.org}
                    </span>
                  </p>
                  <span
                    className={`font-display text-[10px] tracking-[0.12em] uppercase ${
                      isIvory ? "text-[#5C4940]" : "text-[#A99A8B]"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isIvory ? "text-[#2C201B]" : "text-[#F5EFE5]/85"
                  }`}
                >
                  {exp.detail}
                </p>
                {exp.highlights && exp.highlights.length > 0 && (
                  <ul
                    className={`mt-1 list-disc space-y-0.5 pl-4 text-[11px] ${
                      isIvory ? "text-[#4A3931]" : "text-[#A99A8B]"
                    }`}
                  >
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Selected Projects */}
      {activeProjects.length > 0 && (
        <section className="mt-5">
          <h2
            className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.26em] uppercase ${
              isIvory
                ? "border-[#3B2922]/15 text-[#BF6035]"
                : "border-[#C9A66B]/20 text-[#C9A66B]"
            }`}
          >
            Selected Systems &amp; Research
          </h2>
          <div className="mt-3 space-y-3">
            {activeProjects.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold">
                    {proj.name}{" "}
                    <span
                      className={`text-xs font-normal ${
                        isIvory ? "text-[#5C4940]" : "text-[#E8D5B5]/80"
                      }`}
                    >
                      · {proj.subtitle}
                    </span>
                  </p>
                  <span
                    className={`font-display text-[10px] tracking-[0.12em] uppercase ${
                      isIvory ? "text-[#5C4940]" : "text-[#A99A8B]"
                    }`}
                  >
                    {proj.category} · {proj.year}
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isIvory ? "text-[#2C201B]" : "text-[#F5EFE5]/85"
                  }`}
                >
                  {proj.description}
                </p>
                <p
                  className={`mt-1 text-[11px] ${
                    isIvory ? "text-[#5C4940]" : "text-[#C9A66B]"
                  }`}
                >
                  Stack: {proj.tech.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {selectedSkillGroups.length > 0 && (
        <section className="mt-5">
          <h2
            className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.26em] uppercase ${
              isIvory
                ? "border-[#3B2922]/15 text-[#BF6035]"
                : "border-[#C9A66B]/20 text-[#C9A66B]"
            }`}
          >
            Technical Capabilities
          </h2>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {selectedSkillGroups.map((key) => {
              const titles: Record<keyof typeof SKILLS, string> = {
                languages: "Languages",
                aiMl: "AI & ML",
                backend: "Backend & Data",
                tools: "Tools",
                interests: "Research Focus",
              };
              return (
                <p key={key} className="text-xs leading-relaxed">
                  <span className="font-semibold">{titles[key]}: </span>
                  <span className={isIvory ? "text-[#3B2922]" : "text-[#F5EFE5]/85"}>
                    {SKILLS[key].join(", ")}
                  </span>
                </p>
              );
            })}
          </div>
        </section>
      )}

      {/* Honors & Certifications */}
      {activeHonors.length > 0 && (
        <section className="mt-5">
          <h2
            className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.26em] uppercase ${
              isIvory
                ? "border-[#3B2922]/15 text-[#BF6035]"
                : "border-[#C9A66B]/20 text-[#C9A66B]"
            }`}
          >
            Honors &amp; Certifications
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-xs">
            {activeHonors.map((h) => (
              <li key={h.title} className="leading-relaxed">
                <span className="font-semibold">{h.title}</span>{" "}
                <span className={isIvory ? "text-[#5C4940]" : "text-[#C9A66B]"}>
                  ({h.year})
                </span>{" "}
                —{" "}
                <span className={isIvory ? "text-[#2C201B]" : "text-[#F5EFE5]/85"}>
                  {h.detail}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );

  return (
    <>
      {/* Isolated Print-Only Root so Save-as-PDF renders ONLY the Resume */}
      {mounted &&
        open &&
        createPortal(
          <div id="resume-print-root" className="hidden print:block">
            {resumeDocument}
          </div>,
          document.body
        )}

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-studio-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 print:hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume builder"
              className="absolute inset-0 bg-[#140E0B]/85 backdrop-blur-md"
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
              transition={{
                duration: reducedMotion ? 0 : 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-[#C9A66B]/45 bg-[#211713] shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
            >
              {/* Modal Top Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C9A66B]/22 px-6 py-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-[#BF6035]" />
                  <div>
                    <h2
                      id="resume-studio-title"
                      className="font-serif text-2xl font-light text-[#E8D5B5]"
                    >
                      Resume Studio
                    </h2>
                    <p className="font-display text-[9px] tracking-[0.24em] text-[#A99A8B] uppercase">
                      Generated live from portfolio details
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex items-center gap-1.5 border border-[#C9A66B]/40 bg-[#3B2922]/55 px-3.5 py-2 font-display text-[10px] tracking-[0.18em] text-[#E8D5B5] uppercase transition-colors hover:border-[#E8D5B5] hover:bg-[#3B2922]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export .MD
                  </button>

                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    data-cursor="PDF"
                    className="inline-flex items-center gap-1.5 border border-[#C9A66B] bg-[#C9A66B] px-4 py-2 font-display text-[10px] tracking-[0.2em] text-[#211713] uppercase transition-colors hover:bg-[#E8D5B5]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close resume studio"
                    className="flex h-9 w-9 items-center justify-center border border-[#C9A66B]/35 text-[#E8D5B5] transition-colors hover:border-[#E8D5B5] hover:bg-[#3B2922]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Split Workspace: Controls + Live Resume Preview */}
              <div className="grid flex-1 overflow-hidden lg:grid-cols-12">
                {/* Left: Customization Controls */}
                <aside className="space-y-5 overflow-y-auto border-b border-[#C9A66B]/20 bg-[#1B130F] p-5 lg:col-span-4 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[10px] tracking-[0.24em] text-[#C9A66B] uppercase">
                      Configure Dossier
                    </span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 font-display text-[9px] tracking-[0.18em] text-[#A99A8B] uppercase hover:text-[#E8D5B5]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  </div>

                  {/* Style & Photo */}
                  <div className="space-y-2.5">
                    <span className="block font-display text-[9px] tracking-[0.22em] text-[#A99A8B] uppercase">
                      Paper Style
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { id: "ivory", label: "Editorial Ivory (ATS)" },
                          { id: "espresso", label: "Obsidian Espresso" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTheme(opt.id)}
                          className={`border px-2.5 py-2 font-display text-[9px] tracking-[0.14em] uppercase transition-colors ${
                            theme === opt.id
                              ? "border-[#E8D5B5] bg-[#C9A66B] text-[#211713]"
                              : "border-[#C9A66B]/25 bg-[#211713] text-[#A99A8B] hover:text-[#E8D5B5]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <label className="flex cursor-pointer items-center justify-between border border-[#C9A66B]/20 bg-[#211713]/70 px-3 py-2">
                      <span className="font-display text-[10px] tracking-[0.16em] text-[#E8D5B5] uppercase">
                        Include Portrait Photo
                      </span>
                      <input
                        type="checkbox"
                        checked={includePhoto}
                        onChange={(e) => setIncludePhoto(e.target.checked)}
                        className="accent-[#C9A66B]"
                      />
                    </label>
                  </div>

                  {/* Editable Headline & Summary */}
                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="resume-headline"
                        className="block font-display text-[9px] tracking-[0.22em] text-[#A99A8B] uppercase"
                      >
                        Target Headline
                      </label>
                      <input
                        id="resume-headline"
                        type="text"
                        value={headline}
                        onChange={(e) => setHeadline(e.target.value)}
                        className="mt-1.5 w-full border border-[#C9A66B]/25 bg-[#211713] px-3 py-2 text-xs text-[#F5EFE5] focus:border-[#E8D5B5] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="resume-summary"
                        className="block font-display text-[9px] tracking-[0.22em] text-[#A99A8B] uppercase"
                      >
                        Profile Summary
                      </label>
                      <textarea
                        id="resume-summary"
                        rows={3}
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        className="mt-1.5 w-full resize-none border border-[#C9A66B]/25 bg-[#211713] px-3 py-2 text-xs leading-relaxed text-[#F5EFE5] focus:border-[#E8D5B5] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Include Projects */}
                  <div>
                    <span className="block font-display text-[9px] tracking-[0.22em] text-[#A99A8B] uppercase">
                      Projects Included ({activeProjects.length}/{PROJECTS.length})
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {PROJECTS.map((proj) => {
                        const checked = selectedProjects.includes(proj.id);
                        return (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() =>
                              toggleItem(selectedProjects, setSelectedProjects, proj.id)
                            }
                            className={`border px-2.5 py-1 font-display text-[9px] tracking-[0.16em] uppercase transition-colors ${
                              checked
                                ? "border-[#E8D5B5]/70 bg-[#3B2922] text-[#E8D5B5]"
                                : "border-[#C9A66B]/20 bg-[#211713] text-[#A99A8B]/60"
                            }`}
                          >
                            {proj.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Include Experience */}
                  <div>
                    <span className="block font-display text-[9px] tracking-[0.22em] text-[#A99A8B] uppercase">
                      Experience Included
                    </span>
                    <div className="mt-2 space-y-1.5">
                      {EXPERIENCE.map((exp) => {
                        const checked = selectedExperience.includes(exp.org);
                        return (
                          <label
                            key={exp.org}
                            className="flex cursor-pointer items-center justify-between border border-[#C9A66B]/20 bg-[#211713]/70 px-3 py-1.5 text-xs text-[#E8D5B5]"
                          >
                            <span>{exp.org}</span>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItem(
                                  selectedExperience,
                                  setSelectedExperience,
                                  exp.org
                                )
                              }
                              className="accent-[#C9A66B]"
                            />
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Include Skill Groups */}
                  <div>
                    <span className="block font-display text-[9px] tracking-[0.22em] text-[#A99A8B] uppercase">
                      Skill Groups
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(Object.keys(SKILLS) as (keyof typeof SKILLS)[]).map((key) => {
                        const checked = selectedSkillGroups.includes(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() =>
                              toggleItem(
                                selectedSkillGroups,
                                setSelectedSkillGroups,
                                key
                              )
                            }
                            className={`border px-2.5 py-1 font-display text-[9px] tracking-[0.16em] uppercase transition-colors ${
                              checked
                                ? "border-[#E8D5B5]/70 bg-[#3B2922] text-[#E8D5B5]"
                                : "border-[#C9A66B]/20 bg-[#211713] text-[#A99A8B]/60"
                            }`}
                          >
                            {key}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Include Honors */}
                  <div>
                    <span className="block font-display text-[9px] tracking-[0.22em] text-[#A99A8B] uppercase">
                      Honors Included
                    </span>
                    <div className="mt-2 space-y-1.5">
                      {HONORS.map((h) => {
                        const checked = selectedHonors.includes(h.title);
                        return (
                          <label
                            key={h.title}
                            className="flex cursor-pointer items-center justify-between gap-2 border border-[#C9A66B]/20 bg-[#211713]/70 px-3 py-1.5 text-xs text-[#E8D5B5]"
                          >
                            <span className="truncate">{h.title}</span>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItem(selectedHonors, setSelectedHonors, h.title)
                              }
                              className="accent-[#C9A66B]"
                            />
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </aside>

                {/* Right: Live Formatted Resume Preview */}
                <div className="overflow-y-auto bg-[#140E0B] p-4 sm:p-8 lg:col-span-8">
                  {resumeDocument}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
