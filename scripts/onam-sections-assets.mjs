// Prepares the AI Studio art for sections 01–10 of "The Guest of Onam" for the web.
// In:  guest-of-onam/ready assets/sNN/  (scenes: sNN_key_*.png; cut-outs: sNN_sp_*.png on a magenta/green key, or *_transparent.png)
// Out: public/stories/guest-of-onam/sNN/  (scenes as .webp + -sm.webp; cut-outs as transparent .webp, trimmed)
// Scenes: the Gemini ✦ in the bottom-right corner is painted over, and every scene gets the same light
// paper tooth so sections made on different days sit together.
// Run: node scripts/onam-sections-assets.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const IN = path.resolve("../guest-of-onam/ready assets");
const OUT = path.resolve("public/stories/guest-of-onam");
const SECTIONS = ["s01", "s02", "s03", "s04", "s05", "s06", "s07", "s08", "s09", "s10"];
const only = process.argv[2];

// a soft, paper-like noise tile, blended over every scene
async function paperTexture(W, H) {
  const noise = await sharp({ create: { width: Math.ceil(W / 2), height: Math.ceil(H / 2), channels: 3, noise: { type: "gaussian", mean: 128, sigma: 38 } } })
    .resize(W, H).blur(0.8).greyscale().png().toBuffer();
  return sharp(noise).toColourspace("srgb").png().toBuffer();
}

async function scene(src, outBase) {
  const img = sharp(src).removeAlpha();
  const { width: W, height: H } = await img.metadata();
  // 1. paint over the corner mark: copy a patch from just left of it and feather it in
  const pw = Math.round(W * 0.085), ph = Math.round(H * 0.15), x = W - pw - Math.round(W * 0.008), y = H - ph - Math.round(H * 0.008);
  const donor = await sharp(src).removeAlpha().extract({ left: x - pw, top: y, width: pw, height: ph }).blur(1.2).ensureAlpha().toBuffer();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}"><defs><radialGradient id="g"><stop offset="0.72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const patch = await sharp(donor).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  // (no texture here: the page lays one shared paper grain over every scene, which keeps the sections together)
  const mixed = await img.composite([{ input: patch, left: x, top: y }]).png().toBuffer();
  await sharp(mixed).webp({ quality: 84 }).toFile(`${outBase}.webp`);
  await sharp(mixed).resize(900).webp({ quality: 80 }).toFile(`${outBase}-sm.webp`);
}

async function cutout(src, outBase, forceBox = null, dry = false) {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, px = new Uint8ClampedArray(data);
  const already = path.basename(src).includes("_transparent");
  if (!already) {
    // key colour = the median of the border pixels (handles keys that aren't exactly #FF00FF / #00FF00)
    const border = [];
    for (let i = 0; i < W; i += 4) for (const yy of [2, H - 3]) border.push((yy * W + i) * 4);
    for (let j = 0; j < H; j += 4) for (const xx of [2, W - 3]) border.push((j * W + xx) * 4);
    const med = (k) => border.map((o) => px[o + k]).sort((a, b) => a - b)[border.length >> 1];
    const key = [med(0), med(1), med(2)];
    const magenta = key[0] > key[1] && key[2] > key[1];
    const alpha = new Float32Array(W * H);
    for (let o = 0, i = 0; o < px.length; o += 4, i++) {
      const r = px[o], g = px[o + 1], b = px[o + 2];
      const d = Math.hypot(r - key[0], g - key[1], b - key[2]);
      let a = Math.min(1, Math.max(0, (d - 90) / 90));
      const lean = magenta ? Math.min(r, b) - g : g - Math.max(r, b);
      if (lean > 50) a = Math.min(a, Math.max(0, 1 - (lean - 50) / 90));
      alpha[i] = a;
      // remove the key colour's tint from every pixel (the fringe)
      if (magenta) { const ex = Math.min(r, b) - g - 8; if (ex > 0) { px[o] = r - ex; px[o + 2] = b - ex; } }
      else { const ex = g - Math.max(r, b) - 8; if (ex > 0) px[o + 1] = g - ex; }
    }
    // pull the edge in by a pixel so no rim of the key is left
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const mn = Math.min(alpha[i], x > 0 ? alpha[i - 1] : 0, x < W - 1 ? alpha[i + 1] : 0, y > 0 ? alpha[i - W] : 0, y < H - 1 ? alpha[i + W] : 0);
      px[i * 4 + 3] = Math.round(Math.min(alpha[i], mn * 0.6 + alpha[i] * 0.4) * 255);
    }
  }
  if (already) {
    // AI Studio pre-cut these; its edges keep a tint of the key colour, so remove it the same way
    const greenKey = /pickle-banana|garland|flag|lily/.test(src);
    for (let o = 0; o < px.length; o += 4) {
      const r = px[o], g = px[o + 1], b = px[o + 2], al = px[o + 3];
      if (!greenKey) { const ex = Math.min(r, b) - g - 8; if (ex > 0) { px[o] = r - ex; px[o + 2] = b - ex; if (al < 250) px[o + 3] = Math.max(0, al - ex * 2); } }
      else { const ex = g - Math.max(r, b) - 8; if (ex > 0) { px[o + 1] = g - ex; if (al < 250) px[o + 3] = Math.max(0, al - ex * 2); } }
    }
  }
  // trim to the object's bounds (+2% margin), or to a shared box for animation frames
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  if (forceBox) { [x0, y0, x1, y1] = forceBox; }
  else {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const m = Math.round(Math.max(W, H) * 0.02);
  x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(W - 1, x1 + m); y1 = Math.min(H - 1, y1 + m);
  }
  if (dry) return { box: [x0, y0, x1, y1] };
  await sharp(Buffer.from(px.buffer), { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .webp({ quality: 86, alphaQuality: 90 }).toFile(`${outBase}.webp`);
  return { w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

const sizes = {};
const PAIRS = [["s07_sp_child-wave-up", "s07_sp_child-wave-down"], ["s08_sp_egret", "s08_sp_egret-down"], ["s07_sp_duck", "s07_sp_duck-flap"], ["s09_sp_palliyodam", "s09_sp_palliyodam-b"]];
for (const sec of SECTIONS) {
  if (only && only !== sec) continue;
  const dir = path.join(IN, sec), out = path.join(OUT, sec);
  fs.mkdirSync(out, { recursive: true });
  const files = fs.readdirSync(dir).filter((f) => /\.png$/i.test(f) && f.startsWith(`${sec}_`));
  for (const f of files) {
    const name = f.replace(/_transparent/, "").replace(/\.png$/i, "");
    if (sec === "s01" && !/key_00|sp_aeroplane/.test(name)) continue;          // the rest of s01 is the earlier Fold 1 set
    if (/_key_/.test(name)) { await scene(path.join(dir, f), path.join(out, name)); }
    else if (/_sp_/.test(name)) {
      const pair = PAIRS.find((p) => p.includes(name));
      if (pair) {
        // animation frames: crop both to the union of their boxes so they line up exactly
        const files2 = pair.map((n) => fs.readdirSync(dir).find((x) => x.replace(/_transparent/, "").replace(/\.png$/i, "") === n)).filter(Boolean);
        const boxes = [];
        for (const g2 of files2) boxes.push((await cutout(path.join(dir, g2), "", null, true)).box);
        const u = [Math.min(...boxes.map((b) => b[0])), Math.min(...boxes.map((b) => b[1])), Math.max(...boxes.map((b) => b[2])), Math.max(...boxes.map((b) => b[3]))];
        sizes[name] = await cutout(path.join(dir, f), path.join(out, name), u);
      } else sizes[name] = await cutout(path.join(dir, f), path.join(out, name));
    }
    process.stdout.write(".");
  }
}
fs.writeFileSync(path.join(OUT, "sections-sprite-sizes.json"), JSON.stringify(sizes, null, 1));
console.log("\ndone", Object.keys(sizes).length, "cut-outs");
