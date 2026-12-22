"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, GraduationCap, ShieldCheck, Upload } from "lucide-react";
import {
  ABOUT_DATA,
  EDUCATION,
  PORTRAIT_CONFIG,
} from "@/data/portfolioData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PortraitReveal({
  reducedMotion,
  onOpenResume,
}: {
  reducedMotion: boolean;
  onOpenResume?: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const backFrameRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [photoSrc, setPhotoSrc] = useState<string>(PORTRAIT_CONFIG.src);
  const [imgFailed, setImgFailed] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  useEffect(() => {
    return () => {
      if (isPreview && photoSrc.startsWith("blob:")) {
        URL.revokeObjectURL(photoSrc);
      }
    };
  }, [isPreview, photoSrc]);

  useEffect(() => {
    if (reducedMotion || !frameRef.current || !curtainRef.current) return;

    const ctx = gsap.context(() => {
      // Trigger on the portrait frame itself so tall About subsections never leave the image half-clipped
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: frameRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.fromTo(
        curtainRef.current,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "power3.inOut" },
        0
      );

      if (beamRef.current) {
        tl.fromTo(
          beamRef.current,
          { top: "0%", opacity: 0.95 },
          { top: "100%", opacity: 0, duration: 1.05, ease: "power3.inOut" },
          0
        );
      }

      if (imgRef.current) {
        tl.fromTo(
          imgRef.current,
          { scale: 1.06 },
          { scale: 1.0, duration: 1.15, ease: "power2.out" },
          0
        );
      }

      if (backFrameRef.current) {
        gsap.fromTo(
          backFrameRef.current,
          { y: 24, x: -8 },
          {
            y: -18,
            x: 8,
            ease: "none",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, imgFailed]);

  const handleLocalPreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (isPreview && photoSrc.startsWith("blob:")) {
      URL.revokeObjectURL(photoSrc);
    }
    const url = URL.createObjectURL(file);
    setPhotoSrc(url);
    setImgFailed(false);
    setIsPreview(true);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-36"
    >
      {/* Top Row: Real Portrait + Engineering Journey */}
      <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: Real Portrait Plate */}
        <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mx-0">
          <div
            ref={backFrameRef}
            aria-hidden="true"
            className="absolute -inset-4 border border-[#2563EB]/30 bg-gradient-to-br from-[#151923]/70 via-[#08090D]/50 to-transparent"
          />

          <span
            aria-hidden="true"
            className="absolute -left-2 -top-2 z-20 h-6 w-6 border-l border-t border-[#60A5FA]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-2 -top-2 z-20 h-6 w-6 border-r border-t border-[#E11D48]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -left-2 z-20 h-6 w-6 border-b border-l border-[#E11D48]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -right-2 z-20 h-6 w-6 border-b border-r border-[#60A5FA]"
          />

          <div
            ref={frameRef}
            className="group relative aspect-[4/5] w-full overflow-hidden border border-[#2563EB]/40 bg-[#08090D] shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
          >
            <div
              ref={curtainRef}
              style={reducedMotion ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
              className="absolute inset-0 overflow-hidden"
            >
              {!imgFailed ? (
                <>
                  <img
                    ref={imgRef}
                    src={photoSrc}
                    alt={PORTRAIT_CONFIG.alt}
                    onLoad={() => ScrollTrigger.refresh()}
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{
                      filter: "contrast(1.03) saturate(0.95)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,transparent_48%,rgba(8,9,13,0.62)_100%),linear-gradient(180deg,rgba(96,165,250,0.05)_0%,transparent_24%,rgba(8,9,13,0.58)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#60A5FA]/20"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between bg-[radial-gradient(circle_at_50%_32%,rgba(37,99,235,0.18),rgba(8,9,13,0.96)_70%)] p-8 text-center">
                  <div className="flex w-full items-center justify-between font-display text-[9px] tracking-[0.24em] text-[#60A5FA] uppercase">
                    <span>Portrait Frame</span>
                    <span>Identity Preserved</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#2563EB]/45 bg-[#151923]">
                      <span className="font-serif text-3xl font-light text-[#F1F5F9]">
                        RK
                      </span>
                    </div>
                    <p className="mt-5 font-serif text-2xl font-light text-[#F1F5F9]">
                      Authentic Portrait Slot
                    </p>
                    <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[#9299A8]">
                      Original portrait missing at{" "}
                      <code className="rounded bg-[#151923] px-1.5 py-0.5 text-[11px] text-[#60A5FA]">
                        public/rk-pranav.jpeg
                      </code>
                      .
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleLocalPreview}
                      className="hidden"
                      aria-label="Preview local portrait photograph"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-5 inline-flex items-center gap-2 border border-[#2563EB]/60 bg-[#151923] px-4 py-2 font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#2563EB]"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Preview Photo Locally
                    </button>
                  </div>

                  <div className="flex items-center gap-2 font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#60A5FA]" />
                    <span>Zero AI Replacement</span>
                  </div>
                </div>
              )}
            </div>

            {!reducedMotion && (
              <div
                ref={beamRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent opacity-0 shadow-[0_0_24px_6px_rgba(37,99,235,0.6)]"
              />
            )}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#1C2230] pt-3 font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase">
            <span>{PORTRAIT_CONFIG.caption}</span>
            <span className="text-[#60A5FA]">
              {isPreview ? "Local Preview" : "Verified Photo"}
            </span>
          </div>
        </div>

        {/* Right: Engineering Narrative + Education */}
        <div className="lg:col-span-7">
          <p className="font-display text-[11px] tracking-[0.32em] text-[#E11D48] uppercase">
            02 · About &amp; Engineering Journey
          </p>

          <h2
            id="about-heading"
            className="mt-4 font-serif text-4xl leading-[1.06] font-light text-[#F1F5F9] sm:text-5xl md:text-6xl"
          >
            Building systems from{" "}
            <span className="italic text-[#60A5FA]">fundamentals</span> to autonomous intelligence.
          </h2>

          <motion.div
            initial={reducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="my-7 h-px w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#60A5FA]/40 to-transparent"
          />

          <div className="space-y-4 font-sans text-sm leading-relaxed text-[#F1F5F9]/88 md:text-base">
            {ABOUT_DATA.narrative.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Education Block */}
          <div className="mt-8 border border-[#2563EB]/30 bg-[#151923]/75 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
                <div>
                  <p className="font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
                    Education · {EDUCATION.year}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-normal text-[#F1F5F9]">
                    {EDUCATION.degree} — {EDUCATION.specialization}
                  </h3>
                  <p className="mt-1 font-sans text-sm text-[#9299A8]">
                    {EDUCATION.institution} · {EDUCATION.location}
                  </p>
                </div>
              </div>
              <span className="border border-[#E11D48]/40 bg-[#E11D48]/10 px-3 py-1 font-display text-[10px] tracking-[0.16em] text-[#F1F5F9] uppercase">
                {EDUCATION.status}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#1C2230] pt-4">
              {EDUCATION.focus.map((item) => (
                <span
                  key={item}
                  className="border border-[#1C2230] bg-[#08090D]/80 px-2.5 py-1 font-display text-[10px] tracking-[0.12em] text-[#9299A8] uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {onOpenResume && (
            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2.5 border border-[#2563EB] bg-[#2563EB]/15 px-6 py-3 font-display text-[10px] tracking-[0.22em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
              >
                <FileText className="h-3.5 w-3.5 text-[#60A5FA]" />
                Open Interactive Resume Studio
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Engineering Approach: 6 Disciplined Phases */}
      <div className="mt-20 border-t border-[#1C2230] pt-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-display text-[10px] tracking-[0.3em] text-[#60A5FA] uppercase">
              Engineering Methodology
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-[#F1F5F9] sm:text-4xl">
              How I Approach <span className="italic text-[#60A5FA]">Technical Problems</span>
            </h3>
          </div>
          <p className="max-w-md text-sm text-[#9299A8]">
            Every system follows an explicit loop from problem framing to documented limitations.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_DATA.approach.map((phase) => (
            <div
              key={phase.step}
              className="border border-[#1C2230] bg-[#151923]/65 p-5 transition-colors hover:border-[#2563EB]/50"
            >
              <span className="font-display text-[10px] tracking-[0.24em] text-[#E11D48] uppercase">
                Phase {phase.step}
              </span>
              <h4 className="mt-2 font-display text-sm font-medium text-[#F1F5F9]">
                {phase.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#9299A8]">
                {phase.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Interests Matrix (No Fake Percentages) */}
      <div className="mt-16 border-t border-[#1C2230] pt-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-display text-[10px] tracking-[0.3em] text-[#60A5FA] uppercase">
              Technical Stack &amp; Interests
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-[#F1F5F9] sm:text-4xl">
              Verified Capabilities <span className="italic text-[#9299A8]">Without Guesswork</span>
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[10px] font-display tracking-[0.16em] uppercase">
            <span className="inline-flex items-center gap-1.5 text-[#60A5FA]">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
              Extensively Used
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#9299A8]">
              <span className="h-2 w-2 rounded-full border border-[#9299A8]" />
              Familiar / Exploring
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {ABOUT_DATA.skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col justify-between border border-[#1C2230] bg-[#151923]/70 p-6"
            >
              <div>
                <h4 className="font-display text-sm font-semibold tracking-[0.06em] text-[#F1F5F9] uppercase">
                  {cat.title}
                </h4>
                <p className="mt-1 text-xs text-[#9299A8]">{cat.subtitle}</p>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="font-display text-[9px] tracking-[0.22em] text-[#60A5FA] uppercase">
                      Used Extensively
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {cat.extensivelyUsed.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#2563EB]/60 bg-[#2563EB]/18 px-2.5 py-1 font-display text-[10px] tracking-[0.12em] text-[#F1F5F9]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-display text-[9px] tracking-[0.22em] text-[#9299A8] uppercase">
                      Familiar &amp; Exploring
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {cat.familiarExploring.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#1C2230] bg-[#08090D]/80 px-2.5 py-1 font-display text-[10px] tracking-[0.12em] text-[#9299A8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
