import type { WorldId } from "@/data/portfolioData";

export type ChapterId =
  | "prologue"
  | "architect"
  | "worlds"
  | "trajectory"
  | "recognition"
  | "dialogue";

export interface SceneState {
  /** Normalized overall page scroll progress [0..1] */
  scrollProgress: number;
  /** Instantaneous smoothed Lenis scroll velocity */
  velocity: number;
  /** Cinematic opening sequence progress [0..1] */
  introProgress: number;
  /** Whether the opening curtain has completed */
  introComplete: boolean;
  /** Active chapter id */
  chapter: ChapterId;
  /** Continuous act progress inside each section */
  heroOut: number;       // 0 at top, 1 once scrolled past hero
  portraitIn: number;    // 0 -> 1 across portrait section
  worldsIn: number;      // 0 -> 1 across worlds section
  worldsProgress: number;// 0 -> 1 position inside project worlds
  contactIn: number;     // 0 -> 1 approaching footer
  /** Active 3D project world sculpture shown in stage */
  activeWorld: WorldId;
  /** Subtle normalized pointer [-1..1] */
  pointerX: number;
  pointerY: number;
  /** Whether modal drawer is open (softens background camera) */
  modalOpen: boolean;
}

export const sceneState: SceneState = {
  scrollProgress: 0,
  velocity: 0,
  introProgress: 0,
  introComplete: false,
  chapter: "prologue",
  heroOut: 0,
  portraitIn: 0,
  worldsIn: 0,
  worldsProgress: 0,
  contactIn: 0,
  activeWorld: "veronica",
  pointerX: 0,
  pointerY: 0,
  modalOpen: false,
};

export interface ChapterMeta {
  id: ChapterId;
  roman: string;
  label: string;
  href: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: "prologue", roman: "I", label: "Prologue", href: "#top" },
  { id: "architect", roman: "II", label: "Architect", href: "#architect" },
  { id: "worlds", roman: "III", label: "Worlds", href: "#worlds" },
  { id: "trajectory", roman: "IV", label: "Trajectory", href: "#experience" },
  { id: "recognition", roman: "V", label: "Honors", href: "#honors" },
  { id: "dialogue", roman: "VI", label: "Dialogue", href: "#contact" },
];
