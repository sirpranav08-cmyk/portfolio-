"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";

const VOLUMETRIC_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const VOLUMETRIC_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float edgeFade = pow(abs(dot(vNormal, viewDir)), 1.65);
    float verticalFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
    float shimmer = 0.86 + 0.14 * sin(vUv.y * 8.0 - uTime * 0.45 + vUv.x * 3.0);
    float alpha = edgeFade * verticalFade * shimmer * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

const PARTICLE_VERTEX = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute float aTone;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScroll;
  varying float vAlpha;
  varying float vTone;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.28 + aPhase) * 0.22;
    pos.x += cos(uTime * 0.18 + aPhase * 1.4) * 0.16;
    pos.z += sin(uTime * 0.22 + aPhase * 0.7) * 0.18;
    // Gentle parallax drift upward with scroll
    pos.y += mod(uScroll * 2.6 + aPhase, 8.0) - 4.0;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aScale * uPixelRatio * (110.0 / max(1.0, -mvPos.z));

    float twinkle = 0.55 + 0.45 * sin(uTime * 0.9 + aPhase * 4.0);
    float depthFade = smoothstep(-14.0, -2.5, mvPos.z) * smoothstep(-0.6, -2.2, mvPos.z);
    vAlpha = twinkle * depthFade * 0.75;
    vTone = aTone;
  }
`;

const PARTICLE_FRAGMENT = /* glsl */ `
  varying float vAlpha;
  varying float vTone;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;

    float glow = pow(1.0 - dist * 2.0, 2.2);
    vec3 champagne = vec3(0.91, 0.835, 0.71); // #E8D5B5
    vec3 amber = vec3(0.75, 0.376, 0.208);    // #BF6035
    vec3 gold = vec3(0.788, 0.651, 0.42);     // #C9A66B

    vec3 col = mix(gold, champagne, smoothstep(0.0, 0.65, vTone));
    col = mix(col, amber, smoothstep(0.72, 1.0, vTone));

    gl_FragColor = vec4(col, glow * vAlpha);
  }
`;

export default function AtmosphericStage({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const beam1Mat = useRef<THREE.ShaderMaterial>(null);
  const beam2Mat = useRef<THREE.ShaderMaterial>(null);
  const beam3Mat = useRef<THREE.ShaderMaterial>(null);
  const particlesMat = useRef<THREE.ShaderMaterial>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const count = isMobile ? 160 : 320;

  const { particleGeo, uniforms1, uniforms2, uniforms3, pUniforms } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const tones = new Float32Array(count);

    let seed = 4207;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 15;
      positions[i * 3 + 1] = (rand() - 0.5) * 9;
      positions[i * 3 + 2] = (rand() - 0.5) * 10 - 1.2;
      scales[i] = 0.24 + rand() * 0.62;
      phases[i] = rand() * Math.PI * 2;
      tones[i] = rand();
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aTone", new THREE.BufferAttribute(tones, 1));

    return {
      particleGeo: geo,
      uniforms1: {
        uTime: { value: 0 },
        uOpacity: { value: 0.14 },
        uColor: { value: new THREE.Color("#E8D5B5") },
      },
      uniforms2: {
        uTime: { value: 0 },
        uOpacity: { value: 0.1 },
        uColor: { value: new THREE.Color("#BF6035") },
      },
      uniforms3: {
        uTime: { value: 0 },
        uOpacity: { value: 0.085 },
        uColor: { value: new THREE.Color("#C9A66B") },
      },
      pUniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2) },
        uScroll: { value: 0 },
      },
    };
  }, [count]);

  useEffect(() => {
    return () => {
      particleGeo.dispose();
    };
  }, [particleGeo]);

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const intro = sceneState.introProgress;
    const heroOut = sceneState.heroOut;
    const contactIn = sceneState.contactIn;
    const beamBoost = 0.5 + 0.5 * intro;
    const scrollDim = THREE.MathUtils.lerp(1.0, 0.52, heroOut) + contactIn * 0.35;

    if (beam1Mat.current) {
      beam1Mat.current.uniforms.uTime.value = t;
      beam1Mat.current.uniforms.uOpacity.value = 0.14 * beamBoost * scrollDim;
    }
    if (beam2Mat.current) {
      beam2Mat.current.uniforms.uTime.value = t + 2.4;
      beam2Mat.current.uniforms.uOpacity.value = 0.1 * beamBoost * (0.7 + sceneState.worldsIn * 0.45);
    }
    if (beam3Mat.current) {
      beam3Mat.current.uniforms.uTime.value = t + 5.1;
      beam3Mat.current.uniforms.uOpacity.value = 0.085 * beamBoost * scrollDim;
    }
    if (particlesMat.current) {
      particlesMat.current.uniforms.uTime.value = t;
      particlesMat.current.uniforms.uScroll.value = reducedMotion ? 0 : sceneState.scrollProgress;
    }
    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y = sceneState.pointerX * 0.04 + sceneState.scrollProgress * 0.35;
    }
  });

  return (
    <group>
      {/* Volumetric Champagne Gold Key Beam */}
      <mesh position={[2.2, 2.6, -2.8]} rotation={[0.12, 0, 0.42]}>
        <coneGeometry args={[2.8, 12.5, 42, 1, true]} />
        <shaderMaterial
          ref={beam1Mat}
          vertexShader={VOLUMETRIC_VERTEX}
          fragmentShader={VOLUMETRIC_FRAGMENT}
          uniforms={uniforms1}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Volumetric Burnt Amber Accent Beam */}
      <mesh position={[-3.1, 1.4, -3.5]} rotation={[-0.1, 0, -0.48]}>
        <coneGeometry args={[2.5, 11, 36, 1, true]} />
        <shaderMaterial
          ref={beam2Mat}
          vertexShader={VOLUMETRIC_VERTEX}
          fragmentShader={VOLUMETRIC_FRAGMENT}
          uniforms={uniforms2}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle Overhead Cathedral Rim Shaft */}
      <mesh position={[0, 4.2, -4.4]} rotation={[0.25, 0, 0]}>
        <coneGeometry args={[3.4, 10, 32, 1, true]} />
        <shaderMaterial
          ref={beam3Mat}
          vertexShader={VOLUMETRIC_VERTEX}
          fragmentShader={VOLUMETRIC_FRAGMENT}
          uniforms={uniforms3}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Custom GLSL Golden Dust & Amber Ember Particles */}
      <points ref={particlesRef} geometry={particleGeo}>
        <shaderMaterial
          ref={particlesMat}
          vertexShader={PARTICLE_VERTEX}
          fragmentShader={PARTICLE_FRAGMENT}
          uniforms={pUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
