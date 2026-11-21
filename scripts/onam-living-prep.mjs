// Splits the nets painting into the layers the living-painting renderer needs:
//   plate.webp  – the painting with the main net painted out (so the net can move)
//   net.webp    – the main net + its poles as a transparent layer, same frame
//   depth.png   – near/far map (white = near) used for camera parallax
//   fx.png      – effect masks: R water, G foliage, B sky, A hyacinth
// Run from shunnoh/:  node scripts/onam-living-prep.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("../guest-of-onam/assets/s01/living");
const OUT = path.resolve("public/stories/guest-of-onam/living");
await mkdir(OUT, { recursive: true });

const base = await sharp(path.join(SRC, "nets_base.jpg")).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = base.info.width, H = base.info.height, N = W * H;
const rgb = base.data;

async function mask(name) {
  const { data, info } = await sharp(path.join(SRC, `mask_${name}.png`)).raw().toBuffer({ resolveWithObject: true });
  const m = new Float32Array(N);
  for (let i = 0; i < N; i++) m[i] = data[i * info.channels] / 255;
  return m;
}
const mNet = await mask("net"), mWater = await mask("water"), mSky = await mask("sky");
const mTrees = await mask("trees"), mHy = await mask("hyacinth"), mPlat = await mask("platform");

// The main net and its poles. The AI net mask misses parts of the thin poles, so we also take every
// pixel that is neither sky nor water nor platform inside an outline drawn around the main net.
const POLY = [[0.27, 0.40], [0.58, 0.115], [0.64, 0.15], [0.668, 0.40], [0.70, 0.56], [0.716, 0.73], [0.68, 0.765], [0.55, 0.775], [0.40, 0.60], [0.268, 0.445]];
function inPoly(px, py) {
  let c = false;
  for (let i = 0, j = POLY.length - 1; i < POLY.length; j = i++) {
    const [xi, yi] = POLY[i], [xj, yj] = POLY[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
const move = new Float32Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x;
  if (!inPoly(x / W, y / H)) continue;
  if (x / W > 0.684 && y / H > 0.62) continue; // leave the fishermen and the pole feet on the platform
  const pole = (1 - mSky[i]) * (1 - mWater[i]) * (1 - mPlat[i]);
  move[i] = Math.max(mNet[i], pole);
}

function boxBlur(src, w, h, r) {
  const tmp = new Float32Array(w * h), out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) { let acc = 0; const row = y * w;
    for (let x = -r; x < w; x++) { if (x + r < w) acc += src[row + x + r]; if (x - r - 1 >= 0) acc -= src[row + x - r - 1]; if (x >= 0) tmp[row + x] = acc / (2 * r + 1); } }
  for (let x = 0; x < w; x++) { let acc = 0;
    for (let y = -r; y < h; y++) { if (y + r < h) acc += tmp[(y + r) * w + x]; if (y - r - 1 >= 0) acc -= tmp[(y - r - 1) * w + x]; if (y >= 0) out[y * w + x] = acc / (2 * r + 1); } }
  return out;
}
const dilate = (m, r) => { const b = boxBlur(m, W, H, r); const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = b[i] > 0.02 ? 1 : 0; return o; };

// ---------- 1. Clean plate: fill the net area ----------
const hole = dilate(move, 7);
const horizon = Math.round(H * 0.668);
const plate = Float32Array.from(rgb);
// Push-pull pyramid fill (smooth, for sky)
function pushPull(img, holeMask, w, h) {
  const levels = [{ img: Float32Array.from(img), wt: new Float32Array(w * h).map((_, i) => 1 - holeMask[i]), w, h }];
  for (let i = 0; i < w * h; i++) for (let c = 0; c < 3; c++) levels[0].img[i * 3 + c] *= levels[0].wt[i];
  while (levels.at(-1).w > 2 && levels.at(-1).h > 2) {
    const p = levels.at(-1), nw = Math.ceil(p.w / 2), nh = Math.ceil(p.h / 2);
    const img2 = new Float32Array(nw * nh * 3), wt2 = new Float32Array(nw * nh);
    for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
      const s = y * p.w + x, d = (y >> 1) * nw + (x >> 1);
      wt2[d] += p.wt[s]; for (let c = 0; c < 3; c++) img2[d * 3 + c] += p.img[s * 3 + c];
    }
    levels.push({ img: img2, wt: wt2, w: nw, h: nh });
  }
  for (let l = levels.length - 2; l >= 0; l--) {
    const p = levels[l], q = levels[l + 1];
    for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
      const s = y * p.w + x;
      const a = Math.min(1, p.wt[s]);
      const fx = Math.min(q.w - 1, Math.max(0, (x + 0.5) / 2 - 0.5)), fy = Math.min(q.h - 1, Math.max(0, (y + 0.5) / 2 - 0.5));
      const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(q.w - 1, x0 + 1), y1 = Math.min(q.h - 1, y0 + 1), tx = fx - x0, ty = fy - y0;
      for (let c = 0; c < 3; c++) {
        const known = p.wt[s] > 0 ? p.img[s * 3 + c] / p.wt[s] : 0;
        const g = (xx, yy) => { const k = yy * q.w + xx; return q.img[k * 3 + c] / Math.max(q.wt[k], 1e-6); };
        const fill = (g(x0, y0) * (1 - tx) + g(x1, y0) * tx) * (1 - ty) + (g(x0, y1) * (1 - tx) + g(x1, y1) * tx) * ty;
        p.img[s * 3 + c] = (a * known + (1 - a) * fill);
      }
      p.wt[s] = 1;
    }
  }
  return levels[0].img;
}
// Don't let the dark poles/trees on the right edge of the gap bleed into the sky fill
const fillIgnore = Float32Array.from(hole);
for (let y = 0; y < horizon; y++) for (let x = Math.round(W * 0.655); x < W; x++) fillIgnore[y * W + x] = 1;
for (let y = horizon - 6; y < H; y++) for (let x = 0; x < W; x++) fillIgnore[y * W + x] = 1; // nor the darker water below
const filled = pushPull(rgb, fillIgnore, W, H);
for (let i = 0; i < N; i++) if (hole[i] > 0) for (let c = 0; c < 3; c++) plate[i * 3 + c] = filled[i * 3 + c];
// Water rows: clone the painted strokes from further left on the same row (water is horizontal),
// feathering into the smooth fill near the right edge of each gap so nothing smears from the platform.
for (let y = horizon; y < H; y++) {
  let x = 0;
  while (x < W) {
    if (!hole[y * W + x]) { x++; continue; }
    const start = x; while (x < W && hole[y * W + x]) x++; const end = x, run = end - start;
    for (let k = start; k < end; k++) {
      let sx = k - run - 24; while (sx > 0 && hole[y * W + sx]) sx -= run;
      if (sx < 0) continue;
      const edge = Math.min(1, (end - k) / 30);
      for (let c = 0; c < 3; c++) plate[(y * W + k) * 3 + c] = rgb[(y * W + sx) * 3 + c] * edge + filled[(y * W + k) * 3 + c] * (1 - edge);
    }
  }
}
// Horizon band (just above the waterline): extend the nearest painted pixel from the left along each row,
// so the distant shoreline continues instead of dissolving into haze.
for (let y = Math.round(H * 0.6); y < horizon; y++) {
  let x = 0;
  while (x < W) {
    if (!hole[y * W + x]) { x++; continue; }
    const start = x; while (x < W && hole[y * W + x]) x++; const end = x;
    if (start === 0) continue;
    const band = Math.min(1, (y / H - 0.6) / 0.03);
    for (let k = start; k < end; k++) {
      const src = (y * W + start - 1 - ((k - start) % 9)) * 3;
      const edge = Math.min(1, (end - k) / 40) * band;
      for (let c = 0; c < 3; c++) plate[(y * W + k) * 3 + c] = rgb[src + c] * edge + filled[(y * W + k) * 3 + c] * (1 - edge);
    }
  }
}
// Paper texture so the fill isn't glassy
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (let i = 0; i < N; i++) if (hole[i]) { const n = (rnd() - 0.5) * 7; for (let c = 0; c < 3; c++) plate[i * 3 + c] += n; }
const plateBuf = Buffer.from(plate.map((v) => Math.max(0, Math.min(255, v))));
await sharp(plateBuf, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 84 }).toFile(path.join(OUT, "nets_plate.webp"));
await sharp(plateBuf, { raw: { width: W, height: H, channels: 3 } }).resize(1400).webp({ quality: 80 }).toFile(path.join(OUT, "nets_plate-sm.webp"));

// ---------- 2. Net layer ----------
const soft = boxBlur(move, W, H, 1);
const netBuf = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) { netBuf[i * 4] = rgb[i * 3]; netBuf[i * 4 + 1] = rgb[i * 3 + 1]; netBuf[i * 4 + 2] = rgb[i * 3 + 2]; netBuf[i * 4 + 3] = Math.round(soft[i] * 255); }
await sharp(netBuf, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 86, alphaQuality: 92 }).toFile(path.join(OUT, "nets_net.webp"));
await sharp(netBuf, { raw: { width: W, height: H, channels: 4 } }).resize(1400).webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(OUT, "nets_net-sm.webp"));

// ---------- 3. Depth (R, white = near) + hyacinth influence (G) ----------
const depth = new Float32Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x, v = y / H;
  let d = v < 0.668 ? 0.04 + 0.1 * (v / 0.668) : 0.16 + 0.84 * Math.pow((v - 0.668) / 0.332, 0.9);
  if (v < 0.69 && v > 0.55 && !mSky[i] && !mWater[i]) d = 0.14;
  d = Math.max(d, mNet[i] * 0.5, move[i] * 0.52);
  d = Math.max(d, mTrees[i] * (0.62 + 0.25 * (x / W - 0.74) / 0.26));
  d = Math.max(d, mPlat[i] * 0.78);
  if (mHy[i]) d = Math.min(1, d + 0.06);
  depth[i] = d;
}
const dS = boxBlur(depth, W, H, 4);
const hyZone = boxBlur(dilate(mHy, 10), W, H, 18);
const sw = 1280, sh = Math.round(H * sw / W);
const dBuf = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) { dBuf[i * 3] = dS[i] * 255; dBuf[i * 3 + 1] = Math.min(1, hyZone[i] * 1.4) * 255; }
await sharp(dBuf, { raw: { width: W, height: H, channels: 3 } }).resize(sw, sh).png().toFile(path.join(OUT, "nets_depth.png"));

// ---------- 4. Effect masks: R water, G foliage, B sky ----------
const holeSky = new Float32Array(N); for (let i = 0; i < N; i++) holeSky[i] = Math.max(mSky[i], hole[i] && i / W < horizon ? 1 : 0);
const fxR = boxBlur(mWater, W, H, 3), fxG = boxBlur(mTrees, W, H, 4), fxB = boxBlur(holeSky, W, H, 5);
const fx = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) { fx[i * 3] = fxR[i] * 255; fx[i * 3 + 1] = fxG[i] * 255; fx[i * 3 + 2] = fxB[i] * 255; }
await sharp(fx, { raw: { width: W, height: H, channels: 3 } }).resize(sw, sh).png().toFile(path.join(OUT, "nets_fx.png"));
console.log("done", W, H);
