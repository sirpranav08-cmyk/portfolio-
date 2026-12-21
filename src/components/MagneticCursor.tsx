"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { sceneState } from "@/lib/sceneState";

export default function MagneticCursor({
  enabled,
}: {
  enabled: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressing, setPressing] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 42, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 42, mass: 0.25 });

  const ringX = useSpring(mouseX, { stiffness: 210, damping: 28, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 210, damping: 28, mass: 0.55 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      // Feed normalized pointer directly to 3D Experience Stage
      sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("[data-cursor]") as HTMLElement | null;
      if (interactive) {
        setLabel(interactive.getAttribute("data-cursor") || "");
      } else if (target?.closest("a, button")) {
        setLabel("");
      } else {
        setLabel(null);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressing(true);
    const handleUp = () => setPressing(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isHovering = label !== null;
  const hasText = Boolean(label);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Precision inner dot */}
      <motion.div
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? (hasText ? 0 : 1) : 0,
          scale: pressing ? 0.55 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#E8D5B5] shadow-[0_0_10px_rgba(232,213,181,0.8)]"
      />

      {/* Trailing magnetic ring / contextual badge */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hasText ? 92 : isHovering ? 52 : 34,
          height: hasText ? 34 : isHovering ? 52 : 34,
          scale: pressing ? 0.88 : 1,
          borderColor: isHovering
            ? "rgba(232, 213, 181, 0.72)"
            : "rgba(201, 166, 107, 0.38)",
          backgroundColor: hasText
            ? "rgba(33, 23, 19, 0.88)"
            : isHovering
            ? "rgba(201, 166, 107, 0.08)"
            : "rgba(33, 23, 19, 0)",
        }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        <AnimatePresence mode="wait">
          {hasText && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.15 }}
              className="font-display text-[9px] font-medium tracking-[0.22em] text-[#E8D5B5] uppercase"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
