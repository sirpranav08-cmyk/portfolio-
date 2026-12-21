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

const COL_ESPRESSO = new THREE.Color("#211713");
const COL_MOCHA = new THREE.Color("#2E2019");
const COL_AMBER_DARK = new THREE.Color("#291811");
const COL_COSMOS = new THREE.Color("#1A120E");
const COL_GOLD = new THREE.Color("#E8D5B5");
const COL_AMBER = new THREE.Color("#BF6035");
const COL_WARM_GOLD = new THREE.Color("#C9A66B");

function CameraAndLightingRig({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, scene } = useThree();
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const tempBg = useRef(new THREE.Color("#211713"));
  const tempLight = useRef(new THREE.Color("#E8D5B5"));

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const intro = sceneState.introProgress;
    const easedIntro = 1 - Math.pow(1 - intro, 3);
    const heroOut = sceneState.heroOut;
    const portraitIn = sceneState.portraitIn;
    const worldsIn = sceneState.worldsIn;
    const contactIn = sceneState.contactIn;

    // Cinematic opening camera sweep -> calm scroll-linked framing
    const introStartZ = reducedMotion ? 6.4 : 10.6;
    const introStartY = reducedMotion ? 0 : 1.15;
    const introStartX = reducedMotion ? 0 : -1.1;

    const baseZ = THREE.MathUtils.lerp(introStartZ, 6.4, easedIntro);
    const scrollZ =
      baseZ +
      heroOut * 1.1 -
      portraitIn * 0.45 +
      worldsIn * 0.25 -
      contactIn * 0.65;

    const targetX =
      THREE.MathUtils.lerp(introStartX, 0, easedIntro) +
      (reducedMotion ? 0 : sceneState.pointerX * 0.34);
    const targetY =
      THREE.MathUtils.lerp(introStartY, 0, easedIntro) +
      (reducedMotion ? 0 : sceneState.pointerY * 0.22 + Math.sin(t * 0.28) * 0.04);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.055);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.055);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, scrollZ, 0.055);
    camera.lookAt(0, 0, 0);

    // Evolve background & fog mood across chapters
    tempBg.current.copy(COL_ESPRESSO);
    if (portraitIn > 0) {
      tempBg.current.lerp(COL_MOCHA, portraitIn * 0.65);
    }
    if (worldsIn > 0) {
      const worldMix =
        sceneState.activeWorld === "cybertrace"
          ? COL_AMBER_DARK
          : sceneState.activeWorld === "cosmos"
          ? COL_COSMOS
          : COL_MOCHA;
      tempBg.current.lerp(worldMix, Math.min(1, worldsIn * 0.7));
    }
    if (contactIn > 0) {
      tempBg.current.lerp(COL_ESPRESSO, contactIn * 0.8);
    }

    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(tempBg.current, 0.045);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.lerp(tempBg.current, 0.045);
    }

    // Lighting choreography synced to scroll
    if (keyLightRef.current) {
      keyLightRef.current.position.x = THREE.MathUtils.lerp(5.5, -4.0, portraitIn * 0.7) + worldsIn * 2.5;
      keyLightRef.current.intensity = THREE.MathUtils.lerp(2.8, 2.2, worldsIn * 0.4) * (0.4 + 0.6 * easedIntro);
    }
    if (rimLightRef.current) {
      tempLight.current.copy(COL_AMBER).lerp(COL_GOLD, contactIn * 0.55);
      rimLightRef.current.color.lerp(tempLight.current, 0.06);
      rimLightRef.current.intensity = 16 + Math.sin(t * 0.6) * (reducedMotion ? 0 : 1.5);
    }
    if (fillLightRef.current) {
      fillLightRef.current.color.lerp(
        worldsIn > 0.3 && sceneState.activeWorld === "cybertrace" ? COL_AMBER : COL_WARM_GOLD,
        0.05
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.42} color="#3B2922" />
      <directionalLight
        ref={keyLightRef}
        position={[5.5, 4.2, 4]}
        intensity={2.8}
        color="#E8D5B5"
      />
      <pointLight
        ref={rimLightRef}
        position={[-4.5, -1.8, -1.6]}
        intensity={16}
        distance={14}
        color="#BF6035"
      />
      <pointLight
        ref={fillLightRef}
        position={[0.5, 4.8, 2.2]}
        intensity={8}
        distance={12}
        color="#C9A66B"
      />
    </>
  );
}

function StaticLuxuryFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#211713]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_30%,rgba(201,166,107,0.18),transparent_55%),radial-gradient(ellipse_at_25%_75%,rgba(191,96,53,0.14),transparent_50%),linear-gradient(180deg,#211713_0%,#3B2922_55%,#211713_100%)]" />
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <svg viewBox="0 0 240 160" className="w-[340px] max-w-[72vw]" fill="none">
          <circle cx="120" cy="80" r="72" stroke="#C9A66B" strokeWidth="0.7" strokeDasharray="3 5" />
          <text
            x="120"
            y="102"
            textAnchor="middle"
            fontFamily="serif"
            fontSize="74"
            letterSpacing="6"
            fill="#E8D5B5"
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
    return <StaticLuxuryFallback />;
  }

  return (
    <StageErrorBoundary fallback={<StaticLuxuryFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#211713]"
      >
        <Canvas
          camera={{ position: [0, 0, 6.4], fov: 38, near: 0.1, far: 40 }}
          dpr={isMobile ? [1, 1.4] : [1, 1.9]}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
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
          <color attach="background" args={["#211713"]} />
          <fog attach="fog" args={["#211713", 5.5, 16]} />

          <CameraAndLightingRig reducedMotion={reducedMotion} />
          <AtmosphericStage isMobile={isMobile} reducedMotion={reducedMotion} />
          <RKMonogram reducedMotion={reducedMotion} />
          <WorldSculptures reducedMotion={reducedMotion} />

          {/* Self-contained procedural luxury studio reflections (no CDN fetch) */}
          <Environment resolution={256} frames={1} environmentIntensity={0.65}>
            <Lightformer
              form="rect"
              intensity={3.5}
              color="#E8D5B5"
              position={[6, 5, 4]}
              scale={[8, 4, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#F5EFE5"
              position={[-6, 3, 2]}
              scale={[5, 8, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={2.6}
              color="#BF6035"
              position={[0, -4, 3]}
              scale={6}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#C9A66B"
              position={[0, 6, -5]}
              scale={[10, 3, 1]}
              target={[0, 0, 0]}
            />
          </Environment>
        </Canvas>

        {/* Subtle editorial vignette to ensure crisp typography contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_22%,rgba(33,23,19,0.72)_92%)]" />
      </div>
    </StageErrorBoundary>
  );
}
