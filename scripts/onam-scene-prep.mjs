// Cuts the far, static pieces of the nets painting into transparent billboards for the 3D scene:
// the port + distant shore strip, the trees, the two fishermen, and the two hyacinth rafts.
// Run from shunnoh/:  node scripts/onam-scene-prep.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("../guest-of-onam/assets/s01/living");
const OUT = path.resolve("public/stories/guest-of-onam/scene");
await mkdir(OUT, { recursive: true });

const base = await sharp(path.join(SRC, "nets_base.jpg")).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = base.info.width, H = base.info.height, rgb = base.data;
async function mask(name) {
  const { data, info } = await sharp(path.join(SRC, `mask_${name}.png`)).raw().toBuffer({ resolveWithObject: true });
  const m = new Float32Array(W * H); for (let i = 0; i < W * H; i++) m[i] = data[i * info.channels] / 255; return m;
}
const sky = await mask("sky"), water = await mask("water"), trees = await mask("trees"), hy = await mask("hyacinth"), plat = await mask("platform"), net = await mask("net");

async function cut(name, [x0, y0, x1, y1], alphaFn, maxW) {
  const L = Math.round(x0 * W), T = Math.round(y0 * H), R = Math.round(x1 * W), B = Math.round(y1 * H), w = R - L, h = B - T;
  const buf = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const si = (T + y) * W + (L + x), di = (y * w + x) * 4;
    buf[di] = rgb[si * 3]; buf[di + 1] = rgb[si * 3 + 1]; buf[di + 2] = rgb[si * 3 + 2];
    buf[di + 3] = Math.max(0, Math.min(255, alphaFn(si, (L + x) / W, (T + y) / H) * 255));
  }
  await sharp(buf, { raw: { width: w, height: h, channels: 4 } }).resize({ width: Math.min(w, maxW) }).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(OUT, `${name}.webp`));
  console.log(name, w, h, "aspect", (w / h).toFixed(3));
}
// Port + distant shore: everything that is not sky or water in the horizon band, left of the nets
await cut("port", [0, 0.5, 0.6, 0.69], (i, x, y) => (1 - sky[i]) * (1 - water[i]) * (1 - net[i]) * (y > 0.668 ? 0 : 1) * (y < 0.535 ? 0 : x < 0.36 ? 1 : y > 0.645 ? Math.max(0, (0.6 - x) / 0.24) : 0), 1536);
// Trees on the right edge
await cut("trees", [0.72, 0, 1, 0.74], (i) => trees[i] * (1 - net[i] * 0.0), 1000);
// Hyacinth rafts
await cut("hyacinth_a", [0, 0.8, 0.185, 0.93], (i) => hy[i], 700);
await cut("hyacinth_b", [0.2, 0.86, 0.31, 0.965], (i) => hy[i], 500);
