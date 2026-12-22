"use client";

import React, { Component, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";
import RKMonogram from "./RKMonogram";
import AtmosphericStage from "./AtmosphericStage";
import WorldSculptures from "./WorldSculptures";

interface ErrorBoundaryState {
  hasError: boolean;
}

class StageErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const COL_OBSIDIAN = new THREE.Color("#08090D");
const COL_GRAPHITE = new THREE.Color("#0D121D");
const COL_CYBER_DARK = new THREE.Color("#140B12");
const COL_COSMOS = new THREE.Color("#060811");
const COL_ICE = new THREE.Color("#60A5FA");
const COL_ELECTRIC = new THREE.Color("#2563EB");
const COL_CRIMSON = new THREE.Color("#E11D48");

function CameraAndLightingRig({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, scene } = useThree();
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const tempBg = useRef(new THREE.Color("#08090D"));
  const tempLight = useRef(new THREE.Color("#E11D48"));

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const intro = sceneState.introProgress;
    const easedIntro = 1 - Math.pow(1 - intro, 3);
    const heroOut = sceneState.heroOut;
    const portraitIn = sceneState.portraitIn;
    const worldsIn = sceneState.worldsIn;
    const contactIn = sceneState.contactIn;

    const introStartZ = reducedMotion ? 6.4 : 9.8;
    const introStartY = reducedMotion ? 0 : 0.95;
    const introStartX = reducedMotion ? 0 : -0.9;

    const baseZ = THREE.MathUtils.lerp(introStartZ, 6.4, easedIntro);
    const scrollZ =
      baseZ +
      heroOut * 1.15 -
      portraitIn * 0.45 +
      worldsIn * 0.25 -
      contactIn * 0.6;

    const targetX =
      THREE.MathUtils.lerp(introStartX, 0, easedIntro) +
      (reducedMotion ? 0 : sceneState.pointerX * 0.28);
    const targetY =
      THREE.MathUtils.lerp(introStartY, 0, easedIntro) +
      (reducedMotion ? 0 : sceneState.pointerY * 0.18 + Math.sin(t * 0.28) * 0.035);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.055);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.055);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, scrollZ, 0.055);
    camera.lookAt(0, 0, 0);

    // Evolve background & fog mood across chapters
    tempBg.current.copy(COL_OBSIDIAN);
    if (portraitIn > 0) {
      tempBg.current.lerp(COL_GRAPHITE, portraitIn * 0.55);
    }
    if (worldsIn > 0) {
      const worldMix =
        sceneState.activeWorld === "cybertrace"
          ? COL_CYBER_DARK
          : sceneState.activeWorld === "cosmos"
          ? COL_COSMOS
          : COL_GRAPHITE;
      tempBg.current.lerp(worldMix, Math.min(1, worldsIn * 0.72));
    }
    if (contactIn > 0) {
      tempBg.current.lerp(COL_OBSIDIAN, contactIn * 0.85);
    }

    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(tempBg.current, 0.045);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.lerp(tempBg.current, 0.045);
    }

    if (keyLightRef.current) {
      keyLightRef.current.position.x =
        THREE.MathUtils.lerp(5.5, -4.0, portraitIn * 0.7) + worldsIn * 2.5;
      keyLightRef.current.intensity =
        THREE.MathUtils.lerp(2.6, 2.0, worldsIn * 0.4) * (0.45 + 0.55 * easedIntro);
    }
    if (rimLightRef.current) {
      tempLight.current
        .copy(COL_CRIMSON)
        .lerp(
          worldsIn > 0.3 && sceneState.activeWorld === "cosmos" ? COL_ICE : COL_CRIMSON,
          0.35
        );
      rimLightRef.current.color.lerp(tempLight.current, 0.06);
      rimLightRef.current.intensity =
        14 + (reducedMotion ? 0 : Math.sin(t * 0.55) * 1.4);
    }
    if (fillLightRef.current) {
      fillLightRef.current.color.lerp(
        worldsIn > 0.3 && sceneState.activeWorld === "cybertrace"
          ? COL_CRIMSON
          : COL_ELECTRIC,
        0.05
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.38} color="#151923" />
      <directionalLight
        ref={keyLightRef}
        position={[5.5, 4.2, 4]}
        intensity={2.6}
        color="#60A5FA"
      />
      <pointLight
        ref={rimLightRef}
        position={[-4.5, -1.8, -1.6]}
        intensity={14}
        distance={14}
        color="#E11D48"
      />
      <pointLight
        ref={fillLightRef}
        position={[0.5, 4.8, 2.2]}
        intensity={9}
        distance={12}
        color="#2563EB"
      />
    </>
  );
}

function StaticObsidianFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08090D]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_62%_28%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(ellipse_at_24%_76%,rgba(225,29,72,0.11),transparent_50%),linear-gradient(180deg,#08090D_0%,#151923_55%,#08090D_100%)]" />
      <div className="absolute inset-0 flex items-center justify-center opacity-15">
        <svg viewBox="0 0 240 160" className="w-[340px] max-w-[72vw]" fill="none">
          <circle cx="120" cy="80" r="72" stroke="#2563EB" strokeWidth="0.7" strokeDasharray="3 5" />
          <text
            x="120"
            y="102"
            textAnchor="middle"
            fontFamily="serif"
            fontSize="74"
            letterSpacing="6"
            fill="#F1F5F9"
          >
            RK
          </text>
        </svg>
      </div>
    </div>
  );
}

export default function ExperienceStage({
  isMobile,
  reducedMotion,
  webglSupported,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  webglSupported: boolean;
}) {
  const [contextLost, setContextLost] = useState(false);

  if (!webglSupported || contextLost) {
    return <StaticObsidianFallback />;
  }

  return (
    <StageErrorBoundary fallback={<StaticObsidianFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08090D]"
      >
        <Canvas
          camera={{ position: [0, 0, 6.4], fov: 38, near: 0.1, far: 40 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          gl={{
            antialias: !isMobile,
            alpha: false,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener("webglcontextlost", handleLost, { once: true });
          }}
        >
          <color attach="background" args={["#08090D"]} />
          <fog attach="fog" args={["#08090D", 5.5, 16]} />

          <CameraAndLightingRig reducedMotion={reducedMotion} />
          <AtmosphericStage isMobile={isMobile} reducedMotion={reducedMotion} />
          <RKMonogram reducedMotion={reducedMotion} />
          <WorldSculptures reducedMotion={reducedMotion} />

          <Environment resolution={128} frames={1} environmentIntensity={0.62}>
            <Lightformer
              form="rect"
              intensity={3.2}
              color="#60A5FA"
              position={[6, 5, 4]}
              scale={[8, 4, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#F1F5F9"
              position={[-6, 3, 2]}
              scale={[5, 8, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={2.4}
              color="#E11D48"
              position={[0, -4, 3]}
              scale={6}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.0}
              color="#2563EB"
              position={[0, 6, -5]}
              scale={[10, 3, 1]}
              target={[0, 0, 0]}
            />
          </Environment>
        </Canvas>

        {/* Subtle editorial vignette to preserve crisp typography contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_22%,rgba(8,9,13,0.78)_92%)]" />
      </div>
    </StageErrorBoundary>
  );
}
