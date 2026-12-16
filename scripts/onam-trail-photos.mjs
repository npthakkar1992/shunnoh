// The Guest of Onam — trail page: prepares the chosen trip photos for the web.
// Location and camera data are dropped (sharp writes no metadata unless asked).
import sharp from "sharp"; import fs from "fs"; import path from "path";
const SRC = "../guest-of-onam/references", OUT = "public/stories/guest-of-onam/photos";
// The earlier picks (references/) are no longer used: every gallery is now the numbered set below.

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

// The trip photos, numbered by Barnali in the order each gallery shows them
// (guest-of-onam/edited-trail-numbered/, unzipped from "Edited pictures for trail numbered.zip": one folder per section).
// Output: public/stories/guest-of-onam/photos/sNN-nMM(.webp|-sm.webp), MM = the number at the start of the file name.
const NUM = "../guest-of-onam/edited-trail-numbered/Edited pictures for trail numbered";
export const FOLDERS = {
  s01: "Arriving by water", s02: "Fort Kochi", s03: "Jew Town", s04: "Islands of kochi", s05: "Trikakara",
  s06: "Vaikom", s07: "Kayakinh", s08: "Water Lilly", s09: "Aranmula", s10: "Boat race",
};
const SKIP = ["s01-5"];   // left out at Barnali's request: the container cranes in Arriving by water
const out = async (src, sec, n) => {
  const base = path.join(OUT, `${sec}-n${String(n).padStart(2, "0")}`);
  // Full size and near-lossless (only the two 4032px photos are brought down to 2560px); never cropped.
  // sharp writes no metadata: location and capture data are dropped.
  const img = sharp(src).rotate();
  await img.clone().resize(2560, 2560, { fit: "inside", withoutEnlargement: true }).webp({ quality: 92, smartSubsample: true }).toFile(base + ".webp");
  await img.clone().resize(1280, 1280, { fit: "inside", withoutEnlargement: true }).webp({ quality: 90, smartSubsample: true }).toFile(base + "-sm.webp");   // phones
  process.stdout.write("+");
};
if (fs.existsSync(NUM)) {
  for (const [sec, dir] of Object.entries(FOLDERS)) {
    const d = path.join(NUM, dir);
    for (const f of fs.readdirSync(d).filter((x) => /^\d+/.test(x) && /\.jpe?g$/i.test(x))) {
      if (SKIP.includes(`${sec}-${parseInt(f, 10)}`)) continue;
      await out(path.join(d, f), sec, parseInt(f, 10));
    }
  }
  // added later, shared in chat: edited-trail-numbered/added/"sNN-M name.jpg" → sNN-nMM
  const ADD = path.join(NUM, "..", "added");
  if (fs.existsSync(ADD)) for (const f of fs.readdirSync(ADD).filter((x) => /^s\d\d-\d+/.test(x))) await out(path.join(ADD, f), f.slice(0, 3), parseInt(f.slice(4), 10));
  console.log(" numbered done");
}
