// Fold 1 — hand-painted textures, generated on canvases with layered brush dabs.
// Everything in the scene gets one of these so no surface is ever a flat colour.
import * as THREE from "three";

type G = CanvasRenderingContext2D;
const mk = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; };
export const rng = (seed: number) => { let s = seed || 1; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
function toTex(cv: HTMLCanvasElement, repeat = true) {
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
export function shade(hex: string, k: number, warm = 0) {
  const n = parseInt(hex.slice(1), 16); let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = Math.min(255, r * k + warm * 18); g = Math.min(255, g * k + warm * 6); b = Math.min(255, b * k - warm * 14);
  return `rgb(${r | 0},${g | 0},${Math.max(0, b) | 0})`;
}
/** scatter soft brush dabs */
function dabs(g: G, w: number, h: number, n: number, cols: string[], r: () => number, len = [10, 40], thick = [3, 9], alpha = 0.35, ang = 0.25) {
  for (let i = 0; i < n; i++) {
    g.save(); g.translate(r() * w, r() * h); g.rotate((r() - 0.5) * ang * 2);
    g.globalAlpha = alpha * (0.4 + r() * 0.6); g.fillStyle = cols[(r() * cols.length) | 0];
    const L = len[0] + r() * (len[1] - len[0]), T = thick[0] + r() * (thick[1] - thick[0]);
    g.beginPath(); g.ellipse(0, 0, L / 2, T / 2, 0, 0, 7); g.fill(); g.restore();
  }
  g.globalAlpha = 1;
}

/** grey brush-stroke field: modulates every painted material in world space */
export const strokeTex = (() => {
  const [c, g] = mk(512, 512), r = rng(5);
  g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512);
  dabs(g, 512, 512, 900, ["#5e5e5e", "#a6a6a6", "#707070", "#969696"], r, [30, 110], [8, 26], 0.35, 0.5);
  dabs(g, 512, 512, 2600, ["#4c4c4c", "#b8b8b8", "#888888"], r, [8, 34], [2, 7], 0.3, 0.9);
  const t = toTex(c); t.colorSpace = THREE.NoColorSpace; return t;
})();

export function plasterTex(base: string, seed = 1) {
  const [c, g] = mk(256, 256), r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  dabs(g, 256, 256, 260, [shade(base, 1.08, 0.3), shade(base, 0.9), shade(base, 0.97), shade(base, 1.04)], r, [14, 60], [5, 16], 0.35);
  for (let i = 0; i < 9; i++) { const x = r() * 256, gr = g.createLinearGradient(0, 0, 0, 120 + r() * 120); gr.addColorStop(0, "rgba(60,50,40,0.22)"); gr.addColorStop(1, "rgba(60,50,40,0)"); g.fillStyle = gr; g.fillRect(x, 0, 3 + r() * 9, 256); }
  return toTex(c);
}
export function tilesTex(base = "#a85f44") {
  const [c, g] = mk(256, 256), r = rng(9);
  g.fillStyle = shade(base, 0.7); g.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 16; row++) for (let i = -1; i < 17; i++) {
    const x = i * 16 + (row % 2) * 8, y = row * 16;
    g.fillStyle = shade(base, 0.84 + r() * 0.3, r() * 0.35);
    g.beginPath(); g.moveTo(x + 1, y); g.lineTo(x + 15, y); g.lineTo(x + 15, y + 11); g.quadraticCurveTo(x + 8, y + 18, x + 1, y + 11); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,225,190,0.16)"; g.fillRect(x + 2, y + 1, 12, 2);
  }
  dabs(g, 256, 256, 60, ["rgba(40,60,40,1)", "rgba(30,25,20,1)"], r, [10, 40], [4, 12], 0.16);
  return toTex(c);
}
export function woodTex(base = "#9b6a3d") {
  const [c, g] = mk(256, 256), r = rng(3);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { g.fillStyle = shade(base, 0.82 + r() * 0.36, r() * 0.5); g.fillRect(i * 32, 0, 31, 256); g.fillStyle = "rgba(30,18,8,0.5)"; g.fillRect(i * 32 + 31, 0, 1.5, 256); }
  g.strokeStyle = "rgba(50,30,14,0.28)";
  for (let i = 0; i < 90; i++) { const x = r() * 256, y = r() * 256; g.lineWidth = 0.6 + r() * 1.2; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + (r() - 0.5) * 6, y + 20, x + (r() - 0.5) * 6, y + 40, x + (r() - 0.5) * 4, y + 60 + r() * 40); g.stroke(); }
  dabs(g, 256, 256, 60, ["rgba(240,220,180,1)", "rgba(40,24,10,1)"], r, [8, 30], [2, 6], 0.12, 1.6);
  return toTex(c);
}
export function stoneTex(base = "#9a9080") {
  const [c, g] = mk(256, 256), r = rng(13);
  g.fillStyle = shade(base, 0.6); g.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 8; row++) for (let i = -1; i < 5; i++) {
    const x = i * 64 + (row % 2) * 32 + (r() - 0.5) * 6, y = row * 32;
    g.fillStyle = shade(base, 0.8 + r() * 0.4, r() * 0.4); g.beginPath(); (g as any).roundRect(x + 2, y + 2, 60, 28, 5); g.fill();
  }
  dabs(g, 256, 256, 140, ["rgba(70,90,60,1)", "rgba(30,30,28,1)", "rgba(230,225,210,1)"], r, [8, 30], [3, 10], 0.18);
  return toTex(c);
}
export function steelTex(base: string) {
  const [c, g] = mk(128, 256), r = rng(21);
  g.fillStyle = base; g.fillRect(0, 0, 128, 256);
  dabs(g, 128, 256, 120, [shade(base, 1.15), shade(base, 0.85), shade(base, 1.05, 0.4)], r, [20, 70], [4, 12], 0.3, 1.5);
  for (let i = 0; i < 14; i++) { const x = r() * 128, y = r() * 256; const gr = g.createLinearGradient(0, y, 0, y + 40 + r() * 50); gr.addColorStop(0, "rgba(120,60,30,0.35)"); gr.addColorStop(1, "rgba(120,60,30,0)"); g.fillStyle = gr; g.fillRect(x, y, 2 + r() * 4, 90); }
  for (let y = 16; y < 256; y += 64) { g.fillStyle = "rgba(0,0,0,0.18)"; g.fillRect(0, y, 128, 1.5); }
  return toTex(c);
}
export function leavesTex(seed = 1, tone = 0) {
  // foliage the way gouache does it: big soft masses first, then smaller, lighter touches on top
  const [c, g] = mk(256, 256), r = rng(seed + 40);
  const greens = [["#31462f", "#3d5636", "#4f6a3c", "#667d44", "#83935a"], ["#2f4a35", "#3f5f3d", "#557444", "#70884c", "#93a062"]][tone % 2];
  g.fillStyle = greens[1]; g.fillRect(0, 0, 256, 256);
  dabs(g, 256, 256, 90, [greens[0], greens[2], greens[1]], r, [40, 110], [22, 50], 0.6, 3.2);
  dabs(g, 256, 256, 260, [greens[2], greens[3], greens[0], greens[1]], r, [14, 34], [8, 16], 0.55, 3.2);
  dabs(g, 256, 256, 170, [greens[3], greens[4]], r, [7, 16], [4, 8], 0.5, 3.2);
  dabs(g, 256, 256, 26, ["#b9b877", "#a8ad68"], r, [4, 9], [3, 5], 0.45, 3.2);
  return toTex(c);
}
export function grassTex() {
  const [c, g] = mk(256, 256), r = rng(77);
  g.fillStyle = "#6c8a45"; g.fillRect(0, 0, 256, 256);
  dabs(g, 256, 256, 500, ["#5a7a3a", "#7f9c50", "#8fae5c", "#4f6f36", "#9ab35f"], r, [10, 40], [3, 8], 0.4, 0.3);
  dabs(g, 256, 256, 60, ["#c8c06a", "#e9e2b0"], r, [3, 7], [2, 4], 0.5, 3);
  return toTex(c);
}
/** one palm frond with alpha: midrib and leaflets in several greens, yellowing toward the tip */
export function frondTex() {
  const [c, g] = mk(128, 512), r = rng(8);
  for (let y = 10; y < 506; y += 4) {
    const k = y / 512, len = 58 * Math.pow(Math.sin(k * Math.PI * 0.92 + 0.12), 0.8);
    for (const sd of [-1, 1]) {
      const cols = k > 0.85 ? ["#b9a84e", "#8f9a46"] : sd < 0 ? ["#3f5f2a", "#4f7432", "#34512a"] : ["#5f8438", "#74973f", "#86a84c"];
      g.strokeStyle = cols[(r() * cols.length) | 0]; g.lineWidth = 2.6 + r();
      g.beginPath(); g.moveTo(64, y); g.quadraticCurveTo(64 + sd * len * 0.55, y + 5 + r() * 3, 64 + sd * (len + r() * 5), y + 16 + r() * 8); g.stroke();
    }
  }
  g.strokeStyle = "#7b7a3c"; g.lineWidth = 4; g.beginPath(); g.moveTo(64, 0); g.lineTo(64, 512); g.stroke();
  return toTex(c, false);
}
export function trunkTex() {
  const [c, g] = mk(64, 256), r = rng(4);
  g.fillStyle = "#8a7660"; g.fillRect(0, 0, 64, 256);
  for (let y = 0; y < 256; y += 9) { g.fillStyle = shade("#8a7660", 0.72 + r() * 0.4, r() * 0.3); g.fillRect(0, y, 64, 6 + r() * 2); g.fillStyle = "rgba(40,30,22,0.45)"; g.fillRect(0, y + 7, 64, 1.6); }
  dabs(g, 64, 256, 40, ["rgba(110,130,90,1)", "rgba(230,220,200,1)"], r, [6, 18], [3, 8], 0.2, 2);
  return toTex(c);
}
export function bananaLeafTex() {
  const [c, g] = mk(128, 512);
  const gr = g.createLinearGradient(0, 0, 128, 0); gr.addColorStop(0, "#4f7a34"); gr.addColorStop(0.5, "#86ab4a"); gr.addColorStop(1, "#5e8a3a");
  g.fillStyle = gr; g.beginPath(); g.moveTo(64, 4); g.bezierCurveTo(132, 90, 128, 400, 64, 508); g.bezierCurveTo(0, 400, -4, 90, 64, 4); g.fill();
  g.strokeStyle = "rgba(40,70,30,0.35)"; g.lineWidth = 1.5;
  for (let y = 20; y < 500; y += 9) { g.beginPath(); g.moveTo(64, y); g.lineTo(6, y - 16); g.moveTo(64, y); g.lineTo(122, y - 16); g.stroke(); }
  g.strokeStyle = "#c9d68a"; g.lineWidth = 4; g.beginPath(); g.moveTo(64, 0); g.lineTo(64, 512); g.stroke();
  return toTex(c, false);
}

/** a Kerala street front: shop bays below, shuttered windows above, stains, signboards */
export function facadeTex(wall: string, trim: string, shutter: string, bays: number, floors: number, seed: number) {
  const W = 512, H = 512, [c, g] = mk(W, H), r = rng(seed * 31 + 7);
  g.fillStyle = wall; g.fillRect(0, 0, W, H);
  dabs(g, W, H, 420, [shade(wall, 1.07, 0.3), shade(wall, 0.9), shade(wall, 0.96), shade(wall, 1.03)], r, [20, 90], [6, 20], 0.3);
  const fh = H / floors, bw = W / bays;
  for (let f = 0; f < floors; f++) {
    const y0 = f * fh, ground = f === floors - 1;
    g.fillStyle = trim; g.fillRect(0, y0, W, 7); g.fillStyle = "rgba(0,0,0,0.18)"; g.fillRect(0, y0 + 7, W, 4);
    for (let b = 0; b < bays; b++) {
      const x0 = b * bw;
      if (ground) {
        const door = r() < 0.25, ox = x0 + bw * 0.1, ow = bw * 0.8, oy = y0 + fh * 0.3, oh = fh * 0.7;
        g.fillStyle = shade(trim, 0.9); g.fillRect(ox - 5, oy - 6, ow + 10, oh + 6);
        const ig = g.createLinearGradient(0, oy, 0, oy + oh); ig.addColorStop(0, "#241b14"); ig.addColorStop(1, door ? "#3a2b1e" : "#6a4a2c");
        g.fillStyle = ig; g.fillRect(ox, oy, ow, oh);
        if (!door) {      // a shop: hanging goods, shelves, a counter
          for (let i = 0; i < 7; i++) { g.fillStyle = ["#e3b83c", "#c9d15a", "#d9662e", "#f0e0b0", "#8fb060"][(r() * 5) | 0]; const hx = ox + 8 + r() * (ow - 16); g.fillRect(hx, oy, 2, 10 + r() * 14); g.beginPath(); g.ellipse(hx + 1, oy + 20 + r() * 14, 6 + r() * 5, 9 + r() * 6, 0, 0, 7); g.fill(); }
          for (let s2 = 0; s2 < 2; s2++) { g.fillStyle = "rgba(210,170,110,0.5)"; g.fillRect(ox + 4, oy + oh * (0.45 + s2 * 0.2), ow - 8, 3); for (let i = 0; i < 9; i++) { g.fillStyle = ["#b23a2a", "#e6c84e", "#3e7a6a", "#e9e2d0", "#d07a3a"][(r() * 5) | 0]; g.fillRect(ox + 8 + i * (ow - 16) / 9, oy + oh * (0.45 + s2 * 0.2) - 11, (ow - 20) / 11, 11); } }
          g.fillStyle = shade(shutter, 0.8); g.fillRect(ox, oy + oh * 0.82, ow, oh * 0.18);
          // striped awning
          for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#efe6d2" : shutter; g.beginPath(); g.moveTo(ox - 8 + i * (ow + 16) / 8, oy - 8); g.lineTo(ox - 8 + (i + 1) * (ow + 16) / 8, oy - 8); g.lineTo(ox - 14 + (i + 1) * (ow + 28) / 8, oy + 16); g.lineTo(ox - 14 + i * (ow + 28) / 8, oy + 16); g.fill(); }
        } else { g.fillStyle = shade(shutter, 0.9); g.fillRect(ox + ow * 0.2, oy + 8, ow * 0.6, oh - 8); g.strokeStyle = "rgba(0,0,0,0.3)"; g.lineWidth = 2; g.strokeRect(ox + ow * 0.2, oy + 8, ow * 0.3, oh - 8); }
        // signboard with scribbled lettering
        const sy = y0 + fh * 0.08, sc = ["#2f5f7a", "#8a2f2a", "#2e6a4a", "#c9a24a", "#3a3a5a"][(r() * 5) | 0];
        g.fillStyle = sc; g.fillRect(x0 + bw * 0.08, sy, bw * 0.84, fh * 0.15);
        g.strokeStyle = "#f4ecd8"; g.lineWidth = 3; g.beginPath();
        for (let i = 0; i < 9; i++) { const lx = x0 + bw * 0.14 + i * bw * 0.08; g.moveTo(lx, sy + fh * 0.1); g.quadraticCurveTo(lx + 4, sy + fh * 0.02, lx + bw * 0.05, sy + fh * 0.09); }
        g.stroke();
      } else {
        const ww = bw * 0.34, wh = fh * 0.58, wx = x0 + (bw - ww) / 2, wy = y0 + fh * 0.22;
        g.fillStyle = trim; g.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
        g.beginPath(); g.ellipse(wx + ww / 2, wy - 4, ww / 2 + 6, 12, 0, Math.PI, 0); g.fill();
        g.fillStyle = "#26231f"; g.fillRect(wx, wy, ww, wh);
        if (r() < 0.3) { g.fillStyle = "rgba(240,200,120,0.5)"; g.fillRect(wx, wy, ww, wh); }
        const open = r();
        for (const sd of [-1, 1]) {      // louvred shutters, swung open by varying amounts
          const lw = ww * (0.3 + open * 0.2), lx = sd < 0 ? wx - lw * (open > 0.5 ? 1 : 0.2) : wx + ww - lw * (open > 0.5 ? 0 : 0.8);
          g.fillStyle = shutter; g.fillRect(lx, wy, lw, wh);
          g.strokeStyle = shade(shutter, 0.7); g.lineWidth = 1.2; for (let s2 = 4; s2 < wh; s2 += 6) { g.beginPath(); g.moveTo(lx + 2, wy + s2); g.lineTo(lx + lw - 2, wy + s2); g.stroke(); }
        }
        g.fillStyle = shade(trim, 0.85); g.fillRect(wx - 10, wy + wh + 5, ww + 20, 6);
        if (r() < 0.45) for (let i = 0; i < 9; i++) { g.fillStyle = ["#c8423a", "#e07a9a", "#5a8a3a", "#6fa04a", "#f0c040"][(r() * 5) | 0]; g.beginPath(); g.arc(wx + r() * ww, wy + wh + 2 - r() * 9, 3 + r() * 3, 0, 7); g.fill(); }
      }
    }
  }
  for (let i = 0; i < 12; i++) { const x = r() * W, gr = g.createLinearGradient(0, 0, 0, 160 + r() * 200); gr.addColorStop(0, "rgba(50,45,35,0.25)"); gr.addColorStop(1, "rgba(50,45,35,0)"); g.fillStyle = gr; g.fillRect(x, 0, 4 + r() * 12, H); }
  const gb = g.createLinearGradient(0, H - 50, 0, H); gb.addColorStop(0, "rgba(40,36,30,0)"); gb.addColorStop(1, "rgba(40,36,30,0.35)"); g.fillStyle = gb; g.fillRect(0, H - 50, W, 50);
  return toTex(c, false);
}
/** a ship's deckhouse side: decks of windows, railings, rust */
export function deckhouseTex(decks: number) {
  const [c, g] = mk(256, 256), r = rng(decks * 3);
  g.fillStyle = "#ebe6da"; g.fillRect(0, 0, 256, 256);
  dabs(g, 256, 256, 120, ["#f6f2e8", "#d6d0c2", "#c9c2b2"], r, [20, 70], [5, 14], 0.35);
  const dh = 256 / decks;
  for (let d = 0; d < decks; d++) {
    g.fillStyle = "rgba(60,60,60,0.55)"; g.fillRect(0, d * dh, 256, 3);
    for (let x = 10; x < 250; x += 20) { g.fillStyle = r() < 0.2 ? "#e8c070" : "#2c3a44"; g.fillRect(x, d * dh + dh * 0.3, 12, dh * 0.36); }
    const gr = g.createLinearGradient(0, d * dh, 0, d * dh + dh); gr.addColorStop(0, "rgba(140,80,40,0.22)"); gr.addColorStop(0.5, "rgba(140,80,40,0)"); g.fillStyle = gr; g.fillRect(r() * 220, d * dh, 8 + r() * 20, dh);
  }
  return toTex(c, false);
}

/** a ship's side, stern at the left and bow at the right: plating seams, rust runs, draught marks, a name */
export function hullTex(base: string, name: string, mirror = false, seed = 1) {
  const W = 2048, H = 128, [c, g] = mk(W, H), r = rng(seed * 7 + 2);
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  dabs(g, W, H, 900, [shade(base, 1.22), shade(base, 0.8), shade(base, 1.08, 0.3), shade(base, 0.92)], r, [30, 150], [3, 10], 0.3, 0.06);
  for (let x = 0; x < W; x += 34 + r() * 8) { g.fillStyle = "rgba(0,0,0,0.16)"; g.fillRect(x, 0, 1.4, H); g.fillStyle = "rgba(255,255,255,0.07)"; g.fillRect(x + 1.4, 0, 1, H); }
  for (const y of [30, 62, 96]) { g.fillStyle = "rgba(0,0,0,0.14)"; g.fillRect(0, y, W, 1.3); }
  // weed and scum above the boot-top (the hull's lower third sits under water and red paint)
  const wl = g.createLinearGradient(0, H * 0.74, 0, H * 0.55); wl.addColorStop(0, "rgba(120,130,90,0.55)"); wl.addColorStop(1, "rgba(120,130,90,0)"); g.fillStyle = wl; g.fillRect(0, H * 0.55, W, H * 0.2);
  // rust runs under the scuppers and the anchor pocket
  for (let i = 0; i < 70; i++) { const x = r() * W, L = 20 + r() * 60, gr = g.createLinearGradient(0, 4, 0, 4 + L); gr.addColorStop(0, "rgba(150,78,36,0.6)"); gr.addColorStop(1, "rgba(150,78,36,0)"); g.fillStyle = gr; g.fillRect(x, 4, 2 + r() * 5, L); }
  g.fillStyle = shade(base, 1.5); g.fillRect(0, 0, W, 3);
  const ax = W * 0.955; g.fillStyle = "rgba(0,0,0,0.5)"; g.beginPath(); g.ellipse(ax, 22, 13, 9, 0, 0, 7); g.fill();
  g.strokeStyle = "#1c1c1c"; g.lineWidth = 3.5; g.beginPath(); g.moveTo(ax, 14); g.lineTo(ax, 36); g.moveTo(ax - 9, 28); g.quadraticCurveTo(ax, 42, ax + 9, 28); g.stroke();
  { const gr = g.createLinearGradient(0, 30, 0, 96); gr.addColorStop(0, "rgba(150,78,36,0.7)"); gr.addColorStop(1, "rgba(150,78,36,0)"); g.fillStyle = gr; g.fillRect(ax - 6, 30, 12, 66); }
  // portholes under the accommodation block, a few lit
  for (let x = 46; x < 250; x += 17) { g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(x, 19, 4.2, 0, 7); g.fill(); g.fillStyle = r() < 0.25 ? "#e8c070" : "#141c22"; g.beginPath(); g.arc(x, 19, 3, 0, 7); g.fill(); }
  // draught marks at both ends
  g.fillStyle = "rgba(240,240,232,0.85)";
  for (const dx of [20, W * 0.905]) for (let k = 0; k < 6; k++) g.fillRect(dx, 42 + k * 7, 7, 2.4);
  // the name, forward and aft
  g.font = "600 21px Georgia, serif"; g.textBaseline = "middle"; g.fillStyle = "rgba(244,240,228,0.92)";
  for (const [x, al] of [[W * 0.875, "right"], [W * 0.14, "left"]] as const) {
    g.save(); g.translate(x, 21); if (mirror) g.scale(-1, 1); g.textAlign = mirror ? (al === "right" ? "left" : "right") : al; g.fillText(name, 0, 0); g.restore();
  }
  return toTex(c);
}
