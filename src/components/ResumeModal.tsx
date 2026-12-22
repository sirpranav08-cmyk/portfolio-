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
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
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

type ResumeTheme = "paper" | "obsidian";

const DEFAULT_HEADLINE = `${PORTRAIT_CONFIG.designation}`;
const DEFAULT_SUMMARY =
  "Second-year B.E. Computer Science and Engineering student building local-first AI assistants, experimental PyTorch transformer pipelines, multi-agent systems, and scientific FITS image analysis tools.";

export default function ResumeModal({
  open,
  onClose,
  reducedMotion,
}: ResumeModalProps) {
  const [headline, setHeadline] = useState(DEFAULT_HEADLINE);
  const [summary, setSummary] = useState(DEFAULT_SUMMARY);
  const [theme, setTheme] = useState<ResumeTheme>("paper");
  const [includePhoto, setIncludePhoto] = useState(true);
  const [selectedProjects, setSelectedProjects] = useState<string[]>(() =>
    PROJECTS.map((p) => p.id)
  );
  const [selectedExperience, setSelectedExperience] = useState<string[]>(() =>
    EXPERIENCE.map((e) => e.id)
  );
  const [selectedAchievements, setSelectedAchievements] = useState<string[]>(() =>
    ACHIEVEMENTS.map((a) => a.id)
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
    () => EXPERIENCE.filter((e) => selectedExperience.includes(e.id)),
    [selectedExperience]
  );
  const activeAchievements = useMemo(
    () => ACHIEVEMENTS.filter((a) => selectedAchievements.includes(a.id)),
    [selectedAchievements]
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
    setTheme("paper");
    setIncludePhoto(true);
    setSelectedProjects(PROJECTS.map((p) => p.id));
    setSelectedExperience(EXPERIENCE.map((e) => e.id));
    setSelectedAchievements(ACHIEVEMENTS.map((a) => a.id));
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
      `${PORTRAIT_CONFIG.location} | ${PORTFOLIO_LINKS.email} | ${PORTFOLIO_LINKS.github} | ${PORTFOLIO_LINKS.linkedin}`,
      ``,
      `## Profile`,
      summary,
      ``,
      `## Education`,
      `**${EDUCATION.degree} — ${EDUCATION.specialization}**`,
      `${EDUCATION.institution}, ${EDUCATION.location} (${EDUCATION.year} · ${EDUCATION.status})`,
      ``,
    ];

    if (activeExperience.length > 0) {
      lines.push(`## Experience`);
      activeExperience.forEach((exp) => {
        lines.push(`### ${exp.role} — ${exp.org} (${exp.period}) [${exp.status}]`);
        lines.push(exp.summary);
        exp.responsibilities.forEach((h) => lines.push(`- ${h}`));
        lines.push(``);
      });
    }

    if (activeProjects.length > 0) {
      lines.push(`## Flagship Projects`);
      activeProjects.forEach((proj) => {
        lines.push(`### ${proj.name} — ${proj.subtitle} (${proj.status})`);
        lines.push(proj.shortIntro);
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

    if (activeAchievements.length > 0) {
      lines.push(`## Recognition & Achievements`);
      activeAchievements.forEach((a) => {
        lines.push(`- **${a.title} (${a.recognitionType}, ${a.year}):** ${a.summary}`);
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

  const isPaper = theme === "paper";

  const resumeDocument = (
    <article
      className={`mx-auto w-full max-w-[800px] border p-7 sm:p-10 ${
        isPaper
          ? "border-[#CBD5E1] bg-[#FFFFFF] text-[#08090D]"
          : "border-[#2563EB]/45 bg-[#08090D] text-[#F1F5F9]"
      }`}
    >
      <header
        className={`flex flex-col justify-between gap-6 border-b pb-6 sm:flex-row sm:items-center ${
          isPaper ? "border-[#CBD5E1]" : "border-[#1C2230]"
        }`}
      >
        <div className="flex items-center gap-5">
          {includePhoto && (
            <img
              src={PORTRAIT_CONFIG.src}
              alt={PORTRAIT_CONFIG.alt}
              className={`h-20 w-20 shrink-0 rounded-sm border object-cover object-top ${
                isPaper ? "border-[#2563EB]" : "border-[#60A5FA]/60"
              }`}
            />
          )}
          <div>
            <h1
              className={`font-serif text-3xl font-semibold tracking-[0.04em] sm:text-4xl ${
                isPaper ? "text-[#08090D]" : "text-[#F1F5F9]"
              }`}
            >
              RK PRANAV
            </h1>
            <p
              className={`mt-1 font-display text-[11px] tracking-[0.14em] uppercase ${
                isPaper ? "text-[#2563EB]" : "text-[#60A5FA]"
              }`}
            >
              {headline}
            </p>
            <p
              className={`mt-1.5 text-xs ${
                isPaper ? "text-[#475569]" : "text-[#9299A8]"
              }`}
            >
              {PORTRAIT_CONFIG.location}
            </p>
          </div>
        </div>

        <div
          className={`space-y-1 text-left text-[11px] sm:text-right ${
            isPaper ? "text-[#334155]" : "text-[#F1F5F9]/90"
          }`}
        >
          <p>{PORTFOLIO_LINKS.email}</p>
          <p>github.com/sirpranav08-cmyk</p>
          <p>linkedin.com/in/rk-pranav</p>
        </div>
      </header>

      <section className="mt-5">
        <h2
          className={`font-display text-[10px] font-semibold tracking-[0.24em] uppercase ${
            isPaper ? "text-[#E11D48]" : "text-[#60A5FA]"
          }`}
        >
          Profile
        </h2>
        <p
          className={`mt-2 text-xs leading-relaxed sm:text-[13px] ${
            isPaper ? "text-[#1E293B]" : "text-[#F1F5F9]/88"
          }`}
        >
          {summary}
        </p>
      </section>

      <section className="mt-5">
        <h2
          className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.24em] uppercase ${
            isPaper
              ? "border-[#CBD5E1] text-[#2563EB]"
              : "border-[#1C2230] text-[#60A5FA]"
          }`}
        >
          Education
        </h2>
        <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">
              {EDUCATION.degree} in {EDUCATION.specialization}
            </p>
            <p className={`text-xs ${isPaper ? "text-[#475569]" : "text-[#9299A8]"}`}>
              {EDUCATION.institution} · {EDUCATION.location}
            </p>
          </div>
          <span
            className={`font-display text-[10px] tracking-[0.14em] uppercase ${
              isPaper ? "text-[#08090D]" : "text-[#60A5FA]"
            }`}
          >
            {EDUCATION.year} · {EDUCATION.status}
          </span>
        </div>
      </section>

      {activeExperience.length > 0 && (
        <section className="mt-5">
          <h2
            className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.24em] uppercase ${
              isPaper
                ? "border-[#CBD5E1] text-[#2563EB]"
                : "border-[#1C2230] text-[#60A5FA]"
            }`}
          >
            Experience &amp; Selections
          </h2>
          <div className="mt-3 space-y-3.5">
            {activeExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold">
                    {exp.role}{" "}
                    <span
                      className={`font-normal ${
                        isPaper ? "text-[#475569]" : "text-[#60A5FA]"
                      }`}
                    >
                      — {exp.org} ({exp.status})
                    </span>
                  </p>
                  <span
                    className={`font-display text-[10px] tracking-[0.12em] uppercase ${
                      isPaper ? "text-[#475569]" : "text-[#9299A8]"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isPaper ? "text-[#1E293B]" : "text-[#F1F5F9]/85"
                  }`}
                >
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeProjects.length > 0 && (
        <section className="mt-5">
          <h2
            className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.24em] uppercase ${
              isPaper
                ? "border-[#CBD5E1] text-[#2563EB]"
                : "border-[#1C2230] text-[#60A5FA]"
            }`}
          >
            Flagship Engineering Systems
          </h2>
          <div className="mt-3 space-y-3">
            {activeProjects.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold">
                    {proj.name}{" "}
                    <span
                      className={`text-xs font-normal ${
                        isPaper ? "text-[#475569]" : "text-[#9299A8]"
                      }`}
                    >
                      · {proj.category}
                    </span>
                  </p>
                  <span
                    className={`font-display text-[10px] tracking-[0.12em] uppercase ${
                      isPaper ? "text-[#E11D48]" : "text-[#60A5FA]"
                    }`}
                  >
                    {proj.status}
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isPaper ? "text-[#1E293B]" : "text-[#F1F5F9]/85"
                  }`}
                >
                  {proj.shortIntro}
                </p>
                <p
                  className={`mt-1 text-[11px] ${
                    isPaper ? "text-[#475569]" : "text-[#60A5FA]"
                  }`}
                >
                  Stack: {proj.tech.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {selectedSkillGroups.length > 0 && (
        <section className="mt-5">
          <h2
            className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.24em] uppercase ${
              isPaper
                ? "border-[#CBD5E1] text-[#2563EB]"
                : "border-[#1C2230] text-[#60A5FA]"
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
                  <span className={isPaper ? "text-[#334155]" : "text-[#F1F5F9]/85"}>
                    {SKILLS[key].join(", ")}
                  </span>
                </p>
              );
            })}
          </div>
        </section>
      )}

      {activeAchievements.length > 0 && (
        <section className="mt-5">
          <h2
            className={`border-b pb-1 font-display text-[10px] font-semibold tracking-[0.24em] uppercase ${
              isPaper
                ? "border-[#CBD5E1] text-[#2563EB]"
                : "border-[#1C2230] text-[#60A5FA]"
            }`}
          >
            Achievements &amp; Recognition
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-xs">
            {activeAchievements.map((a) => (
              <li key={a.id} className="leading-relaxed">
                <span className="font-semibold">{a.title}</span>{" "}
                <span className={isPaper ? "text-[#2563EB]" : "text-[#60A5FA]"}>
                  ({a.recognitionType}, {a.year})
                </span>{" "}
                —{" "}
                <span className={isPaper ? "text-[#1E293B]" : "text-[#F1F5F9]/85"}>
                  {a.summary}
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
            transition={{ duration: reducedMotion ? 0 : 0.24 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 print:hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume builder"
              className="absolute inset-0 bg-[#040508]/86 backdrop-blur-md"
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
                duration: reducedMotion ? 0 : 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-[#2563EB]/45 bg-[#08090D] shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1C2230] px-6 py-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-[#60A5FA]" />
                  <div>
                    <h2
                      id="resume-studio-title"
                      className="font-serif text-2xl font-light text-[#F1F5F9]"
                    >
                      Resume Studio
                    </h2>
                    <p className="font-display text-[9px] tracking-[0.22em] text-[#9299A8] uppercase">
                      Generated live from verified portfolio data
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex items-center gap-1.5 border border-[#1C2230] bg-[#151923] px-3.5 py-2 font-display text-[10px] tracking-[0.18em] text-[#F1F5F9] uppercase transition-colors hover:border-[#60A5FA]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export .MD
                  </button>

                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-1.5 border border-[#2563EB] bg-[#2563EB] px-4 py-2 font-display text-[10px] tracking-[0.18em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close resume studio"
                    className="flex h-9 w-9 items-center justify-center border border-[#1C2230] bg-[#151923] text-[#F1F5F9] transition-colors hover:border-[#E11D48]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid flex-1 overflow-hidden lg:grid-cols-12">
                <aside className="space-y-5 overflow-y-auto border-b border-[#1C2230] bg-[#151923]/65 p-5 lg:col-span-4 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                      Configure Dossier
                    </span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 font-display text-[9px] tracking-[0.18em] text-[#9299A8] uppercase hover:text-[#F1F5F9]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    <span className="block font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
                      Paper Style
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { id: "paper", label: "Clean White (ATS)" },
                          { id: "obsidian", label: "Obsidian Dark" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTheme(opt.id)}
                          className={`border px-2.5 py-2 font-display text-[9px] tracking-[0.12em] uppercase transition-colors ${
                            theme === opt.id
                              ? "border-[#2563EB] bg-[#2563EB] text-[#F1F5F9]"
                              : "border-[#1C2230] bg-[#08090D] text-[#9299A8] hover:text-[#F1F5F9]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <label className="flex cursor-pointer items-center justify-between border border-[#1C2230] bg-[#08090D] px-3 py-2">
                      <span className="font-display text-[10px] tracking-[0.16em] text-[#F1F5F9] uppercase">
                        Include Portrait Photo
                      </span>
                      <input
                        type="checkbox"
                        checked={includePhoto}
                        onChange={(e) => setIncludePhoto(e.target.checked)}
                        className="accent-[#2563EB]"
                      />
                    </label>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="resume-headline"
                        className="block font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase"
                      >
                        Target Headline
                      </label>
                      <input
                        id="resume-headline"
                        type="text"
                        value={headline}
                        onChange={(e) => setHeadline(e.target.value)}
                        className="mt-1.5 w-full border border-[#1C2230] bg-[#08090D] px-3 py-2 text-xs text-[#F1F5F9] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="resume-summary"
                        className="block font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase"
                      >
                        Profile Summary
                      </label>
                      <textarea
                        id="resume-summary"
                        rows={3}
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        className="mt-1.5 w-full resize-none border border-[#1C2230] bg-[#08090D] px-3 py-2 text-xs leading-relaxed text-[#F1F5F9] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
                      Projects ({activeProjects.length}/{PROJECTS.length})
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
                            className={`border px-2.5 py-1 font-display text-[9px] tracking-[0.14em] uppercase transition-colors ${
                              checked
                                ? "border-[#2563EB] bg-[#2563EB]/20 text-[#60A5FA]"
                                : "border-[#1C2230] bg-[#08090D] text-[#9299A8]"
                            }`}
                          >
                            {proj.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
                      Experience Included
                    </span>
                    <div className="mt-2 space-y-1.5">
                      {EXPERIENCE.map((exp) => {
                        const checked = selectedExperience.includes(exp.id);
                        return (
                          <label
                            key={exp.id}
                            className="flex cursor-pointer items-center justify-between border border-[#1C2230] bg-[#08090D] px-3 py-1.5 text-xs text-[#F1F5F9]"
                          >
                            <span className="truncate">{exp.org}</span>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItem(
                                  selectedExperience,
                                  setSelectedExperience,
                                  exp.id
                                )
                              }
                              className="accent-[#2563EB]"
                            />
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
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
                            className={`border px-2.5 py-1 font-display text-[9px] tracking-[0.14em] uppercase transition-colors ${
                              checked
                                ? "border-[#2563EB] bg-[#2563EB]/20 text-[#60A5FA]"
                                : "border-[#1C2230] bg-[#08090D] text-[#9299A8]"
                            }`}
                          >
                            {key}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
                      Recognition Included
                    </span>
                    <div className="mt-2 space-y-1.5">
                      {ACHIEVEMENTS.map((a) => {
                        const checked = selectedAchievements.includes(a.id);
                        return (
                          <label
                            key={a.id}
                            className="flex cursor-pointer items-center justify-between gap-2 border border-[#1C2230] bg-[#08090D] px-3 py-1.5 text-xs text-[#F1F5F9]"
                          >
                            <span className="truncate">{a.title}</span>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleItem(
                                  selectedAchievements,
                                  setSelectedAchievements,
                                  a.id
                                )
                              }
                              className="accent-[#2563EB]"
                            />
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </aside>

                <div className="overflow-y-auto bg-[#040508] p-4 sm:p-8 lg:col-span-8">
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
