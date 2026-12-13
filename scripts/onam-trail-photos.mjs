// The Guest of Onam — trail page: prepares the chosen trip photos for the web.
// In:  ../guest-of-onam/references/sNN-*/graded/refNN_*.jpg   Out: public/stories/guest-of-onam/photos/sNN-refNN(.webp|-sm.webp)
// Location and camera data are dropped (sharp writes no metadata unless asked).
import sharp from "sharp"; import fs from "fs"; import path from "path";
const SRC = "../guest-of-onam/references", OUT = "public/stories/guest-of-onam/photos";
const PICK = {   // earlier picks still used (the edited photos below lead each gallery)
  s01: [2, 3, 9], s02: [5, 8, 12], s03: [1, 5], s04: [3, 7, 10], s05: [12],
  s06: [1, 5, 7], s07: [3], s08: [10], s09: [11, 14], s10: [7, 4, 10],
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

// The edited trip photos (guest-of-onam/edited-trail-photos/, unzipped from "Edited pictures for trail-1-001.zip").
// The editor removed all location data, so each was placed in a section by what it shows (and its capture date where one survived).
// Listed by the start of each file name; output: public/stories/guest-of-onam/photos/sNN-e<that start>.webp
const ED = "../guest-of-onam/edited-trail-photos/Edited pictures for trail";
export const EDITED = {
  s01: ["5AC895ED", "A5839D59", "5EE1B361", "D4029664"],
  s02: ["C3EA1D32", "58F13483", "771365DD", "028392C8", "DSC04181", "DSC04187"],
  s03: ["BD96D423", "E1B03BB0", "B3092FE2", "8847341D", "1C88B9DA", "9672BB82"],
  s04: ["210E903C", "BE3B8A3A", "DSC03736", "DSC03875", "6FDA2E45"],
  s05: ["00233D0E", "E5BC529F", "ABD3DA64", "81668004", "0ABB7DAE", "3CACDAAB", "1F1CE032"],
  s06: ["3E4D28C6", "IMG_2858", "A5AC1A9F"],
  s07: ["57F67E2D", "5ADBA172", "E5EE5F57", "20C0C64B", "8E70B50E"],
  s08: ["4AE0B1BD", "ED297250", "5B1F14CB", "C0B21C48", "852E541D", "DB68D32B", "EC721E70"],
  s09: ["875F06F6", "7D11AF2F", "0970E76D", "772D4EF8", "930E5A23"],
  s10: ["E0F8F304", "5639C56C", "3BFC4102"],
};
if (fs.existsSync(ED)) {
  const files = fs.readdirSync(ED);
  for (const [sec, list] of Object.entries(EDITED)) for (const k of list) {
    const f = files.find((x) => x.startsWith(k));
    if (!f) { console.warn("missing", k); continue; }
    const base = path.join(OUT, `${sec}-e${k.toLowerCase()}`);
    const img = sharp(path.join(ED, f)).rotate();   // writes no metadata: capture data is dropped
    await img.clone().resize(1500, 1500, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(base + ".webp");
    await img.clone().resize(760, 760, { fit: "inside" }).webp({ quality: 74 }).toFile(base + "-sm.webp");
    process.stdout.write("+");
  }
  console.log(" edited done");
}
