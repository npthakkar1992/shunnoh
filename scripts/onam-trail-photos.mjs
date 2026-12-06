// The Guest of Onam — trail page: prepares the chosen trip photos for the web.
// In:  ../guest-of-onam/references/sNN-*/graded/refNN_*.jpg   Out: public/stories/guest-of-onam/photos/sNN-refNN(.webp|-sm.webp)
// Location and camera data are dropped (sharp writes no metadata unless asked).
import sharp from "sharp"; import fs from "fs"; import path from "path";
const SRC = "../guest-of-onam/references", OUT = "public/stories/guest-of-onam/photos";
const PICK = {
  s01: [8, 2, 3, 4, 9], s02: [3, 5, 8, 9, 12], s03: [9, 1, 5, 6, 10], s04: [6, 2, 3, 7, 10], s05: [2, 7, 8, 10, 12],
  s06: [2, 1, 5, 7], s07: [1, 3, 5, 8], s08: [2, 6, 8, 10], s09: [2, 1, 11, 14], s10: [7, 1, 4, 9, 10],
  hero: [["s09", 4]],
};
fs.mkdirSync(OUT, { recursive: true });
const dirs = fs.readdirSync(SRC);
for (const [sec, list] of Object.entries(PICK)) for (const item of list) {
  const [from, n] = Array.isArray(item) ? item : [sec, item];
  const dir = path.join(SRC, dirs.find((d) => d.startsWith(from)), "graded");
  const f = fs.readdirSync(dir).find((x) => x.startsWith(`ref${String(n).padStart(2, "0")}_`));
  const base = path.join(OUT, `${sec}-ref${String(n).padStart(2, "0")}`);
  const img = sharp(path.join(dir, f)).rotate();
  await img.clone().resize(1500, 1500, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(base + ".webp");
  await img.clone().resize(760, 760, { fit: "inside" }).webp({ quality: 74 }).toFile(base + "-sm.webp");
  process.stdout.write(".");
}
console.log(" done");

// The landing image (wide, and a portrait one for phones once it exists) and the clean illustrated map, from ready assets/s00/
const S00 = "../guest-of-onam/ready assets/s00", O00 = "public/stories/guest-of-onam/s00";
if (fs.existsSync(S00)) {
  fs.mkdirSync(O00, { recursive: true });
  for (const f of fs.readdirSync(S00).filter((x) => /\.png$/i.test(x) && !/gouache/.test(x))) {   // the natural landing was chosen; the gouache one stays in ready assets only
    const base = path.join(O00, f.replace(/\.png$/i, ""));
    await sharp(path.join(S00, f)).webp({ quality: 84 }).toFile(base + ".webp");
    await sharp(path.join(S00, f)).resize(760, 760, { fit: "inside" }).webp({ quality: 76 }).toFile(base + "-sm.webp");
  }
  console.log("s00 done");
}
