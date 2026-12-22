"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";
import { createBrushedMetalMaps } from "@/lib/proceduralTextures";

function buildMonogramGeometries() {
  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.042,
    bevelSize: 0.032,
    bevelSegments: 5,
    curveSegments: 28,
  };

  const rShape = new THREE.Shape();
  rShape.moveTo(-1.18, -0.82);
  rShape.lineTo(-0.92, -0.82);
  rShape.lineTo(-0.92, -0.06);
  rShape.lineTo(-0.62, -0.06);
  rShape.lineTo(-0.24, -0.82);
  rShape.lineTo(0.06, -0.82);
  rShape.lineTo(-0.36, -0.02);
  rShape.bezierCurveTo(-0.08, 0.06, 0.04, 0.26, 0.04, 0.44);
  rShape.bezierCurveTo(0.04, 0.72, -0.18, 0.86, -0.56, 0.86);
  rShape.lineTo(-1.18, 0.86);
  rShape.closePath();

  const rHole = new THREE.Path();
  rHole.moveTo(-0.92, 0.14);
  rHole.lineTo(-0.56, 0.14);
  rHole.bezierCurveTo(-0.32, 0.14, -0.22, 0.26, -0.22, 0.41);
  rHole.bezierCurveTo(-0.22, 0.56, -0.34, 0.65, -0.56, 0.65);
  rHole.lineTo(-0.92, 0.65);
  rHole.closePath();
  rShape.holes.push(rHole);

  const kStem = new THREE.Shape();
  kStem.moveTo(0.24, -0.82);
  kStem.lineTo(0.49, -0.82);
  kStem.lineTo(0.49, 0.86);
  kStem.lineTo(0.24, 0.86);
  kStem.closePath();

  const kArms = new THREE.Shape();
  kArms.moveTo(0.48, 0.02);
  kArms.lineTo(0.98, 0.86);
  kArms.lineTo(1.25, 0.86);
  kArms.lineTo(0.71, 0.02);
  kArms.lineTo(1.28, -0.82);
  kArms.lineTo(0.99, -0.82);
  kArms.lineTo(0.48, -0.08);
  kArms.closePath();

  const barShape = new THREE.Shape();
  barShape.moveTo(-1.32, 0.96);
  barShape.lineTo(1.32, 0.96);
  barShape.lineTo(1.32, 1.0);
  barShape.lineTo(-1.32, 1.0);
  barShape.closePath();

  const barBottomShape = new THREE.Shape();
  barBottomShape.moveTo(-1.32, -0.96);
  barBottomShape.lineTo(1.32, -0.96);
  barBottomShape.lineTo(1.32, -0.92);
  barBottomShape.lineTo(-1.32, -0.92);
  barBottomShape.closePath();

  const rGeo = new THREE.ExtrudeGeometry(rShape, extrudeSettings);
  const kStemGeo = new THREE.ExtrudeGeometry(kStem, extrudeSettings);
  const kArmsGeo = new THREE.ExtrudeGeometry(kArms, extrudeSettings);
  const thinExtrude: THREE.ExtrudeGeometryOptions = {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  };
  const barTopGeo = new THREE.ExtrudeGeometry(barShape, thinExtrude);
  const barBotGeo = new THREE.ExtrudeGeometry(barBottomShape, thinExtrude);

  [rGeo, kStemGeo, kArmsGeo].forEach((g) => g.translate(0, 0, -0.12));
  [barTopGeo, barBotGeo].forEach((g) => g.translate(0, 0, -0.03));

  return { rGeo, kStemGeo, kArmsGeo, barTopGeo, barBotGeo };
}

export default function RKMonogram({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const monogramRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const crimsonRingRef = useRef<THREE.Mesh>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);

  const geos = useMemo(() => buildMonogramGeometries(), []);
  const maps = useMemo(() => createBrushedMetalMaps(256), []);

  useEffect(() => {
    return () => {
      geos.rGeo.dispose();
      geos.kStemGeo.dispose();
      geos.kArmsGeo.dispose();
      geos.barTopGeo.dispose();
      geos.barBotGeo.dispose();
      maps.dispose();
    };
  }, [geos, maps]);

  const tickCount = 72;
  useEffect(() => {
    const mesh = ticksRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const radius = 2.48;
      dummy.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0
      );
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(isMajor ? 1.9 : 1, isMajor ? 1.4 : 0.75, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const heroOut = sceneState.heroOut;
    const portraitIn = sceneState.portraitIn;
    const worldsIn = sceneState.worldsIn;
    const contactIn = sceneState.contactIn;
    const intro = sceneState.introProgress;

    if (!rootRef.current || !monogramRef.current) return;

    const scrollScale = THREE.MathUtils.lerp(
      1.04,
      0.52,
      THREE.MathUtils.smoothstep(heroOut, 0, 1)
    );
    const introScale = THREE.MathUtils.lerp(0.84, 1.0, THREE.MathUtils.smoothstep(intro, 0, 1));
    const contactBoost = THREE.MathUtils.smoothstep(contactIn, 0.15, 0.95) * 0.42;
    const worldFade = 1 - THREE.MathUtils.smoothstep(worldsIn, 0.08, 0.42) * 0.65;

    const targetScale = (scrollScale * introScale + contactBoost) * Math.max(0.28, worldFade);
    rootRef.current.scale.setScalar(
      THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.08)
    );

    const targetX =
      THREE.MathUtils.lerp(0, -2.05, portraitIn * (1 - worldsIn * 0.8)) *
      (1 - contactIn);
    const targetY =
      THREE.MathUtils.lerp(0.06, 0.5, heroOut * 0.6) * (1 - contactIn) +
      (reducedMotion ? 0 : Math.sin(t * 0.45) * 0.045);
    const targetZ =
      THREE.MathUtils.lerp(-0.4, -2.9, heroOut) +
      THREE.MathUtils.smoothstep(contactIn, 0.2, 1) * 1.3;

    rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, 0.06);
    rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.06);
    rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, 0.06);

    rootRef.current.visible = !(worldsIn > 0.45 && contactIn < 0.05);

    const tiltX = reducedMotion ? 0 : -sceneState.pointerY * 0.14;
    const tiltY =
      (reducedMotion ? 0 : sceneState.pointerX * 0.22) +
      heroOut * 0.48 +
      (1 - intro) * -0.5;

    monogramRef.current.rotation.y = THREE.MathUtils.lerp(
      monogramRef.current.rotation.y,
      tiltY,
      0.06
    );
    monogramRef.current.rotation.x = THREE.MathUtils.lerp(
      monogramRef.current.rotation.x,
      tiltX,
      0.06
    );

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = reducedMotion
        ? 0.2
        : t * 0.055 + heroOut * 1.4;
      outerRingRef.current.rotation.x = 0.22 + (reducedMotion ? 0 : Math.sin(t * 0.2) * 0.1);
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = reducedMotion ? 0.5 : -t * 0.12 - heroOut * 0.9;
      innerRingRef.current.rotation.z = Math.PI * 0.18;
    }

    if (crimsonRingRef.current) {
      crimsonRingRef.current.rotation.x =
        Math.PI * 0.36 + (reducedMotion ? 0 : Math.cos(t * 0.16) * 0.14);
      crimsonRingRef.current.rotation.y += reducedMotion ? 0 : delta * 0.08;
    }

    if (sweepLightRef.current && !reducedMotion) {
      const sweep = Math.sin(t * 0.52) * 3.2;
      sweepLightRef.current.position.set(sweep, Math.cos(t * 0.38) * 1.4, 2.2);
    }
  });

  return (
    <group ref={rootRef} scale={0.9}>
      <pointLight
        ref={sweepLightRef}
        position={[1.5, 0.8, 2.2]}
        intensity={11}
        distance={8}
        color="#60A5FA"
        decay={2}
      />

      <group ref={monogramRef}>
        <mesh geometry={geos.rGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#94A3B8"
            metalness={0.95}
            roughness={0.24}
            bumpMap={maps.bumpMap}
            bumpScale={0.012}
            roughnessMap={maps.roughnessMap}
            envMapIntensity={1.45}
          />
        </mesh>

        <mesh geometry={geos.kStemGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#1E293B"
            metalness={0.94}
            roughness={0.26}
            bumpMap={maps.bumpMap}
            bumpScale={0.014}
            roughnessMap={maps.roughnessMap}
            envMapIntensity={1.35}
          />
        </mesh>

        <mesh geometry={geos.kArmsGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.96}
            roughness={0.22}
            bumpMap={maps.bumpMap}
            bumpScale={0.012}
            roughnessMap={maps.roughnessMap}
            envMapIntensity={1.55}
          />
        </mesh>

        <mesh geometry={geos.barTopGeo}>
          <meshStandardMaterial
            color="#2563EB"
            metalness={0.9}
            roughness={0.2}
            emissive="#2563EB"
            emissiveIntensity={0.45}
          />
        </mesh>
        <mesh geometry={geos.barBotGeo}>
          <meshStandardMaterial
            color="#2563EB"
            metalness={0.9}
            roughness={0.2}
            emissive="#2563EB"
            emissiveIntensity={0.45}
          />
        </mesh>
      </group>

      {/* Outer Horology Telemetry Ring */}
      <group ref={outerRingRef}>
        <mesh>
          <torusGeometry args={[2.32, 0.016, 24, 160]} />
          <meshStandardMaterial
            color="#2563EB"
            metalness={0.96}
            roughness={0.18}
            emissive="#2563EB"
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[2.62, 0.008, 16, 160]} />
          <meshStandardMaterial
            color="#60A5FA"
            metalness={0.92}
            roughness={0.24}
            transparent
            opacity={0.42}
          />
        </mesh>
        <instancedMesh ref={ticksRef} args={[undefined, undefined, tickCount]}>
          <boxGeometry args={[0.075, 0.014, 0.012]} />
          <meshStandardMaterial
            color="#60A5FA"
            metalness={0.95}
            roughness={0.2}
            emissive="#2563EB"
            emissiveIntensity={0.28}
          />
        </instancedMesh>
      </group>

      {/* Secondary Tilted Ice-Blue Ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.92, 0.012, 20, 140]} />
        <meshStandardMaterial
          color="#60A5FA"
          metalness={0.96}
          roughness={0.16}
          transparent
          opacity={0.58}
        />
      </mesh>

      {/* Selective Crimson Accent Orbital Ring */}
      <mesh ref={crimsonRingRef}>
        <torusGeometry args={[2.12, 0.013, 20, 140]} />
        <meshStandardMaterial
          color="#E11D48"
          metalness={0.9}
          roughness={0.22}
          emissive="#E11D48"
          emissiveIntensity={0.68}
        />
      </mesh>
    </group>
  );
}
