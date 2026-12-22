"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Eye, FileWarning, Search, X } from "lucide-react";
import {
  CERTIFICATIONS,
  type CertificationItem,
  type CredentialCategory,
} from "@/data/portfolioData";

const FILTERS: ("All" | CredentialCategory)[] = [
  "All",
  "Courses",
  "Internships",
  "Academic",
  "Community & Leadership",
];

export default function CredentialsArchive({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const [filter, setFilter] = useState<"All" | CredentialCategory>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<CertificationItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CERTIFICATIONS.filter((item) => {
      const matchCat = filter === "All" || item.category === filter;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q) ||
        (item.credentialId?.toLowerCase().includes(q) ?? false) ||
        item.skills.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [filter, query]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-display text-[11px] tracking-[0.32em] text-[#60A5FA] uppercase">
            06 · Credential Archive
          </p>
          <h2
            id="certifications-heading"
            className="mt-3 font-serif text-4xl font-light text-[#F1F5F9] sm:text-5xl md:text-6xl"
          >
            Certifications &amp; <span className="italic text-[#60A5FA]">Courses</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#9299A8]">
          Searchable archive of {CERTIFICATIONS.length} documented credentials across LinkedIn
          Learning, NPTEL, internships, and technical community cohorts.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="mb-8 flex flex-col gap-4 border border-[#1C2230] bg-[#151923]/75 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`border px-3 py-1.5 font-display text-[10px] tracking-[0.16em] uppercase transition-colors ${
                filter === cat
                  ? "border-[#2563EB] bg-[#2563EB] text-[#F1F5F9]"
                  : "border-[#1C2230] bg-[#08090D] text-[#9299A8] hover:border-[#60A5FA]/50 hover:text-[#F1F5F9]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9299A8]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, issuer, skill, ID..."
            aria-label="Search certifications"
            className="w-full border border-[#1C2230] bg-[#08090D] py-2 pl-9 pr-3 text-xs text-[#F1F5F9] placeholder:text-[#9299A8]/60 focus:border-[#2563EB] focus:outline-none"
          />
        </div>
      </div>

      {/* Credential Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert) => (
          <article
            key={cert.id}
            className="group flex flex-col justify-between border border-[#1C2230] bg-[#08090D]/90 p-5 transition-colors hover:border-[#2563EB]/60"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase">
                  {cert.index} · {cert.issuer}
                </span>
                <span className="border border-[#1C2230] bg-[#151923] px-2 py-0.5 font-display text-[9px] tracking-[0.14em] text-[#9299A8] uppercase">
                  {cert.category}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-light text-[#F1F5F9] transition-colors group-hover:text-[#60A5FA]">
                {cert.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[10px] tracking-[0.14em] text-[#9299A8] uppercase">
                <span>{cert.issueDate}</span>
                <span>•</span>
                <span>{cert.durationOrPeriod}</span>
              </div>

              {cert.credentialId && (
                <p className="mt-2 font-mono text-[11px] text-[#E11D48]">
                  ID: {cert.credentialId}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {cert.skills.map((sk) => (
                  <span
                    key={sk}
                    className="border border-[#1C2230] bg-[#151923]/75 px-2 py-0.5 font-display text-[9px] tracking-[0.12em] text-[#9299A8] uppercase"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#1C2230] pt-4">
              <span className="font-display text-[9px] tracking-[0.18em] text-[#60A5FA] uppercase">
                {cert.status}
              </span>
              <button
                type="button"
                onClick={() => setSelected(cert)}
                className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.18em] text-[#F1F5F9] uppercase transition-colors hover:text-[#60A5FA]"
              >
                <Eye className="h-3.5 w-3.5" />
                Inspect Record
              </button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="border border-[#1C2230] bg-[#151923]/50 p-10 text-center text-sm text-[#9299A8]">
          No credentials matched &ldquo;{query}&rdquo;.
        </div>
      )}

      {/* Credential Document Viewer Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-viewer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close credential viewer"
              className="absolute inset-0 bg-[#040508]/85 backdrop-blur-md"
            />

            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="relative z-10 w-full max-w-2xl border border-[#2563EB]/50 bg-[#08090D] p-6 shadow-[0_32px_100px_rgba(0,0,0,0.9)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#1C2230] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.22em] text-[#60A5FA] uppercase">
                    <Award className="h-3.5 w-3.5" />
                    {selected.issuer} · {selected.category}
                  </span>
                  <h3
                    id="credential-viewer-title"
                    className="mt-2 font-serif text-3xl font-light text-[#F1F5F9]"
                  >
                    {selected.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center border border-[#1C2230] bg-[#151923] text-[#F1F5F9] hover:border-[#E11D48]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <dl className="mt-5 grid gap-4 border-b border-[#1C2230] pb-5 text-xs sm:grid-cols-3">
                <div>
                  <dt className="font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
                    Issue Date
                  </dt>
                  <dd className="mt-1 text-[#F1F5F9]">{selected.issueDate}</dd>
                </div>
                <div>
                  <dt className="font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
                    Duration / Scope
                  </dt>
                  <dd className="mt-1 text-[#F1F5F9]">{selected.durationOrPeriod}</dd>
                </div>
                <div>
                  <dt className="font-display text-[9px] tracking-[0.2em] text-[#9299A8] uppercase">
                    Credential ID
                  </dt>
                  <dd className="mt-1 font-mono text-[#60A5FA]">
                    {selected.credentialId ?? "Not assigned"}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-sm leading-relaxed text-[#F1F5F9]/88">
                {selected.detail}
              </p>

              {/* Original Document Slot (Honest Asset Handling) */}
              <div className="mt-6 border border-dashed border-[#2563EB]/40 bg-[#151923]/60 p-5">
                {selected.assetPath ? (
                  <img
                    src={selected.assetPath}
                    alt={`${selected.title} certificate`}
                    className="w-full border border-[#1C2230]"
                  />
                ) : (
                  <div className="flex items-start gap-3 text-xs leading-relaxed text-[#9299A8]">
                    <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                    <div>
                      <p className="font-display text-[10px] tracking-[0.18em] text-[#F1F5F9] uppercase">
                        Original Certificate Image Slot
                      </p>
                      <p className="mt-1">
                        No certificate image file is present in{" "}
                        <code className="text-[#60A5FA]">public/</code> for this record yet.
                        Verified metadata is displayed faithfully without generating a synthetic
                        certificate graphic.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
