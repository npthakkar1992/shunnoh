// Converts the Guest of Onam fold-1 source art into web-ready WebP.
// Run from the shunnoh/ folder:  node scripts/onam-assets.mjs
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("../guest-of-onam/assets/s01");
const OUT = path.resolve("public/stories/guest-of-onam/s01");
await mkdir(OUT, { recursive: true });

// --- Keyframes: patch out the bottom-right sparkle watermark, export 2 sizes
const keyDir = path.join(SRC, "keyframes");
for (const f of (await readdir(keyDir)).filter((f) => f.endsWith(".png"))) {
  const img = sharp(path.join(keyDir, f));
  const { width: W, height: H } = await img.metadata();
  const bw = Math.round(W * 0.07), bh = Math.round(H * 0.125);
  const bx = W - bw - Math.round(W * 0.008), by = H - bh - Math.round(H * 0.012);
  // clone the area just left of the watermark, mirrored, with a feathered edge
  const patch = await sharp(path.join(keyDir, f)).extract({ left: bx - bw, top: by, width: bw, height: bh }).flop().toBuffer();
  const mask = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}"><defs><radialGradient id="g"><stop offset="0.45" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="${bw}" height="${bh}" fill="url(#g)"/></svg>`)).png().toBuffer();
  const feathered = await sharp(patch).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  const fixed = await img.composite([{ input: feathered, left: bx, top: by }]).png().toBuffer();
  const name = f.replace(".png", "");
  await sharp(fixed).resize({ width: 2560 }).webp({ quality: 80 }).toFile(path.join(OUT, `${name}.webp`));
  await sharp(fixed).resize({ width: 1400 }).webp({ quality: 76 }).toFile(path.join(OUT, `${name}-sm.webp`));
  console.log("key", name);
}

// --- Sprites: [file, max width, max height]
const S = [
  ["s01_city_man-mundu_01", 0, 900], ["s01_city_man-mundu_02", 0, 900],
  ["s01_city_woman-saree_01", 0, 900], ["s01_city_woman-saree_02", 0, 900],
  ["s01_city_auto-rickshaw", 1200, 0], ["s01_city_marigold-garland", 2000, 0],
  ["s01_city_pookalam", 1200, 0],
  ["s01_river_hyacinth-clump_01", 1100, 0], ["s01_river_hyacinth-clump_02", 677, 0],
  ["s01_river_hyacinth-clump_03", 954, 0], ["s01_river_hyacinth-clump_04", 1100, 0],
  ["s01_river_hyacinth-flower_01", 0, 700], ["s01_river_canoe", 1400, 0],
  ["s01_bird_kingfisher-flying", 935, 0], ["s01_bird_kite-flying_01", 1100, 0], ["s01_bird_kite-flying_02", 1022, 0],
  ["s01_cloud_fair_01", 1600, 0], ["s01_cloud_fair_03", 1600, 0], ["s01_cloud_fair_05", 1600, 0],
  ["s01_port_cargo-ship-hull", 2418, 0], ["s01_port_tugboat", 863, 0],
  ["s01_port_crane-base", 0, 1600], ["s01_port_crane-boom", 1224, 0],
  ...[1, 2, 3, 4, 5].flatMap((n) => [[`s01_port_container_0${n}`, 520, 0], [`s01_port_candy_0${n}`, 520, 0]]),
  ["s01_net_beam-and-frame", 2286, 0], ["s01_net_mesh", 1600, 0], ["s01_net_platform", 1800, 0],
  ["s01_net_counterweights", 1000, 0], ["s01_net_fisherman_01", 365, 0], ["s01_net_fisherman_02", 511, 0],
  ["s01_net_silhouette-far_01", 927, 0], ["s01_net_silhouette-far_02", 1032, 0], ["s01_net_silhouette-far_03", 726, 0],
  ["s01_boat_water-metro-side", 640, 0], ["s01_boat_wake", 640, 0],
];
for (const [name, w, h] of S) {
  await sharp(path.join(SRC, "img", `${name}.png`))
    .resize({ width: w || undefined, height: h || undefined, withoutEnlargement: true })
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile(path.join(OUT, `${name}.webp`));
}
console.log("sprites", S.length);
