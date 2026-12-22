"use client";

import { useState } from "react";
import { ArrowRight, Cpu, Layers, ShieldAlert } from "lucide-react";
import type { ArchitectureFlow, ArchitectureNode, WorldId } from "@/data/portfolioData";

const CYBERTRACE_AGENTS = [
  { id: "01", name: "Artifact Parser", scope: "Normalizes raw logs, JSON dumps, and file metadata." },
  { id: "02", name: "Metadata Extractor", scope: "Extracts timestamps, headers, hashes, and provenance tags." },
  { id: "03", name: "Timeline Builder", scope: "Orders events chronologically and flags sequence gaps." },
  { id: "04", name: "Entity Graph Mapper", scope: "Maps IP, domain, handle, and artifact relationships." },
  { id: "05", name: "Pattern Correlator", scope: "Cross-references recurring indicators across case slices." },
  { id: "06", name: "Anomaly Screener", scope: "Highlights statistical outliers in frequency and timing." },
  { id: "07", name: "Text / NLP Analyst", scope: "Clusters communication patterns and extracted text snippets." },
  { id: "08", name: "Provenance Auditor", scope: "Verifies trace links back to original evidence lines." },
  { id: "09", name: "Explainability Narrator", scope: "Formats human-readable rationale without black-box claims." },
  { id: "10", name: "Case Reporter", scope: "Compiles structured evidence packets for human analyst sign-off." },
];

export default function ArchitectureDiagram({
  projectId,
  nodes,
  flows,
}: {
  projectId: WorldId;
  nodes: ArchitectureNode[];
  flows: ArchitectureFlow[];
}) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(nodes[0]?.id ?? "");
  const [selectedAgentIdx, setSelectedAgentIdx] = useState<number>(0);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];
  const connectedFlows = flows.filter(
    (f) => f.from === selectedNode?.id || f.to === selectedNode?.id
  );

  return (
    <div className="border border-[#2563EB]/30 bg-[#08090D]/90 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C2230] pb-4">
        <div className="flex items-center gap-2.5">
          <Layers className="h-4 w-4 text-[#60A5FA]" />
          <span className="font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
            Interactive System Architecture
          </span>
        </div>
        <span className="font-display text-[10px] tracking-[0.18em] text-[#9299A8] uppercase">
          Select any node to inspect data flow
        </span>
      </div>

      {/* Interactive Node Pipeline */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, index) => {
          const isSelected = node.id === selectedNode?.id;
          const borderAccent =
            node.accent === "red"
              ? isSelected
                ? "border-[#E11D48] bg-[#E11D48]/12"
                : "border-[#E11D48]/35 bg-[#151923]/80 hover:border-[#E11D48]/70"
              : node.accent === "ice"
              ? isSelected
                ? "border-[#60A5FA] bg-[#2563EB]/15"
                : "border-[#60A5FA]/30 bg-[#151923]/80 hover:border-[#60A5FA]/65"
              : isSelected
              ? "border-[#2563EB] bg-[#2563EB]/18"
              : "border-[#2563EB]/30 bg-[#151923]/80 hover:border-[#2563EB]/70";

          const badgeColor =
            node.accent === "red"
              ? "text-[#E11D48]"
              : node.accent === "ice"
              ? "text-[#60A5FA]"
              : "text-[#2563EB]";

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              className={`group relative border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${borderAccent}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`font-display text-[9px] tracking-[0.22em] uppercase ${badgeColor}`}>
                  {String(index + 1).padStart(2, "0")} · {node.layer}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected
                      ? node.accent === "red"
                        ? "bg-[#E11D48]"
                        : "bg-[#60A5FA]"
                      : "bg-[#9299A8]/40"
                  }`}
                />
              </div>
              <p className="mt-2 font-display text-sm font-medium text-[#F1F5F9]">
                {node.label}
              </p>
              <p className="mt-1 font-sans text-xs text-[#9299A8]">{node.role}</p>
            </button>
          );
        })}
      </div>

      {/* Selected Node Connection Inspector */}
      {selectedNode && (
        <div className="mt-5 border border-[#1C2230] bg-[#151923]/75 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase">
              Active Node: <span className="text-[#60A5FA]">{selectedNode.label}</span>
            </span>
            <span className="font-display text-[10px] tracking-[0.18em] text-[#9299A8] uppercase">
              Layer: {selectedNode.layer}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {connectedFlows.length > 0 ? (
              connectedFlows.map((flow) => {
                const fromLabel =
                  nodes.find((n) => n.id === flow.from)?.label ?? flow.from;
                const toLabel = nodes.find((n) => n.id === flow.to)?.label ?? flow.to;
                return (
                  <div
                    key={`${flow.from}-${flow.to}`}
                    className="inline-flex flex-wrap items-center gap-2 border border-[#2563EB]/30 bg-[#08090D]/80 px-3 py-1.5 text-xs text-[#F1F5F9]"
                  >
                    <span className="text-[#9299A8]">{fromLabel}</span>
                    <ArrowRight className="h-3 w-3 text-[#60A5FA]" />
                    <span className="text-[#F1F5F9]">{toLabel}</span>
                    <span className="border-l border-[#1C2230] pl-2 font-display text-[10px] text-[#60A5FA]">
                      {flow.label}
                    </span>
                  </div>
                );
              })
            ) : (
              <span className="text-xs text-[#9299A8]">Terminal pipeline stage.</span>
            )}
          </div>
        </div>
      )}

      {/* Specialized 10-Agent Supervisor Topology for CYBERTRACE AI */}
      {projectId === "cybertrace" && (
        <div className="mt-6 border-t border-[#1C2230] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-[#E11D48]" />
              <span className="font-display text-[10px] tracking-[0.22em] text-[#F1F5F9] uppercase">
                10-Agent Central Supervisor Topology (Concept)
              </span>
            </div>
            <span className="font-display text-[10px] tracking-[0.16em] text-[#9299A8] uppercase">
              Local AI · Human Oversight Required
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {CYBERTRACE_AGENTS.map((agent, idx) => {
              const active = idx === selectedAgentIdx;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedAgentIdx(idx)}
                  className={`border px-2.5 py-2 text-left transition-colors ${
                    active
                      ? "border-[#E11D48] bg-[#E11D48]/15 text-[#F1F5F9]"
                      : "border-[#1C2230] bg-[#151923]/60 text-[#9299A8] hover:border-[#2563EB]/60 hover:text-[#F1F5F9]"
                  }`}
                >
                  <span className="block font-display text-[9px] tracking-[0.18em] text-[#60A5FA]">
                    AGENT {agent.id}
                  </span>
                  <span className="mt-0.5 block font-display text-[11px] font-medium leading-snug">
                    {agent.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-start gap-3 border border-[#E11D48]/30 bg-[#151923]/85 p-3.5 text-xs">
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
            <div>
              <p className="font-display text-[11px] font-medium text-[#F1F5F9]">
                Agent {CYBERTRACE_AGENTS[selectedAgentIdx].id}:{" "}
                {CYBERTRACE_AGENTS[selectedAgentIdx].name}
              </p>
              <p className="mt-1 text-[#9299A8]">
                {CYBERTRACE_AGENTS[selectedAgentIdx].scope} Reports structured evidence back to
                the central supervisor for human analyst review.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
