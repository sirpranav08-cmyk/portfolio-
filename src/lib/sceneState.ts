import type { WorldId } from "@/data/portfolioData";

export type ChapterId =
  | "home"
  | "about"
  | "projects"
  | "experience"
  | "research"
  | "certifications"
  | "hackathons"
  | "achievements"
  | "leadership"
  | "contact";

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
  /** Continuous act progress inside key 3D-driven sections */
  heroOut: number;
  portraitIn: number;
  worldsIn: number;
  worldsProgress: number;
  contactIn: number;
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
  chapter: "home",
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
  index: string;
  label: string;
  href: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: "home", index: "01", label: "Home", href: "#home" },
  { id: "about", index: "02", label: "About", href: "#about" },
  { id: "projects", index: "03", label: "Projects", href: "#projects" },
  { id: "experience", index: "04", label: "Experience", href: "#experience" },
  { id: "research", index: "05", label: "Research", href: "#research" },
  { id: "certifications", index: "06", label: "Credentials", href: "#certifications" },
  { id: "hackathons", index: "07", label: "Hackathons", href: "#hackathons" },
  { id: "achievements", index: "08", label: "Recognition", href: "#achievements" },
  { id: "leadership", index: "09", label: "Leadership", href: "#leadership" },
  { id: "contact", index: "10", label: "Contact", href: "#contact" },
];
