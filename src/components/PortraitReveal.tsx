"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Upload, ShieldCheck, FileText } from "lucide-react";
import { PORTRAIT_CONFIG } from "@/data/portfolioData";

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

  // Clean up object URLs on unmount/change
  useEffect(() => {
    return () => {
      if (isPreview && photoSrc.startsWith("blob:")) {
        URL.revokeObjectURL(photoSrc);
      }
    };
  }, [isPreview, photoSrc]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !curtainRef.current) return;

    const ctx = gsap.context(() => {
      // Scroll-driven top-down brass shutter aperture reveal (face reveals first)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "center 56%",
          scrub: 0.75,
        },
      });

      tl.fromTo(
        curtainRef.current,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut" },
        0
      );

      if (beamRef.current) {
        tl.fromTo(
          beamRef.current,
          { top: "0%", opacity: 0.95 },
          { top: "100%", opacity: 0, ease: "power2.inOut" },
          0
        );
      }

      if (imgRef.current) {
        tl.fromTo(
          imgRef.current,
          { scale: 1.08 },
          { scale: 1.0, ease: "power2.out" },
          0
        );
      }

      // Layered parallax offset on architectural bronze backing plate
      if (backFrameRef.current) {
        gsap.fromTo(
          backFrameRef.current,
          { y: 38, x: -12 },
          {
            y: -26,
            x: 12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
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
      id="architect"
      aria-labelledby="architect-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 py-28 md:px-12 md:py-40"
    >
      <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Left: Cinematic Layered Portrait Plate */}
        <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:mx-0">
          {/* Offset Architectural Bronze Backplate (Parallax Layer) */}
          <div
            ref={backFrameRef}
            aria-hidden="true"
            className="absolute -inset-4 border border-[#C9A66B]/25 bg-gradient-to-br from-[#3B2922]/50 via-[#211713]/40 to-transparent"
          />

          {/* Fine Corner Registration Marks */}
          <span
            aria-hidden="true"
            className="absolute -left-2 -top-2 z-20 h-6 w-6 border-l border-t border-[#E8D5B5]/70"
          />
          <span
            aria-hidden="true"
            className="absolute -right-2 -top-2 z-20 h-6 w-6 border-r border-t border-[#E8D5B5]/70"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -left-2 z-20 h-6 w-6 border-b border-l border-[#E8D5B5]/70"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -right-2 z-20 h-6 w-6 border-b border-r border-[#E8D5B5]/70"
          />

          <div
            ref={frameRef}
            data-cursor="PORTRAIT"
            className="group relative aspect-[4/5] w-full overflow-hidden border border-[#C9A66B]/40 bg-[#211713] shadow-[0_32px_90px_rgba(12,8,6,0.75)]"
          >
            {/* Revealed Real Photograph Layer */}
            <div
              ref={curtainRef}
              style={reducedMotion ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
              className="absolute inset-0 overflow-hidden"
            >
              {!imgFailed ? (
                <>
                  {/* Real photograph — strictly undistorted natural aspect & identity preserved */}
                  <img
                    ref={imgRef}
                    src={photoSrc}
                    alt={PORTRAIT_CONFIG.alt}
                    onLoad={() => ScrollTrigger.refresh()}
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{
                      filter: "contrast(1.04) saturate(0.92)",
                    }}
                  />
                  {/* Subtle mocha & champagne-gold edge grading ONLY (preserves true facial tones) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,transparent_46%,rgba(33,23,19,0.58)_100%),linear-gradient(180deg,rgba(232,213,181,0.06)_0%,transparent_24%,rgba(33,23,19,0.52)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#E8D5B5]/20"
                  />
                </>
              ) : (
                /* Graceful dignified architectural plate awaiting the real photograph */
                <div className="flex h-full w-full flex-col items-center justify-between bg-[radial-gradient(circle_at_50%_32%,rgba(201,166,107,0.16),rgba(33,23,19,0.95)_70%)] p-8 text-center">
                  <div className="flex w-full items-center justify-between text-[9px] tracking-[0.26em] text-[#C9A66B]/80 uppercase font-display">
                    <span>Plate 01</span>
                    <span>Identity Reserved</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#C9A66B]/35 bg-[#3B2922]/40">
                      <div className="absolute inset-2 rounded-full border border-dashed border-[#E8D5B5]/25" />
                      <span className="font-serif text-4xl font-light tracking-[0.08em] text-[#E8D5B5]">
                        RK
                      </span>
                    </div>
                    <p className="mt-6 font-serif text-2xl font-light text-[#F5EFE5]">
                      Authentic Portrait Slot
                    </p>
                    <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[#A99A8B]">
                      Place RK Pranav&apos;s real photograph at{" "}
                      <code className="rounded bg-[#3B2922]/80 px-1.5 py-0.5 text-[11px] text-[#E8D5B5]">
                        public/rk-pranav.jpeg
                      </code>{" "}
                      to preserve exact facial identity inside this reveal.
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
                      className="mt-6 inline-flex items-center gap-2 border border-[#C9A66B]/50 bg-[#3B2922]/60 px-4 py-2 font-display text-[10px] tracking-[0.22em] text-[#E8D5B5] uppercase transition-colors hover:border-[#E8D5B5] hover:bg-[#C9A66B] hover:text-[#211713] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5]"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Preview Photo Locally
                    </button>
                  </div>

                  <div className="flex items-center gap-2 font-display text-[9px] tracking-[0.2em] text-[#A99A8B] uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#C9A66B]" />
                    <span>Zero AI Replacement · True Likeness</span>
                  </div>
                </div>
              )}
            </div>

            {/* Sweeping Champagne-Gold Aperture Beam */}
            <div
              ref={beamRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#E8D5B5] to-transparent shadow-[0_0_24px_6px_rgba(232,213,181,0.55)]"
            />
          </div>

          {/* Caption ledger beneath portrait */}
          <div className="mt-5 flex items-center justify-between border-t border-[#C9A66B]/25 pt-3 font-display text-[10px] tracking-[0.22em] text-[#A99A8B] uppercase">
            <span>{PORTRAIT_CONFIG.caption}</span>
            <span className="text-[#C9A66B]">
              {isPreview ? "Local Preview" : "Plate I"}
            </span>
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="lg:col-span-7">
          <p className="font-display text-[11px] tracking-[0.34em] text-[#BF6035] uppercase">
            II. The Architect
          </p>

          <h2
            id="architect-heading"
            className="mt-4 font-serif text-4xl leading-[1.08] font-light text-[#F5EFE5] sm:text-5xl md:text-6xl"
          >
            Precision where <span className="italic text-[#E8D5B5]">intelligence</span>{" "}
            meets human craft.
          </h2>

          <motion.div
            initial={reducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="my-8 h-px w-full origin-left bg-gradient-to-r from-[#C9A66B]/70 via-[#E8D5B5]/25 to-transparent"
          />

          <p className="max-w-xl font-sans text-base leading-relaxed text-[#F5EFE5]/85">
            I engineer autonomous voice assistants, neural orchestration frameworks,
            intelligence analysis systems, and deep-space visualization tools—rooted
            in quiet discipline, cultural heritage, and exploratory research.
          </p>

          <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-[#A99A8B]">
            Studying at {PORTRAIT_CONFIG.institution} while serving as a Google
            Student Ambassador and NASA Space Apps Challenge Global Nominee, my work
            bridges local-first AI architectures with expressive human-centered
            interfaces.
          </p>

          <dl className="mt-10 grid gap-6 border-t border-[#C9A66B]/20 pt-8 sm:grid-cols-3">
            <div>
              <dt className="font-display text-[10px] tracking-[0.26em] text-[#C9A66B] uppercase">
                Discipline
              </dt>
              <dd className="mt-2 font-serif text-xl text-[#F5EFE5]">
                AI &amp; Systems Architecture
              </dd>
            </div>
            <div>
              <dt className="font-display text-[10px] tracking-[0.26em] text-[#C9A66B] uppercase">
                Base
              </dt>
              <dd className="mt-2 font-serif text-xl text-[#F5EFE5]">
                {PORTRAIT_CONFIG.location}
              </dd>
            </div>
            <div>
              <dt className="font-display text-[10px] tracking-[0.26em] text-[#C9A66B] uppercase">
                Recognition
              </dt>
              <dd className="mt-2 font-serif text-xl text-[#F5EFE5]">
                NASA Global Nominee
              </dd>
            </div>
          </dl>

          {onOpenResume && (
            <div className="mt-9">
              <button
                type="button"
                onClick={onOpenResume}
                data-cursor="RESUME"
                className="inline-flex items-center gap-2.5 border border-[#C9A66B]/55 bg-[#3B2922]/65 px-6 py-3 font-display text-[10px] tracking-[0.24em] text-[#E8D5B5] uppercase transition-colors hover:border-[#E8D5B5] hover:bg-[#C9A66B] hover:text-[#211713] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D5B5]"
              >
                <FileText className="h-3.5 w-3.5" />
                Create Resume from Portfolio
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
