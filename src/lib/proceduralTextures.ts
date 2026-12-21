import * as THREE from "three";

export interface BrushedMetalMaps {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates seamless directional brushed-metal bump & roughness maps
 * on offscreen canvases so luxury metallic surfaces catch warm highlights
 * organically without any external texture downloads.
 */
export function createBrushedMetalMaps(size = 256): BrushedMetalMaps {
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d");

  if (bCtx && rCtx) {
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = "#484848";
    rCtx.fillRect(0, 0, size, size);

    // Seeded pseudo-random for deterministic luxury brushed finish
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let y = 0; y < size; y++) {
      const lum = Math.floor(110 + rand() * 38);
      const rLum = Math.floor(54 + rand() * 42);
      bCtx.fillStyle = `rgb(${lum},${lum},${lum})`;
      bCtx.fillRect(0, y, size, 1);

      rCtx.fillStyle = `rgb(${rLum},${rLum},${rLum})`;
      rCtx.fillRect(0, y, size, 1);
    }

    // Fine directional micro-scratches
    for (let i = 0; i < 420; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 18 + rand() * 90;
      const alpha = 0.06 + rand() * 0.14;
      const light = rand() > 0.5 ? 255 : 0;

      bCtx.strokeStyle = `rgba(${light},${light},${light},${alpha})`;
      bCtx.lineWidth = 0.6 + rand() * 0.8;
      bCtx.beginPath();
      bCtx.moveTo(x, y);
      bCtx.lineTo(x + len, y + (rand() - 0.5) * 1.2);
      bCtx.stroke();

      rCtx.strokeStyle = `rgba(${light},${light},${light},${alpha * 0.7})`;
      rCtx.lineWidth = 0.8;
      rCtx.beginPath();
      rCtx.moveTo(x, y);
      rCtx.lineTo(x + len, y);
      rCtx.stroke();
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  bumpMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);
  roughnessMap.needsUpdate = true;

  return {
    bumpMap,
    roughnessMap,
    dispose: () => {
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}
