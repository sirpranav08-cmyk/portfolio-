"use client";

import { useEffect, useState } from "react";

export interface ExperiencePrefs {
  reducedMotion: boolean;
  isMobile: boolean;
  isTouch: boolean;
  webglSupported: boolean;
  mounted: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useExperiencePrefs(): ExperiencePrefs {
  const [prefs, setPrefs] = useState<ExperiencePrefs>({
    reducedMotion: false,
    isMobile: false,
    isTouch: false,
    webglSupported: true,
    mounted: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const touchQuery = window.matchMedia("(pointer: coarse)");

    const update = () => {
      setPrefs({
        reducedMotion: motionQuery.matches,
        isMobile: mobileQuery.matches,
        isTouch: touchQuery.matches,
        webglSupported: detectWebGL(),
        mounted: true,
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    touchQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
      touchQuery.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}
