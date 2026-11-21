// Fold 1 — Kochi at Onam: a stone quay of Kerala shop-houses under tiled roofs, the water-metro
// jetty dressed in marigolds, bunting swinging on real ropes, moored boats, autos, and a crowd
// in white and gold that actually walks.
import { THREE, scene, C, M, A, box, gableRoof, stick, billboard, faceCamera, paint, shadowed, cardShadow, tex } from "./core";
import { facadeTex, plasterTex, woodTex, rng } from "./textures";
import { palm, shadeTree, banana } from "./flora";
import { drawPerson, walkPose, idlePose, type Outfit } from "../onam-figures";

export const X0 = 900;              // the city sits 900 m east of the nets
export const city = new THREE.Group();
scene.add(city);
const r = rng(11);
const QY = 1.6;                     // quay height

// ---------- quay, road, ghat steps ----------
const solid = new THREE.Group(); city.add(solid);
solid.add(box(196, QY, 15, M.quay, X0 + 8, QY / 2, -41.5));
solid.add(box(196, QY + 0.2, 40, M.quay, X0 + 8, QY / 2 - 0.1, -68));
solid.add(box(196, 0.06, 5.4, M.road, X0 + 8, QY + 0.03, -43.2));
solid.add(box(196, 0.14, 2.2, paint("#b9ad97", { wet: false }), X0 + 8, QY + 0.07, -46.9));           // pavement by the shops
for (let i = 0; i < 6; i++) solid.add(box(9, 0.3, 0.9, M.quay, X0 + 19, QY - 0.15 - i * 0.3, -37 + i * 0.9));   // steps down to the water
for (let x = -81; x <= 100; x += 9) if (Math.abs(x) > 9) {                                      // bollards and tyre fenders along the edge
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.55, 8), M.black); b.position.set(X0 + x, QY + 0.27, -34.5); solid.add(b);
  if ((x / 9) % 2 === 0) { const ty = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.13, 6, 12), M.black); ty.position.set(X0 + x + 3, 0.9, -33.9); solid.add(ty); }
}

// ---------- shop-houses ----------
const PAL = [["#ead9b0", "#f7efdd", "#3f7a68"], ["#dba55e", "#f3e4c2", "#7a3b2a"], ["#c4d3d6", "#f3f0e8", "#35648a"], ["#e9c7a0", "#fbf2e0", "#58783f"],
  ["#f1e7d2", "#c9a24a", "#8a4b2e"], ["#b7c9ad", "#f4efe2", "#6b4a2d"], ["#e6b7a4", "#f8eee2", "#2f5d6a"], ["#d6c08a", "#f6edd6", "#7d2f2a"]];
function house(x: number, w: number, h: number, floors: number, pi: number, veranda: boolean, balcony: boolean) {
  const [wall, trim, sh] = PAL[pi % PAL.length], d = 9, z = -53.5, fz = z + d / 2;
  const side = paint("#ffffff", { map: plasterTex(wall, pi + 2), wet: false });
  const front = paint("#ffffff", { map: facadeTex(wall, trim, sh, Math.max(2, Math.round(w / 3.4)), floors, pi + 1), grain: 0.45, wet: false });
  solid.add(box(w, h, d, [side, side, side, side, front, side], x, QY + h / 2, z));
  solid.add(box(w + 0.3, 0.35, d + 0.3, paint(trim, { wet: false }), x, QY + 0.17, z));
  const roof = gableRoof(w, d, h * 0.3, M.terracotta, 1.0); roof.position.set(x, QY + h, z); solid.add(roof);
  const fh = h / floors;
  if (veranda) {       // a lean-to tiled roof on posts over the pavement
    const vr = box(w + 0.8, 0.2, 3.4, M.terracotta, x, QY + fh + 0.35, fz + 1.45); vr.rotation.x = 0.3; solid.add(vr);
    for (let i = 0; i <= 3; i++) { const px = x - w / 2 + 0.3 + (i * (w - 0.6)) / 3; solid.add(stick(new THREE.Vector3(px, QY, fz + 2.8), new THREE.Vector3(px, QY + fh - 0.1, fz + 2.8), 0.11, 0.09, M.woodD)); }
  }
  if (balcony && floors > 1) {
    const by = QY + fh;
    solid.add(box(w * 0.82, 0.16, 1.3, paint(trim, { wet: false }), x, by, fz + 0.65));
    solid.add(box(w * 0.82, 0.08, 0.08, M.woodD, x, by + 0.95, fz + 1.25));
    for (let i = 0; i <= (w * 0.82) / 0.34; i++) solid.add(box(0.05, 0.9, 0.05, M.woodD, x - w * 0.41 + i * 0.34, by + 0.5, fz + 1.25));
  }
}
[[-74, 11, 8.5, 2], [-61, 13, 11.5, 3], [-47.5, 10.5, 8, 2], [-35.5, 12, 9.2, 2], [-22.5, 11.5, 12, 3],
 [22, 11, 9, 2], [34.5, 12.5, 12.2, 3], [47.5, 11, 8.4, 2], [60, 12, 9.6, 2], [73.5, 12.5, 11.5, 3]]
  .forEach(([dx, w, h, fl], i) => house(X0 + dx, w, h, fl, i, i % 3 !== 1, i % 3 === 1));
// a second, hazier row and greenery behind
for (let i = 0; i < 9; i++) { const [wall] = PAL[(i * 3 + 1) % PAL.length], w = 12 + r() * 6, h = 9 + r() * 7, x = X0 - 80 + i * 20 + r() * 6;
  solid.add(box(w, h, 8, paint(wall, { wet: false }), x, QY + h / 2, -70)); const rf = gableRoof(w, 8, h * 0.28, M.terracotta); rf.position.set(x, QY + h, -70); solid.add(rf); }
for (let i = 0; i < 11; i++) palm(solid, X0 - 82 + i * 17 + r() * 8, -61 - r() * 6, 14 + r() * 6, 0.1 + r() * 0.2, r() * 6, QY);
shadeTree(solid, X0 - 10, -58, 1.5, 0.3, 3, QY); shadeTree(solid, X0 + 12, -59, 1.3, -0.3, 5, QY);
const skyline = billboard(`${A}/s01/s01_strip_city-skyline.webp`, 300, 300 / 4.171);
skyline.position.set(X0 - 10, -16, -260); city.add(skyline);

// ---------- the water-metro jetty ----------
const jetty = new THREE.Group(); city.add(jetty);
jetty.add(box(17, 0.35, 19, paint("#ffffff", { map: woodTex("#a98556"), wet: false }), X0, QY - 0.22, -24.6));
for (let x = -7.5; x <= 7.5; x += 3.75) for (const z of [-33, -27, -21, -15.6]) jetty.add(stick(new THREE.Vector3(X0 + x, -2.5, z), new THREE.Vector3(X0 + x, QY - 0.3, z), 0.24, 0.2, M.woodD));
for (let z = -33; z <= -16; z += 2.1) for (const sx of [-8.3, 8.3]) jetty.add(stick(new THREE.Vector3(X0 + sx, QY, z), new THREE.Vector3(X0 + sx, QY + 1.05, z), 0.06, 0.06, M.white));
for (const sx of [-8.3, 8.3]) for (const y of [0.55, 1.05]) jetty.add(box(0.07, 0.07, 17.5, M.white, X0 + sx, QY + y, -24.6));
// the shed: carved ochre posts, a deep tiled roof, a ticket counter, benches, brass lamps
const POST = paint("#d7a343", { wet: false });
for (const px of [-6.2, -2.1, 2.1, 6.2]) for (const pz of [-31.5, -20.5]) {
  jetty.add(stick(new THREE.Vector3(X0 + px, QY, pz), new THREE.Vector3(X0 + px, QY + 4.6, pz), 0.2, 0.17, POST, 8));
  jetty.add(box(0.6, 0.22, 0.6, POST, X0 + px, QY + 4.55, pz), box(0.52, 0.3, 0.52, POST, X0 + px, QY + 0.15, pz));
}
jetty.add(box(13.4, 0.5, 0.3, POST, X0, QY + 4.5, -20.5), box(13.4, 0.5, 0.3, POST, X0, QY + 4.5, -31.5));
const shedRoof = gableRoof(13.6, 12, 3.1, M.terracotta, 1.5); shedRoof.position.set(X0, QY + 4.75, -26); jetty.add(shedRoof);
jetty.add(box(5, 2.6, 0.3, paint("#ffffff", { map: plasterTex("#e9dcc0", 4), wet: false }), X0 - 3.6, QY + 1.3, -31.6), box(2.2, 1.1, 0.34, M.glass, X0 - 3.6, QY + 1.7, -31.5));
for (const bx of [3.2, 5.6]) jetty.add(box(1.9, 0.12, 0.5, M.wood, X0 + bx, QY + 0.5, -30.6), box(0.1, 0.5, 0.45, M.woodD, X0 + bx - 0.8, QY + 0.25, -30.6), box(0.1, 0.5, 0.45, M.woodD, X0 + bx + 0.8, QY + 0.25, -30.6));
const LAMP = paint("#f1c56a", { emissive: "#ffcf73", emissiveK: 1.1, wet: false });
for (const lx of [-4.1, 0, 4.1]) { jetty.add(stick(new THREE.Vector3(X0 + lx, QY + 4.4, -26), new THREE.Vector3(X0 + lx, QY + 3.5, -26), 0.015, 0.015, M.black, 4)); const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), LAMP); l.position.set(X0 + lx, QY + 3.35, -26); jetty.add(l); }
banana(jetty, X0 - 7.2, QY - 0.05, -20.2, 1.15); banana(jetty, X0 + 7.2, QY - 0.05, -20.2, 1.15);
// the pookalam laid at the head of the jetty
const pook = new THREE.Mesh(new THREE.CircleGeometry(2.3, 40), new THREE.MeshBasicMaterial({ map: tex(`${A}/s01/s01_city_pookalam.webp`), transparent: true }));
pook.rotation.x = -Math.PI / 2; pook.position.set(X0, QY - 0.03, -17.6); jetty.add(pook);
shadowed(solid); shadowed(jetty);

// ---------- street lamps ----------
for (let x = -70; x <= 90; x += 20) {
  const lp = new THREE.Group();
  lp.add(stick(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 5.2, 0), 0.09, 0.06, M.black, 6), box(1.5, 0.06, 0.06, M.black, 0.6, 5.2, 0));
  const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), LAMP); l.position.set(1.3, 5.02, 0); lp.add(l);
  lp.position.set(X0 + x + 4, QY, -40.4); city.add(lp);
}

// ---------- ropes: bunting and marigold garlands that hang and swing ----------
class Rope {
  pos: THREE.Vector3[]; prev: THREE.Vector3[]; rest: number;
  constructor(public a: THREE.Vector3, public b: THREE.Vector3 | null, public n: number, slack: number, len = 0) {
    const end = b ?? a.clone().add(new THREE.Vector3(0, -len, 0));
    this.pos = Array.from({ length: n }, (_, i) => a.clone().lerp(end, i / (n - 1)));
    this.prev = this.pos.map((p) => p.clone());
    this.rest = (a.distanceTo(end) / (n - 1)) * slack;
  }
  step(dt: number, t: number, ph: number) {
    const g = -9.8 * dt * dt, wind = (Math.sin(t * 0.9 + ph) * 0.9 + Math.sin(t * 2.3 + ph * 2) * 0.35) * dt * dt, last = this.b ? this.n - 1 : this.n;
    for (let i = 1; i < last; i++) { const p = this.pos[i], q = this.prev[i], vx = (p.x - q.x) * 0.98, vy = (p.y - q.y) * 0.98, vz = (p.z - q.z) * 0.98; q.copy(p); p.x += vx + wind * 0.4; p.y += vy + g; p.z += vz + wind; }
    for (let it = 0; it < 6; it++) {
      this.pos[0].copy(this.a); if (this.b) this.pos[this.n - 1].copy(this.b);
      for (let i = 0; i < this.n - 1; i++) {
        const p = this.pos[i], q = this.pos[i + 1], d = p.distanceTo(q) || 1e-6, f = ((d - this.rest) / d) * 0.5;
        const dx = (q.x - p.x) * f, dy = (q.y - p.y) * f, dz = (q.z - p.z) * f, pinQ = this.b && i + 1 === this.n - 1;
        if (i > 0) { p.x += dx; p.y += dy; p.z += dz; } if (!pinQ) { q.x -= dx; q.y -= dy; q.z -= dz; }
      }
    }
  }
}
type Strand = { rope: Rope; inst: THREE.InstancedMesh; kind: "flags" | "marigold"; ph: number };
const strands: Strand[] = [];
const flagGeo = new THREE.BufferGeometry();
flagGeo.setAttribute("position", new THREE.Float32BufferAttribute([-0.3, 0, 0, 0.3, 0, 0, 0, -0.68, 0], 3)); flagGeo.computeVertexNormals();
const flagMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
const bloomGeo = new THREE.IcosahedronGeometry(0.1, 1);
const bloomMat = paint("#ffffff", { wet: false, grain: 0.6 });
function strand(a: THREE.Vector3, b: THREE.Vector3 | null, kind: "flags" | "marigold", len = 0) {
  const span = b ? a.distanceTo(b) : len, n = Math.max(6, Math.round(span / (kind === "flags" ? 0.85 : 0.17)));
  const rope = new Rope(a, b, n, kind === "flags" ? 1.07 : 1.1, len);
  const inst = new THREE.InstancedMesh(kind === "flags" ? flagGeo : bloomGeo, kind === "flags" ? flagMat : bloomMat, n);
  const cols = kind === "flags" ? ["#e8822e", "#f2b83a", "#d6452f", "#f0d35a", "#f7f0dc"] : ["#f39a1e", "#f6c02c", "#ef7f1a", "#f4a824"];
  for (let i = 0; i < n; i++) inst.setColorAt(i, C(kind === "marigold" && i % 9 === 8 ? "#5d8a3a" : cols[i % cols.length]));
  inst.frustumCulled = false; inst.castShadow = kind === "marigold"; city.add(inst);
  strands.push({ rope, inst, kind, ph: r() * 6 });
}
const V = (x: number, y: number, z: number) => new THREE.Vector3(X0 + x, QY + y, z);
// marigolds: swags along every eave of the shed, and hanging strings between the posts
for (const [a, b] of [[V(-6.8, 4.3, -20), V(6.8, 4.3, -20)], [V(-6.8, 4.3, -32), V(-6.8, 4.3, -20)], [V(6.8, 4.3, -32), V(6.8, 4.3, -20)]] as const) {
  const segs = 3; for (let i = 0; i < segs; i++) strand(a.clone().lerp(b, i / segs), a.clone().lerp(b, (i + 1) / segs), "marigold");
}
for (let i = 0; i <= 12; i++) strand(V(-6.2 + i * 1.03, 4.25, -20.3), null, "marigold", 0.9 + (i % 3) * 0.5);
// bunting: from the shed to the houses, and zig-zagging down the street
strand(V(-6.8, 5.2, -32), V(-24, 9.5, -49), "flags"); strand(V(6.8, 5.2, -32), V(24, 9, -49), "flags");
strand(V(-6.8, 5.2, -20), V(-30, 6.6, -40.4), "flags"); strand(V(6.8, 5.2, -20), V(34, 6.6, -40.4), "flags");
for (let x = -66; x < 80; x += 20) strand(V(x + 4, 5.3, -40.4), V(x + 14 + (r() - 0.5) * 6, 6.5 + r() * 2, -49), "flags");

// ---------- moored boats ----------
type Boat = { g: THREE.Group; x: number; z: number; ph: number };
const boats: Boat[] = [];
function boat(x: number, z: number, len: number, hull: string, trim: string, canopy: string | null, yaw: number) {
  const sh = new THREE.Shape(), w = len * 0.19;
  sh.moveTo(-len / 2, 0); sh.bezierCurveTo(-len / 4, -w, len / 4, -w, len / 2, 0); sh.bezierCurveTo(len / 4, w, -len / 4, w, -len / 2, 0);
  const hg = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 2 }); hg.rotateX(Math.PI / 2);
  const g = new THREE.Group();
  g.add(new THREE.Mesh(hg, paint(hull)));
  const rim = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false }).rotateX(Math.PI / 2), paint(trim)); rim.scale.set(1.03, 1, 1.06); rim.position.y = 0.16; g.add(rim);
  const inner = new THREE.Mesh(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), paint("#4a382a")); inner.scale.set(0.9, 1, 0.82); inner.position.y = 0.18; g.add(inner);
  for (const tx of [-len * 0.2, len * 0.15]) g.add(box(0.22, 0.06, w * 1.5, M.wood, tx, 0.24, 0));
  if (canopy) { for (const [px, pz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(stick(new THREE.Vector3(px * len * 0.16, 0.2, pz * w * 0.6), new THREE.Vector3(px * len * 0.16, 1.5, pz * w * 0.6), 0.03, 0.03, M.woodD, 4)); g.add(box(len * 0.42, 0.06, w * 1.6, paint(canopy), 0, 1.52, 0)); }
  g.rotation.y = yaw; shadowed(g); city.add(g); boats.push({ g, x, z, ph: r() * 6 });
}
boat(X0 - 17, -30.5, 6.5, "#2f6f8a", "#f1e6c8", null, 0.12); boat(X0 - 26, -31.3, 5.2, "#b5442e", "#f3d98a", null, -0.2);
boat(X0 + 31, -30.8, 7.5, "#2f5d44", "#e8c36a", "#d9cdb0", 0.08); boat(X0 + 42, -31.5, 5.6, "#e6dcc4", "#2f6f8a", null, 0.3);
boat(X0 - 44, -30.6, 8, "#3a4a6a", "#e9e2d0", "#b5552e", -0.06);

// ---------- autos (the painted ones) ----------
const autoMap = tex(`${A}/s01/s01_city_auto-rickshaw.webp`);
const autos = [0, 1, 2].map((i) => { const m = billboard(autoMap, 3.0, 3.0 / 1.46); m.geometry.translate(0, -0.06, 0); cardShadow(m, autoMap); city.add(m); return { m, x: X0 - 80 + i * 62, dir: i % 2 ? -1 : 1 }; });

// ---------- the crowd ----------
type Person = { ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; mesh: THREE.Mesh; o: Outfit; x0: number; x1: number; z: number; y: number; speed: number; x: number; dir: number; phase: number; seed: number; h: number };
const WHITE = "#f3eee2", GOLD = "#c9a24a";
const outfits: Outfit[] = [
  { kind: "mundu", cloth: WHITE, clothDark: GOLD, top: "#f4f1ea", topShade: "#d9d3c6" },
  { kind: "mundu", cloth: WHITE, clothDark: GOLD, top: "#cfe0e8", topShade: "#a9bdc6", skin: "#8a5633" },
  { kind: "mundu", cloth: WHITE, clothDark: "#2e6a4f", top: "#efd9c3", topShade: "#d0b79e", bag: true },
  { kind: "saree", cloth: "#f4ecd6", clothDark: GOLD, top: "#2f6b3f", topShade: "#24522f", jasmine: true },
  { kind: "saree", cloth: "#f4ecd6", clothDark: GOLD, top: "#8a2a2a", topShade: "#6a1e1e", jasmine: true, skin: "#8a5633" },
  { kind: "saree", cloth: "#f2e7c9", clothDark: "#b53a2a", top: "#c9a24a", topShade: "#a5832f", jasmine: true },
  { kind: "mundu", cloth: "#f0e8d6", clothDark: "#8a2f2a", top: "#b8704b", topShade: "#96583a" },
  { kind: "saree", cloth: "#f6efdc", clothDark: "#2e6a4f", top: "#e0b84a", topShade: "#b9963a", jasmine: true },
];
const people: Person[] = [];
function person(o: Outfit, x0: number, x1: number, z: number, y: number, speed: number, seed: number, h = 1) {
  const cv = document.createElement("canvas"); cv.width = 128; cv.height = 256;
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.0 * h, 2.0 * h), new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.3, side: THREE.DoubleSide }));
  mesh.geometry.translate(0, 0.88 * h, 0); cardShadow(mesh, t); city.add(mesh);
  people.push({ ctx: cv.getContext("2d")!, tex: t, mesh, o, x0, x1, z, y, speed, x: x0 + r() * (x1 - x0), dir: r() < 0.5 ? 1 : -1, phase: r() * 6, seed, h });
}
for (let i = 0; i < 16; i++) person(outfits[i % outfits.length], X0 - 70, X0 + 70, -36 - r() * 3.2, QY, 0.85 + r() * 0.55, i, 0.92 + r() * 0.14);       // strolling the quay
for (let i = 0; i < 9; i++) person(outfits[(i + 3) % outfits.length], X0 - 6.5, X0 + 6.5, -30 + r() * 12, QY - 0.05, i < 4 ? 0.6 + r() * 0.3 : 0, i + 20, 0.92 + r() * 0.14);   // on the jetty
for (let i = 0; i < 8; i++) person(outfits[(i + 5) % outfits.length], X0 - 60 + i * 16, X0 - 58 + i * 16, -46.6, QY + 0.14, 0, i + 40);   // at the shop fronts
for (let i = 0; i < 2; i++) person({ ...outfits[1], cloth: "#e9d9b6" }, X0 - 30, X0 + 30, -37.5, QY, 1.5, i + 60, 0.62);                    // children running

let frameN = 0;
const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), qf = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), sc = new THREE.Vector3(), XA = new THREE.Vector3(1, 0, 0), tan = new THREE.Vector3();
export function updateCity(t: number, dt: number, active: boolean) {
  city.visible = active;
  if (!active) return;
  frameN++;
  for (const st of strands) {
    st.rope.step(dt, t, st.ph);
    for (let i = 0; i < st.rope.n; i++) {
      const p = st.rope.pos[i];
      if (st.kind === "flags") {
        tan.copy(st.rope.pos[Math.min(i + 1, st.rope.n - 1)]).sub(st.rope.pos[Math.max(i - 1, 0)]).normalize();
        q4.setFromUnitVectors(XA, tan).multiply(qf.setFromAxisAngle(XA, Math.sin(t * 6 + i * 0.9 + st.ph) * 0.4));
        m4.compose(p, q4, one);
      } else m4.compose(p, q4.identity(), sc.set(1, 0.8 + (i % 2) * 0.3, 1));
      st.inst.setMatrixAt(i, m4);
    }
    st.inst.instanceMatrix.needsUpdate = true;
  }
  for (const b of boats) { b.g.position.set(b.x + Math.sin(t * 0.3 + b.ph) * 0.15, 0.08 + Math.sin(t * 1.1 + b.ph) * 0.07, b.z); b.g.rotation.z = Math.sin(t * 0.9 + b.ph) * 0.05; b.g.rotation.x = Math.sin(t * 0.7 + b.ph * 2) * 0.03; }
  for (const a of autos) {
    a.x += a.dir * 6 * dt; if (a.x > X0 + 105) a.x = X0 - 105; if (a.x < X0 - 105) a.x = X0 + 105;
    a.m.position.set(a.x, QY + 0.06 + Math.abs(Math.sin(t * 9 + a.x)) * 0.015, a.dir > 0 ? -42.2 : -44.3); faceCamera(a.m); a.m.scale.x = a.dir > 0 ? -1 : 1;
  }
  for (const p of people) {
    if (p.speed > 0) { p.x += p.dir * p.speed * dt; if (p.x > p.x1) p.dir = -1; if (p.x < p.x0) p.dir = 1; p.phase += (p.speed * dt * 3.4) / p.h; }
    p.mesh.position.set(p.x, p.y, p.z); faceCamera(p.mesh); p.mesh.scale.x = p.dir;
    if (p.speed > 0 || frameN % 6 === p.seed % 6) { drawPerson(p.ctx, p.speed > 0 ? walkPose(p.phase) : idlePose(t, p.seed), p.o); p.tex.needsUpdate = true; }
  }
  faceCamera(skyline);
}
