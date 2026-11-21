// Fold 1 — the river. First a mangrove bank with rafts of hyacinth that part around the boat and
// the pointer; then a resort lawn where coconut palms lean out over their own reflections.
import { THREE, scene, camera, M, A, box, stick, billboard, faceCamera, pointer, ripple, paint, shadowed, cardShadow, gableRoof } from "./core";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { plasterTex, rng } from "./textures";
import { palm, mangrove, shadeTree, bush } from "./flora";
import { drawPerson, idlePose, type Outfit } from "../onam-figures";

export const river = new THREE.Group();
scene.add(river);
const r = rng(7);
const BZ = -38;                      // the waterline of the north bank

// ---------- the mangrove bank (x 560–850) ----------
const land = new THREE.Group(); river.add(land);
land.add(box(262, 1.3, 70, M.grassD, 674, 0.05, BZ - 37));
land.add(box(262, 0.7, 5, paint("#6b5f4c"), 674, 0.0, BZ - 1.5));                                   // muddy edge
for (let x = 566; x < 802; x += 9 + r() * 9) mangrove(land, x, BZ + 1.5 + r() * 2.5, 0.8 + r() * 0.7, Math.round(x));
for (let x = 572; x < 802; x += 11 + r() * 12) palm(land, x, BZ - 7 - r() * 10, 12 + r() * 7, 0.12 + r() * 0.3, 0.4 + (r() - 0.5), 0.7);
for (let x = 580; x < 800; x += 34 + r() * 20) shadeTree(land, x, BZ - 12 - r() * 6, 1.4 + r() * 0.6, (r() - 0.5) * 0.8, Math.round(x), 0.7);
for (let x = 560; x < 805; x += 30) { const m = billboard(`${A}/s01/s01_strip_mid-bank-trees.webp`, 44, 44 / 1.858, 0.5); m.position.set(x + r() * 10, 0.3, BZ - 34 - r() * 8); river.add(m); }

// ---------- hyacinth: rafts that bob, drift, and get pushed aside ----------
const raftArt = [
  [`${A}/scene/hyacinth_a.webp`, 2.548], [`${A}/scene/hyacinth_b.webp`, 1.88],
  [`${A}/s01/s01_river_hyacinth-clump_02.webp`, 1.21], [`${A}/s01/s01_river_hyacinth-clump_03.webp`, 2.68],
  [`${A}/scene/hyacinth_a.webp`, 2.548], [`${A}/s01/s01_river_hyacinth-clump_03.webp`, 2.68],
] as const;
type Raft = { m: THREE.Mesh; home: THREE.Vector3; off: THREE.Vector2; vel: THREE.Vector2; ph: number };
const rafts: Raft[] = [];
for (let i = 0; i < 130; i++) {
  const [url, asp] = raftArt[i % raftArt.length];
  const band = r(), z = band < 0.3 ? -12 + r() * 7 : band < 0.75 ? -26 + r() * 14 : BZ + 3 + r() * 9;   // by the boat, mid-river, against the bank
  const w = (z > -13 ? 2.2 : 3.4) + r() * 2.6;
  const m = billboard(url, w, w / asp); m.geometry.translate(0, (-0.2 * w) / asp, 0); river.add(m);
  rafts.push({ m, home: new THREE.Vector3(556 + r() * 290, 0, z), off: new THREE.Vector2(), vel: new THREE.Vector2(), ph: r() * 6 });
}

// ---------- a boatman poling a canoe along the bank ----------
const canoe = new THREE.Group();
{ const sh = new THREE.Shape(), len = 7, w = 0.55; sh.moveTo(-len / 2, 0); sh.bezierCurveTo(-len / 4, -w, len / 4, -w, len / 2, 0); sh.bezierCurveTo(len / 4, w, -len / 4, w, -len / 2, 0);
  canoe.add(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 }).rotateX(Math.PI / 2), paint("#3a2f28")));
  const inner = new THREE.Mesh(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), paint("#5a4636")); inner.scale.set(0.9, 1, 0.8); inner.position.y = 0.1; canoe.add(inner); }
const pole = stick(new THREE.Vector3(0.9, -0.6, 0.35), new THREE.Vector3(-0.3, 3.4, 0.35), 0.03, 0.03, M.woodL, 5); canoe.add(pole);
shadowed(canoe); river.add(canoe);
const BOATMAN: Outfit = { kind: "lungi", cloth: "#3f6e5a", clothDark: "#274a3c", top: "#e9e1cf", topShade: "#c9c0ab", headband: true };
const bmCv = document.createElement("canvas"); bmCv.width = 128; bmCv.height = 256;
const bmTex = new THREE.CanvasTexture(bmCv); bmTex.colorSpace = THREE.SRGBColorSpace;
const boatman = new THREE.Mesh(new THREE.PlaneGeometry(1, 2).translate(0, 0.88, 0), new THREE.MeshBasicMaterial({ map: bmTex, alphaTest: 0.3, side: THREE.DoubleSide }));
cardShadow(boatman, bmTex); river.add(boatman);

// ---------- the resort lawn (x 380–560) ----------
const resort = new THREE.Group(); river.add(resort);
resort.add(box(190, 1.2, 60, M.grass, 465, 0.25, BZ - 30));
resort.add(box(190, 1.0, 1.2, M.quay, 465, 0.3, BZ + 0.3));                                          // a low stone edge
function villa(x: number, z: number, w: number, wall: string) {
  const body = paint("#ffffff", { map: plasterTex(wall, Math.round(x)), wet: false });
  resort.add(box(w, 5, 9, body, x, 3.35, z));
  const win = paint("#f3d48a", { emissive: "#ffc66a", emissiveK: 0.9, wet: false });
  for (let i = 0; i < Math.round(w / 3.2); i++) { const wx = x - w / 2 + 1.8 + i * 3.2; resort.add(box(1.3, 2.1, 0.12, win, wx, 3.1, z + 4.52), box(1.6, 0.12, 0.2, M.woodD, wx, 4.25, z + 4.55), box(0.08, 2.1, 0.16, M.woodD, wx, 3.1, z + 4.56)); }
  const rf = new THREE.Group(); rf.add(box(w + 3, 0.22, 8.5, M.terracotta, 0, 0, 3.4)); (rf.children[0] as THREE.Mesh).rotation.x = 0.42; rf.position.set(x, 6.2, z + 1.2); resort.add(rf);
  const rb = box(w + 3, 0.22, 8.5, M.terracotta, x, 6.2, z - 2.2); rb.rotation.x = -0.42; resort.add(rb);
  resort.add(box(w + 1.5, 0.3, 3.4, paint("#d9cfbd", { wet: false }), x, 0.98, z + 6.2));             // veranda floor
  for (let i = 0; i <= Math.round(w / 3); i++) resort.add(stick(new THREE.Vector3(x - w / 2 - 0.4 + i * ((w + 0.8) / Math.round(w / 3)), 1.1, z + 7.6), new THREE.Vector3(x - w / 2 - 0.4 + i * ((w + 0.8) / Math.round(w / 3)), 4.5, z + 7.6), 0.13, 0.11, M.woodD));
}
villa(520, BZ - 22, 17, "#f1e9d6"); villa(470, BZ - 26, 22, "#efe2c6"); villa(418, BZ - 22, 16, "#f3ead8");
// loungers under thatched umbrellas, lamps, flowering bushes, a hedge
const thatch = paint("#c2a064", { flat: true, wet: false }), towel = [paint("#e9e2d2", { wet: false }), paint("#c9a24a", { wet: false }), paint("#8fb3b8", { wet: false })];
for (let i = 0; i < 9; i++) {
  const x = 398 + i * 19 + r() * 6, z = BZ - 5 - r() * 5;
  for (const dx of [-1.1, 1.1]) { const l = new THREE.Group(); l.add(box(2.0, 0.12, 0.7, M.wood, 0, 0.35, 0), box(0.9, 0.1, 0.7, M.wood, -1.2, 0.6, 0), box(1.9, 0.05, 0.62, towel[i % 3], 0, 0.42, 0)); (l.children[1] as THREE.Mesh).rotation.z = -0.6; l.position.set(x + dx, 0.85, z); l.rotation.y = Math.PI / 2 + 0.1 * dx; resort.add(l); }
  resort.add(stick(new THREE.Vector3(x, 0.85, z), new THREE.Vector3(x, 3.5, z), 0.06, 0.05, M.woodD, 5));
  const um = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.1, 9), thatch); um.position.set(x, 3.9, z); resort.add(um);
}
const bloom = [paint("#cf4f8c", { wet: false }), paint("#e8813a", { wet: false }), paint("#f1e9d6", { wet: false })];
for (let x = 384; x < 552; x += 7 + r() * 9) {
  const z = BZ - 11 - r() * 6, rad = 0.9 + r() * 0.8; if (x > 434 && x < 478) continue;                 // the pool lies here
  bush(resort, x, 0.85, z, rad, Math.round(x));
  for (let k = 0; k < 9; k++) { const f = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16 + r() * 0.12, 0), bloom[Math.round(x) % 3]); f.position.set(x + (r() - 0.5) * rad * 1.7, 0.85 + rad * (0.5 + r() * 0.7), z + (r() - 0.2) * rad); resort.add(f); }
}
const LAMP = paint("#f1c56a", { emissive: "#ffcf73", emissiveK: 1.2, wet: false });
for (let x = 392; x < 552; x += 16) { resort.add(stick(new THREE.Vector3(x, 0.85, BZ - 1.6), new THREE.Vector3(x, 2.0, BZ - 1.6), 0.05, 0.05, M.black, 5)); const l = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), LAMP); l.position.set(x, 2.1, BZ - 1.6); resort.add(l); }
// the palms that lean out over the water
[[388, 15, 0.62, 0.3], [401, 12, 0.35, -0.15], [417, 16, 0.75, 0.15], [433, 13, 0.3, 0.5], [449, 15, 0.68, -0.1], [462, 11, 0.4, 0.2], [478, 16, 0.7, 0.35],
 [494, 12, 0.36, -0.3], [509, 15, 0.66, 0.1], [524, 13, 0.42, 0.4], [540, 16, 0.72, -0.05], [553, 12, 0.3, 0.2]]
  .forEach(([x, h, lean, yaw]) => palm(resort, x, BZ - 1.5 - (lean < 0.5 ? 4 : 0), h, lean, yaw, 0.8));
for (let x = 390; x < 556; x += 13 + r() * 10) palm(resort, x, BZ - 36 - r() * 8, 14 + r() * 6, 0.1 + r() * 0.2, r() * 6, 0.85);
shadeTree(resort, 496, BZ - 13, 1.7, 0.5, 8, 0.85); shadeTree(resort, 443, BZ - 15, 1.5, -0.4, 12, 0.85); shadeTree(resort, 396, BZ - 30, 1.8, 0.2, 14, 0.85);
// the hotel itself, set back behind the villas: three floors of deep verandas under a tiled roof
{
  const HX = 472, HZ = BZ - 47, HW = 66, HH = 12.6, HD = 12, fz = HZ + HD / 2, fh = HH / 3;
  resort.add(box(HW, HH, HD, paint("#ffffff", { map: plasterTex("#efe3c8", 5), wet: false }), HX, 0.85 + HH / 2, HZ));
  const roof = gableRoof(HW, HD + 3, 4.4, M.terracotta, 1.4); roof.position.set(HX, 0.85 + HH, HZ + 1.2); resort.add(roof);
  const slabs: THREE.BufferGeometry[] = [], cols: THREE.BufferGeometry[] = [], dark: THREE.BufferGeometry[] = [], lit: THREE.BufferGeometry[] = [], rails: THREE.BufferGeometry[] = [];
  const bx = (w: number, h: number, d: number, x: number, y: number, z: number) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  for (let f = 0; f < 3; f++) {
    const y0 = 0.85 + f * fh;
    slabs.push(bx(HW + 1, 0.28, 3.2, HX, y0 + fh, fz + 1.5));
    if (f) { slabs.push(bx(HW + 1, 0.22, 3.2, HX, y0, fz + 1.5)); rails.push(bx(HW + 0.6, 0.09, 0.09, HX, y0 + 1.05, fz + 3.0), bx(HW + 0.6, 0.06, 0.06, HX, y0 + 0.6, fz + 3.0)); }
    for (let i = 0; i <= 16; i++) { const x = HX - HW / 2 + (i * HW) / 16; cols.push(bx(0.42, fh, 0.42, x, y0 + fh / 2, fz + 2.9)); if (f) rails.push(bx(0.07, 1.05, 0.07, x + HW / 32, y0 + 0.55, fz + 3.0)); }
    for (let i = 0; i < 16; i++) { const x = HX - HW / 2 + ((i + 0.5) * HW) / 16; (r() < 0.45 ? lit : dark).push(bx(2.3, fh * 0.66, 0.14, x, y0 + fh * 0.42, fz + 0.06)); }
  }
  const trim = paint("#f6efe0", { wet: false });
  resort.add(new THREE.Mesh(mergeGeometries(slabs), trim), new THREE.Mesh(mergeGeometries(cols), trim), new THREE.Mesh(mergeGeometries(rails), M.woodD),
    new THREE.Mesh(mergeGeometries(dark), paint("#3b4a50", { wet: false, grain: 0.4 })), new THREE.Mesh(mergeGeometries(lit), paint("#f3d48a", { emissive: "#ffc66a", emissiveK: 0.85, wet: false })));
}
// a pool cut into the lawn, with pale stone coping and a paved walk down to the water
resort.add(box(31, 0.14, 11, paint("#e6dcc4", { wet: false }), 456, 0.84, BZ - 13), box(28, 0.14, 8, paint("#5fbac4", { emissive: "#2f8f9c", emissiveK: 0.35, grain: 0.5, wet: false }), 456, 0.88, BZ - 13));
resort.add(box(3, 0.1, 7, paint("#d8ccb2", { wet: false }), 456, 0.86, BZ - 4));
// two timber jetties with the resort's launches tied up
function launch(x: number, z: number, hullCol: string, stripe: string) {
  const g = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-3.2, -0.95); sh.lineTo(1.4, -0.95); sh.bezierCurveTo(2.8, -0.9, 3.7, -0.4, 4.1, 0); sh.bezierCurveTo(3.7, 0.4, 2.8, 0.9, 1.4, 0.95); sh.lineTo(-3.2, 0.95); sh.closePath();
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.95, bevelEnabled: false }).rotateX(-Math.PI / 2), paint(hullCol)); hull.position.y = -0.25; g.add(hull);
  const band = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }).rotateX(-Math.PI / 2), paint(stripe, { wet: false })); band.scale.set(1.01, 1, 1.03); band.position.y = 0.5; g.add(band);
  g.add(box(2.6, 0.08, 1.9, paint("#f3ecdc", { wet: false }), -1.2, 2.15, 0), box(1.5, 0.5, 1.5, M.glass, 0.2, 1.0, 0), box(4.4, 0.08, 1.5, M.wood, -0.6, 0.72, 0));
  for (const [px, pz] of [[-2.4, -0.85], [-2.4, 0.85], [0, -0.85], [0, 0.85]]) g.add(stick(new THREE.Vector3(px, 0.7, pz), new THREE.Vector3(px, 2.12, pz), 0.04, 0.04, M.white, 4));
  g.position.set(x, 0, z); resort.add(g); return g;
}
const launches: THREE.Group[] = [];
for (const [x, hc, st] of [[503, "#f1ebdf", "#2e6e73"], [428, "#f1ebdf", "#b5552e"]] as const) {
  resort.add(box(2.6, 0.18, 10, M.wood, x, 0.95, BZ + 5.4));
  for (let i = 0; i < 4; i++) for (const dx of [-1.15, 1.15]) resort.add(stick(new THREE.Vector3(x + dx, -1.2, BZ + 1.6 + i * 2.8), new THREE.Vector3(x + dx, 1.5, BZ + 1.6 + i * 2.8), 0.12, 0.1, M.woodD, 6));
  launches.push(launch(x + 3.2, BZ + 7, hc, st));
  resort.add(stick(new THREE.Vector3(x + 1.2, 1.4, BZ + 7), new THREE.Vector3(x + 2.2, 0.7, BZ + 7), 0.03, 0.03, M.rope, 4));
}
shadowed(land); shadowed(resort);

let lastPole = 0;
export function updateRiver(t: number, dt: number, active: boolean) {
  river.visible = active;
  if (!active) return;
  const bx = camera.position.x, bz = camera.position.z;   // our boat is where the camera rides
  for (const rf of rafts) {
    const px = rf.home.x + rf.off.x, pz = rf.home.z + rf.off.y;
    if (Math.abs(px - bx) > 90) { rf.m.visible = false; continue; }
    rf.m.visible = true;
    const dx = px - bx, dz = pz - (bz - 5), d = Math.hypot(dx * 0.6, dz);      // the bow pushes rafts aside as we pass
    if (d < 8) { const f = (1 - d / 8) * 7 * dt; rf.vel.y += Math.sign(dz || -1) * f; rf.vel.x += Math.sign(dx || 1) * f * 0.25; if (Math.random() < dt * 1.5) ripple(px, pz, 0.35); }
    if (pointer.live) {
      const ex = px - pointer.x, ez = pz - pointer.z, e = Math.hypot(ex, ez);
      if (e < 3.6) { const f = (1 - e / 3.6) * 8 * dt; rf.vel.x += (ex / (e || 1)) * f; rf.vel.y += (ez / (e || 1)) * f; }
    }
    rf.vel.addScaledVector(rf.off, -0.16 * dt).multiplyScalar(0.975); rf.off.addScaledVector(rf.vel, dt * 2);
    rf.m.position.set(px, Math.sin(t * 1.1 + rf.ph + px * 0.3) * 0.06, pz);
    faceCamera(rf.m); rf.m.rotation.z = Math.sin(t * 0.9 + rf.ph) * 0.03 + rf.vel.x * 0.04;
  }
  // the canoe keeps a little ahead of us along the mangroves; the boatman leans into his pole
  const cx = Math.min(840, Math.max(575, bx - 26 + Math.sin(t * 0.07) * 6));
  const push = (t * 0.45) % 1;
  canoe.position.set(cx, 0.06 + Math.sin(t * 1.3) * 0.03, BZ + 9); canoe.rotation.z = Math.sin(t * 0.9) * 0.03;
  pole.rotation.z = -0.25 + push * 0.5;
  if (push < 0.05 && t - lastPole > 1) { lastPole = t; ripple(cx + 0.9, BZ + 9.4, 0.5); }
  boatman.position.set(cx - 0.4, 0.3 + Math.sin(t * 1.3) * 0.03, BZ + 9); faceCamera(boatman); boatman.scale.x = -1;
  const pose = idlePose(t, 3); pose.lean = 0.12 + push * 0.22; pose.shF = 1.1 - push * 0.5; pose.elF = 0.5; pose.shB = 0.8 - push * 0.4; pose.elB = 0.6; pose.kneeF = 0.15 + push * 0.2;
  drawPerson(bmCtx, pose, BOATMAN); bmTex.needsUpdate = true;
  launches.forEach((l, i) => { l.position.y = Math.sin(t * 1.1 + i * 2) * 0.05; l.rotation.z = Math.sin(t * 0.8 + i) * 0.025; l.rotation.x = Math.sin(t * 0.6 + i * 3) * 0.012; });
  for (const o of river.children) if (o.userData.billboard && o.visible) faceCamera(o);
}
const bmCtx = bmCv.getContext("2d")!;
