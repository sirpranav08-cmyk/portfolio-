"use client";

import { useEffect, useRef, useState } from "react";
import { Telescope } from "lucide-react";

type FitsViewMode = "epochA" | "epochB" | "difference" | "hypothesis";

const MODES: { id: FitsViewMode; label: string; note: string }[] = [
  {
    id: "epochA",
    label: "512×512 Epoch A",
    note: "Simulated reference sky tile with background stars, sensor noise, and initial candidate position.",
  },
  {
    id: "epochB",
    label: "512×512 Epoch B",
    note: "Aligned target sky tile after FFT sub-pixel registration showing candidate displacement.",
  },
  {
    id: "difference",
    label: "Difference Image",
    note: "Residual subtraction isolating flux change (+dipole signature) while stationary stars cancel out.",
  },
  {
    id: "hypothesis",
    label: "Hypothesis Overlay",
    note: "COSMOS multi-hypothesis triage: Moving Candidate (0.78 confidence) vs Artifact vs Stationary.",
  },
];

export default function CosmosFitsVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<FitsViewMode>("hypothesis");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 512;
    const H = 512;

    // Dark observatory canvas
    ctx.fillStyle = "#06080E";
    ctx.fillRect(0, 0, W, H);

    // Deterministic starfield & sensor noise
    let seed = 51208;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Subtle detector background noise
    for (let i = 0; i < 2400; i++) {
      const x = Math.floor(rand() * W);
      const y = Math.floor(rand() * H);
      const v = Math.floor(15 + rand() * (mode === "difference" ? 28 : 22));
      ctx.fillStyle = `rgba(${v}, ${v + 14}, ${v + 38}, 0.45)`;
      ctx.fillRect(x, y, 1, 1);
    }

    // 512x512 coordinate grid lines
    ctx.strokeStyle = "rgba(96, 165, 250, 0.12)";
    ctx.lineWidth = 1;
    for (let g = 64; g < W; g += 64) {
      ctx.beginPath();
      ctx.moveTo(g, 0);
      ctx.lineTo(g, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, g);
      ctx.lineTo(W, g);
      ctx.stroke();
    }

    // Stationary stars (canceled in difference view)
    const stars = Array.from({ length: 42 }, () => ({
      x: 32 + rand() * (W - 64),
      y: 32 + rand() * (H - 64),
      r: 1.4 + rand() * 2.8,
      b: 0.45 + rand() * 0.55,
    }));

    stars.forEach((s) => {
      if (mode === "difference") {
        // Faint subtraction residual ring
        ctx.strokeStyle = "rgba(96, 165, 250, 0.16)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r + 1.5, 0, Math.PI * 2);
        ctx.stroke();
        return;
      }
      const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.2);
      grad.addColorStop(0, `rgba(241, 245, 249, ${s.b})`);
      grad.addColorStop(0.45, `rgba(96, 165, 250, ${s.b * 0.45})`);
      grad.addColorStop(1, "rgba(6, 8, 14, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Moving candidate positions in 512x512 pixel space
    const posA = { x: 214, y: 278 };
    const posB = { x: 278, y: 224 };

    const drawSource = (x: number, y: number, color: string, radius: number) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.5);
      g.addColorStop(0, "#F1F5F9");
      g.addColorStop(0.35, color);
      g.addColorStop(1, "rgba(6, 8, 14, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, radius * 3.5, 0, Math.PI * 2);
      ctx.fill();
    };

    if (mode === "epochA") {
      drawSource(posA.x, posA.y, "rgba(96, 165, 250, 0.85)", 4.2);
    } else if (mode === "epochB") {
      drawSource(posB.x, posB.y, "rgba(37, 99, 235, 0.9)", 4.2);
    } else if (mode === "difference") {
      // Negative Epoch A lobe + Positive Epoch B lobe
      drawSource(posA.x, posA.y, "rgba(225, 29, 72, 0.78)", 4.2);
      drawSource(posB.x, posB.y, "rgba(96, 165, 250, 0.95)", 4.5);
    } else {
      drawSource(posA.x, posA.y, "rgba(225, 29, 72, 0.65)", 3.8);
      drawSource(posB.x, posB.y, "rgba(96, 165, 250, 0.95)", 4.4);

      // Motion vector & WCS reticle
      ctx.strokeStyle = "#E11D48";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(posA.x, posA.y);
      ctx.lineTo(posB.x, posB.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "#60A5FA";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(posB.x - 18, posB.y - 18, 36, 36);

      ctx.fillStyle = "#F1F5F9";
      ctx.font = "11px monospace";
      ctx.fillText("CANDIDATE Δpx=(+64,-54)", posB.x + 24, posB.y - 4);
      ctx.fillStyle = "#60A5FA";
      ctx.fillText("WCS: RA/Dec Mapped · Status: Candidate", posB.x + 24, posB.y + 12);
    }

    // Cosmic ray artifact sample in corner
    if (mode === "difference" || mode === "hypothesis") {
      ctx.strokeStyle = "rgba(225, 29, 72, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(395, 110);
      ctx.lineTo(405, 121);
      ctx.stroke();
      if (mode === "hypothesis") {
        ctx.fillStyle = "#E11D48";
        ctx.font = "10px monospace";
        ctx.fillText("REJECTED: Sharp Artifact", 342, 98);
      }
    }

    // Frame HUD
    ctx.fillStyle = "rgba(8, 9, 13, 0.82)";
    ctx.fillRect(10, 10, 226, 26);
    ctx.strokeStyle = "rgba(37, 99, 235, 0.5)";
    ctx.strokeRect(10, 10, 226, 26);
    ctx.fillStyle = "#60A5FA";
    ctx.font = "11px monospace";
    ctx.fillText("512×512 FITS PIPELINE SIMULATION", 20, 27);
  }, [mode]);

  const activeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <div className="border border-[#2563EB]/30 bg-[#08090D]/90 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C2230] pb-4">
        <div className="flex items-center gap-2.5">
          <Telescope className="h-4 w-4 text-[#60A5FA]" />
          <span className="font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
            512 × 512 FITS Difference-Imaging Visualizer
          </span>
        </div>
        <span className="border border-[#E11D48]/40 bg-[#E11D48]/10 px-2.5 py-0.5 font-display text-[9px] tracking-[0.18em] text-[#E11D48] uppercase">
          Synthetic Pipeline Demo
        </span>
      </div>

      <div className="mt-5 grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden border border-[#2563EB]/35 bg-[#06080E]">
            <canvas
              ref={canvasRef}
              width={512}
              height={512}
              className="block aspect-square w-full"
              aria-label="Interactive 512 by 512 FITS pipeline visualization"
            />
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="grid grid-cols-2 gap-2">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`border px-3 py-2.5 text-left font-display text-[10px] tracking-[0.14em] uppercase transition-colors ${
                  mode === m.id
                    ? "border-[#2563EB] bg-[#2563EB] text-[#F1F5F9]"
                    : "border-[#1C2230] bg-[#151923] text-[#9299A8] hover:border-[#60A5FA]/50 hover:text-[#F1F5F9]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="border border-[#1C2230] bg-[#151923]/80 p-4">
            <p className="font-display text-[10px] tracking-[0.2em] text-[#60A5FA] uppercase">
              Stage Explanation
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#F1F5F9]/90">
              {activeMeta.note}
            </p>
          </div>

          <div className="space-y-2 border border-[#1C2230] bg-[#151923]/60 p-4 text-xs">
            <p className="font-display text-[10px] tracking-[0.2em] text-[#9299A8] uppercase">
              Repository Evidence Modules (`sirpranav08-cmyk/cosmos`)
            </p>
            <ul className="space-y-1 text-[#F1F5F9]/80">
              <li>• `science_engine/fits_reader.py` &amp; `alignment.py` (FFT cross-corr)</li>
              <li>• `science_engine/difference.py` &amp; `wcs_mapper.py` (Astropy WCS)</li>
              <li>• `reasoning/evidence.py` &amp; `test_artifact_evidence.py`</li>
            </ul>
            <p className="pt-1 text-[11px] text-[#9299A8]">
              Note: Visualizes the 512×512 prototype pipeline with synthetic starfield
              fixtures; no confirmed astronomical discoveries or NASA/SPHEREx affiliation are claimed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
