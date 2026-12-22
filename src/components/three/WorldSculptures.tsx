"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";
import type { WorldId } from "@/data/portfolioData";

function VeronicaArtifact() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.22;
    ref.current.children[1].rotation.x = 0.65 + Math.sin(t * 0.6) * 0.12;
    ref.current.children[2].rotation.z = -0.5 + Math.cos(t * 0.5) * 0.15;
  });

  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[0.9, 2]} />
        <meshStandardMaterial
          color="#151923"
          metalness={0.92}
          roughness={0.24}
          emissive="#08090D"
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh>
        <torusGeometry args={[1.45, 0.026, 24, 128]} />
        <meshStandardMaterial
          color="#2563EB"
          metalness={0.96}
          roughness={0.14}
          emissive="#2563EB"
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh>
        <torusGeometry args={[1.76, 0.014, 24, 128]} />
        <meshStandardMaterial
          color="#E11D48"
          metalness={0.9}
          roughness={0.22}
          emissive="#E11D48"
          emissiveIntensity={0.75}
        />
      </mesh>
      <mesh scale={1.16}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color="#60A5FA"
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}

function PranoraArtifact() {
  const ref = useRef<THREE.Group>(null);
  const nodes: [number, number, number][] = useMemo(
    () => [
      [-1.15, 0.65, 0.1],
      [1.15, 0.65, -0.15],
      [0, -1.1, 0.45],
      [0, 1.05, -0.65],
      [-0.8, -0.55, -0.75],
      [0.85, -0.45, 0.65],
      [0, 0, 0],
    ],
    []
  );

  const lineGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        pts.push(new THREE.Vector3(...nodes[i]), new THREE.Vector3(...nodes[j]));
      }
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);

  useEffect(() => () => lineGeo.dispose(), [lineGeo]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.16;
    ref.current.rotation.x += delta * 0.05;
  });

  return (
    <group ref={ref}>
      <mesh>
        <octahedronGeometry args={[0.52, 0]} />
        <meshStandardMaterial
          color="#2563EB"
          metalness={0.95}
          roughness={0.18}
          emissive="#151923"
          emissiveIntensity={0.35}
        />
      </mesh>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#60A5FA" transparent opacity={0.48} />
      </lineSegments>
      {nodes.slice(0, 6).map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#E11D48" : "#60A5FA"}
            metalness={0.92}
            roughness={0.18}
            emissive={i % 3 === 0 ? "#E11D48" : "#2563EB"}
            emissiveIntensity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function CybertraceArtifact() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y -= delta * 0.18;
    ref.current.children[2].rotation.z += delta * 0.35;
  });

  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshStandardMaterial
          color="#E11D48"
          wireframe
          emissive="#E11D48"
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh>
        <dodecahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial
          color="#151923"
          metalness={0.96}
          roughness={0.28}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.25, 0]}>
        <torusGeometry args={[1.72, 0.014, 16, 128]} />
        <meshStandardMaterial
          color="#60A5FA"
          metalness={0.95}
          roughness={0.18}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}

function TamiraArtifact() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.14;
  });

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[1.18, 1.95, 0.18]} />
        <meshStandardMaterial color="#151923" metalness={0.88} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0, 0.095]}>
        <torusGeometry args={[0.42, 0.022, 16, 72]} />
        <meshStandardMaterial color="#60A5FA" metalness={0.98} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0, 0.096]}>
        <torusGeometry args={[0.24, 0.012, 16, 48]} />
        <meshStandardMaterial color="#E11D48" metalness={0.95} roughness={0.2} />
      </mesh>
      {[-0.68, -0.56, 0.56, 0.68].map((y) => (
        <mesh key={y} position={[0, y, 0.1]}>
          <boxGeometry args={[0.76, 0.022, 0.014]} />
          <meshStandardMaterial color="#F1F5F9" metalness={0.96} roughness={0.2} />
        </mesh>
      ))}
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[1.52, 0.01, 16, 128]} />
        <meshStandardMaterial
          color="#2563EB"
          metalness={0.95}
          roughness={0.2}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

function TamizhMaruthuvamArtifact() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.15;
    ref.current.children[1].rotation.z = Math.sin(t * 0.4) * 0.25;
  });

  return (
    <group ref={ref}>
      <mesh>
        <torusKnotGeometry args={[0.62, 0.14, 100, 16]} />
        <meshStandardMaterial
          color="#2563EB"
          metalness={0.9}
          roughness={0.22}
          emissive="#151923"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.42, 0.014, 16, 128]} />
        <meshStandardMaterial color="#60A5FA" metalness={0.95} roughness={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 3, -0.4, 0]}>
        <torusGeometry args={[1.64, 0.01, 16, 128]} />
        <meshStandardMaterial
          color="#E11D48"
          metalness={0.92}
          roughness={0.2}
          transparent
          opacity={0.65}
        />
      </mesh>
    </group>
  );
}

function CosmosArtifact() {
  const ref = useRef<THREE.Group>(null);
  const orbitGeo = useMemo(() => {
    const arr = new Float32Array(280 * 3);
    let seed = 9183;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 280; i++) {
      const angle = (i / 280) * Math.PI * 2;
      const r = 1.25 + rand() * 0.72;
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = (rand() - 0.5) * 0.14;
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);

  useEffect(() => () => orbitGeo.dispose(), [orbitGeo]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.14;
  });

  return (
    <group ref={ref} rotation={[0.38, 0, 0.14]}>
      <mesh>
        <sphereGeometry args={[0.72, 48, 48]} />
        <meshStandardMaterial
          color="#151923"
          metalness={0.88}
          roughness={0.24}
          emissive="#2563EB"
          emissiveIntensity={0.42}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.56, 0.012, 16, 128]} />
        <meshStandardMaterial color="#60A5FA" metalness={1} roughness={0.18} />
      </mesh>
      <points geometry={orbitGeo}>
        <pointsMaterial color="#F1F5F9" size={0.036} transparent opacity={0.82} />
      </points>
    </group>
  );
}

const WORLD_ORDER: WorldId[] = [
  "veronica",
  "pranora",
  "cybertrace",
  "tamira",
  "tamizh-maruthuvam",
  "cosmos",
];

export default function WorldSculptures({ reducedMotion }: { reducedMotion: boolean }) {
  const containerRef = useRef<THREE.Group>(null);
  const slotRefs = useRef<Record<WorldId, THREE.Group | null>>({
    veronica: null,
    pranora: null,
    cybertrace: null,
    tamira: null,
    "tamizh-maruthuvam": null,
    cosmos: null,
  });

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!containerRef.current) return;

    const visibility =
      THREE.MathUtils.smoothstep(sceneState.worldsIn, 0.06, 0.28) *
      (1 - THREE.MathUtils.smoothstep(sceneState.contactIn, 0.05, 0.35));

    containerRef.current.visible = visibility > 0.01;
    if (!containerRef.current.visible) return;

    const targetX = sceneState.modalOpen ? 0 : 2.35;
    const targetZ = sceneState.modalOpen ? 0.4 : -1.2;
    containerRef.current.position.x = THREE.MathUtils.lerp(
      containerRef.current.position.x,
      targetX,
      0.06
    );
    containerRef.current.position.z = THREE.MathUtils.lerp(
      containerRef.current.position.z,
      targetZ,
      0.06
    );
    containerRef.current.position.y = THREE.MathUtils.lerp(
      containerRef.current.position.y,
      reducedMotion ? 0 : -sceneState.pointerY * 0.2,
      0.06
    );

    const active = sceneState.activeWorld;
    WORLD_ORDER.forEach((id) => {
      const grp = slotRefs.current[id];
      if (!grp) return;
      const targetScale =
        id === active ? visibility * (sceneState.modalOpen ? 1.15 : 0.96) : 0.0001;
      const next = THREE.MathUtils.lerp(grp.scale.x, targetScale, Math.min(1, delta * 6.5));
      grp.scale.setScalar(next);
      grp.visible = next > 0.02;
    });
  });

  return (
    <group ref={containerRef} position={[2.35, 0, -1.2]}>
      <group ref={(el) => { slotRefs.current.veronica = el; }} scale={0.0001}>
        <VeronicaArtifact />
      </group>
      <group ref={(el) => { slotRefs.current.pranora = el; }} scale={0.0001}>
        <PranoraArtifact />
      </group>
      <group ref={(el) => { slotRefs.current.cybertrace = el; }} scale={0.0001}>
        <CybertraceArtifact />
      </group>
      <group ref={(el) => { slotRefs.current.tamira = el; }} scale={0.0001}>
        <TamiraArtifact />
      </group>
      <group ref={(el) => { slotRefs.current["tamizh-maruthuvam"] = el; }} scale={0.0001}>
        <TamizhMaruthuvamArtifact />
      </group>
      <group ref={(el) => { slotRefs.current.cosmos = el; }} scale={0.0001}>
        <CosmosArtifact />
      </group>
    </group>
  );
}
