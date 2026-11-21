// Converts the Gemini dioramas (agent-prompts/08-dioramas.md) into web images for option 2.
// In:  story-workspace/guest-of-onam/ready assets/dioramas/d01-city.png … d06-nets.png
// Out: public/stories/guest-of-onam/diorama/d0N-*.webp (1600px) and d0N-*-sm.webp (640px, for the trail)
// Run: node scripts/onam-dioramas.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const IN = "story-workspace/guest-of-onam/ready assets/dioramas";
const OUT = "public/stories/guest-of-onam/diorama";
fs.mkdirSync(OUT, { recursive: true });
const files = fs.existsSync(IN) ? fs.readdirSync(IN).filter((f) => /^d0\d-.*\.(png|jpe?g|webp)$/i.test(f)) : [];
if (!files.length) console.log(`No dioramas found in "${IN}" yet.`);
for (const f of files) {
  const name = f.replace(/\.(png|jpe?g|webp)$/i, "");
  // flatten onto pure white: the page multiplies the image onto its parchment, so white disappears
  const img = sharp(path.join(IN, f)).flatten({ background: "#ffffff" });
  await img.clone().resize(1600, 1600, { fit: "inside" }).webp({ quality: 86 }).toFile(path.join(OUT, `${name}.webp`));
  await img.clone().resize(640, 640, { fit: "inside" }).webp({ quality: 82 }).toFile(path.join(OUT, `${name}-sm.webp`));
  console.log(`${f} → ${OUT}/${name}.webp`);
}
