import * as THREE from "three";

export interface TextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * 4-step warm anime cel-shading gradient map for MeshToonMaterial.
 */
export function createAnimeToonGradient(): THREE.DataTexture {
  const colors = new Uint8Array([
    214, 188, 182, 255, // warm dusty-peach shadow matching room sunset
    238, 222, 214, 255, // warm cream midtone
    251, 243, 234, 255, // lit cream-white
    255, 251, 245, 255, // golden-hour highlight
  ]);
  const tex = new THREE.DataTexture(colors, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Hand-painted warm honey-oak floor planks with subtle AO & grain.
 */
export function createHoneyOakFloorTextures(): TextureSet | null {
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

  cCtx.fillStyle = "#8C6346";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#9C9C9C";
  rCtx.fillRect(0, 0, size, size);

  const plankH = 64;
  const plankW = 256;
  const tones = ["#9A7052", "#8E6548", "#A27758", "#865E42", "#946B4D"];

  for (let row = 0; row < size / plankH; row++) {
    const y = row * plankH;
    const offset = (row % 2) * (plankW / 2);
    for (let col = -1; col <= size / plankW + 1; col++) {
      const x = col * plankW + offset;
      cCtx.fillStyle = tones[(row * 3 + col + 8) % tones.length];
      cCtx.fillRect(x + 1, y + 1, plankW - 2, plankH - 2);

      // Hand-painted brushstroke grain
      cCtx.fillStyle = "rgba(255, 236, 210, 0.08)";
      bCtx.fillStyle = "rgba(255, 255, 255, 0.09)";
      for (let g = 6; g < plankH - 5; g += 8) {
        cCtx.fillRect(x + 3, y + g, plankW - 6, 2);
        bCtx.fillRect(x + 3, y + g, plankW - 6, 1);
      }

      // Warm dark plank seams
      cCtx.fillStyle = "rgba(48, 28, 18, 0.55)";
      cCtx.fillRect(x, y, plankW, 2);
      cCtx.fillRect(x, y, 2, plankH);

      bCtx.fillStyle = "#2A2A2A";
      bCtx.fillRect(x, y, plankW, 2);
      bCtx.fillRect(x, y, 2, plankH);
    }
  }

  const setup = (canvas: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3.5, 3.5);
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
 * Hand-painted warm cream-and-sage anime wallpaper with subtle corner/top AO gradient.
 */
export function createAnimeWallpaperTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Warm nostalgic cream-lavender-beige plaster gradient (brighter middle, softer shadow at top/bottom)
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#4B425E");
  grad.addColorStop(0.22, "#655A78");
  grad.addColorStop(0.72, "#746886");
  grad.addColorStop(1, "#4B3F56");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Delicate vertical retro wallpaper stripes
  ctx.fillStyle = "rgba(255, 246, 235, 0.04)";
  for (let x = 0; x < w; x += 24) {
    ctx.fillRect(x, 0, 8, h);
  }

  // Soft watercolor texture dabs
  for (let i = 0; i < 600; i++) {
    const px = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) * w;
    const py = Math.abs((Math.sin(i * 78.233) * 43758.5453) % 1) * h;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,245,230,0.025)" : "rgba(35,25,50,0.03)";
    ctx.beginPath();
    ctx.arc(px, py, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Cozy hand-painted plaid/woven throw rug texture.
 */
export function createCozyGameRugTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const w = 512;
  const h = 384;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#EDE2D3";
  ctx.fillRect(0, 0, w, h);

  // Soft woven stripes
  ctx.fillStyle = "rgba(148, 86, 104, 0.14)";
  for (let x = 32; x < w - 32; x += 48) {
    ctx.fillRect(x, 24, 14, h - 48);
  }
  ctx.fillStyle = "rgba(74, 86, 122, 0.12)";
  for (let y = 32; y < h - 32; y += 48) {
    ctx.fillRect(24, y, w - 48, 12);
  }

  // Border frame
  ctx.strokeStyle = "#8C4A5E";
  ctx.lineWidth = 14;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeStyle = "#3B4668";
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 32, w - 64, h - 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Corkboard with pinned Polaroids, sticky notes & sketches for lived-in personality.
 */
export function createCorkboardTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const w = 512;
  const h = 340;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#B88B61";
  ctx.fillRect(0, 0, w, h);

  // Cork speckles
  for (let i = 0; i < 800; i++) {
    const px = Math.abs((Math.sin(i * 19.1) * 43758.5) % 1) * w;
    const py = Math.abs((Math.sin(i * 71.7) * 43758.5) % 1) * h;
    ctx.fillStyle = i % 2 === 0 ? "rgba(90,55,28,0.18)" : "rgba(235,205,165,0.18)";
    ctx.fillRect(px, py, 3, 2);
  }

  // Pinned Polaroid 1 (Coco sketch)
  ctx.save();
  ctx.translate(95, 110);
  ctx.rotate(-0.08);
  ctx.fillStyle = "#FAF5EE";
  ctx.fillRect(-52, -62, 104, 124);
  ctx.fillStyle = "#5B6A8C";
  ctx.fillRect(-42, -52, 84, 82);
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, -10, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#4A3A34";
  ctx.font = "11px sans-serif";
  ctx.fillText("Coco <3", -22, 48);
  ctx.restore();

  // Sticky Note 1 (Yellow)
  ctx.save();
  ctx.translate(250, 88);
  ctx.rotate(0.06);
  ctx.fillStyle = "#FFE599";
  ctx.fillRect(-44, -44, 88, 88);
  ctx.fillStyle = "#3E322C";
  ctx.font = "bold 11px monospace";
  ctx.fillText("TODO:", -34, -18);
  ctx.font = "10px monospace";
  ctx.fillText("• SwiftUI", -34, 2);
  ctx.fillText("• Core ML", -34, 18);
  ctx.fillText("• Walk Coco", -34, 34);
  ctx.restore();

  // Postcard / Anime Sunset Print
  ctx.save();
  ctx.translate(395, 125);
  ctx.rotate(-0.04);
  ctx.fillStyle = "#FAF5EE";
  ctx.fillRect(-56, -42, 112, 84);
  const g = ctx.createLinearGradient(-48, -34, -48, 34);
  g.addColorStop(0, "#2E325C");
  g.addColorStop(0.6, "#8F5A78");
  g.addColorStop(1, "#F5B882");
  ctx.fillStyle = g;
  ctx.fillRect(-48, -34, 96, 68);
  ctx.restore();

  // Sticky Note 2 (Pink)
  ctx.save();
  ctx.translate(210, 235);
  ctx.rotate(-0.05);
  ctx.fillStyle = "#F7C5D8";
  ctx.fillRect(-48, -36, 96, 72);
  ctx.fillStyle = "#3E322C";
  ctx.font = "bold 11px sans-serif";
  ctx.fillText("B.Tech CSE", -36, -6);
  ctx.fillText("Class of 2027", -36, 14);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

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
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}
