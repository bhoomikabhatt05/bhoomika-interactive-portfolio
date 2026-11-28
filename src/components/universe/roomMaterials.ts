import * as THREE from "three";

export interface TextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * Generates a realistic herringbone walnut wood floor texture set (color, bump, roughness).
 */
export function createWalnutParquetTextures(): TextureSet | null {
  if (typeof document === "undefined") return null;
  const size = 512;

  const colorCanvas = document.createElement("canvas");
  const bumpCanvas = document.createElement("canvas");
  const roughCanvas = document.createElement("canvas");
  colorCanvas.width = bumpCanvas.width = roughCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = roughCanvas.height = size;

  const cCtx = colorCanvas.getContext("2d");
  const bCtx = bumpCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");
  if (!cCtx || !bCtx || !rCtx) return null;

  cCtx.fillStyle = "#3E2920";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#8C8C8C";
  rCtx.fillRect(0, 0, size, size);

  const plankH = 64;
  const plankW = 256;
  const tones = ["#4E3529", "#583C2E", "#462F24", "#52382B", "#4B3327"];

  for (let row = 0; row < size / plankH; row++) {
    const y = row * plankH;
    const offset = (row % 2) * (plankW / 2);
    for (let col = -1; col <= size / plankW + 1; col++) {
      const x = col * plankW + offset;
      const tone = tones[(row * 3 + col + 8) % tones.length];
      cCtx.fillStyle = tone;
      cCtx.fillRect(x + 1, y + 1, plankW - 2, plankH - 2);

      // Subtle wood grain lines
      cCtx.fillStyle = "rgba(255, 224, 194, 0.045)";
      bCtx.fillStyle = "rgba(255, 255, 255, 0.08)";
      rCtx.fillStyle = "rgba(190, 190, 190, 0.2)";
      for (let g = 5; g < plankH - 4; g += 7) {
        cCtx.fillRect(x + 2, y + g, plankW - 4, 1.5);
        bCtx.fillRect(x + 2, y + g, plankW - 4, 1);
      }

      // Plank seams
      cCtx.fillStyle = "rgba(16, 10, 8, 0.55)";
      cCtx.fillRect(x, y, plankW, 2);
      cCtx.fillRect(x, y, 2, plankH);

      bCtx.fillStyle = "#222222";
      bCtx.fillRect(x, y, plankW, 2);
      bCtx.fillRect(x, y, 2, plankH);

      rCtx.fillStyle = "#E0E0E0";
      rCtx.fillRect(x, y, plankW, 2);
    }
  }

  const setup = (canvas: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  return {
    map: setup(colorCanvas, true),
    bumpMap: setup(bumpCanvas, false),
    roughnessMap: setup(roughCanvas, false),
  };
}

/**
 * Generates a vintage woven Persian-inspired cream, burgundy & muted navy rug texture.
 */
export function createVintageRugTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const w = 512;
  const h = 384;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Warm cream woven base
  ctx.fillStyle = "#DFD2C2";
  ctx.fillRect(0, 0, w, h);

  // Subtle woven thread noise
  for (let y = 0; y < h; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? "rgba(90, 60, 50, 0.05)" : "rgba(255, 250, 240, 0.06)";
    ctx.fillRect(0, y, w, 1);
  }

  // Outer muted navy border
  ctx.strokeStyle = "#262D47";
  ctx.lineWidth = 22;
  ctx.strokeRect(22, 22, w - 44, h - 44);

  // Inner dusty burgundy frame
  ctx.strokeStyle = "#7D3C4E";
  ctx.lineWidth = 8;
  ctx.strokeRect(42, 42, w - 84, h - 84);

  // Delicate amber/gold filigree line
  ctx.strokeStyle = "#C99A6B";
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, w - 104, h - 104);

  // Central muted medallion
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.fillStyle = "#6E3648";
  ctx.beginPath();
  ctx.ellipse(0, 0, 74, 52, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#DFD2C2";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 54, 36, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#262D47";
  ctx.beginPath();
  ctx.ellipse(0, 0, 24, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a subtle warm plaster wall bump/color texture so walls never look flat.
 */
export function createPlasterWallTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 2400; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const px = Math.abs(x) * size;
    const py = Math.abs(y) * size;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(px, py, 3, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 4);
  return tex;
}

/**
 * Generates a woven linen fabric bump texture for bedding, curtains, and cushions.
 */
export function createLinenTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
    ctx.fillRect(0, y, size, 1.5);
  }
  for (let x = 0; x < size; x += 3) {
    ctx.fillStyle = x % 6 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(x, 0, 1.5, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}
