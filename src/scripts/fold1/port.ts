// Fold 1 — the port of Kochi: lattice ship-to-shore cranes working moored container ships,
// a yard of stacked boxes behind, and one ship steaming past with a tug — its containers
// turn into wrapped candy under the pointer.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { scene, camera, C, M, A, box, stick, setStick, wake, paint, raycaster, stage, tex, billboard, faceCamera, shadowed } from "./core";
import { deckhouseTex, steelTex, hullTex, rng } from "./textures";

export const port = new THREE.Group();
scene.add(port);
const QZ = -330, QY = 3;
const r = rng(3);

/** collects boxes and beams, then merges them into one mesh per material */
class Build {
  g: THREE.BufferGeometry[] = [];
  box(w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, rz = 0) { const b = new THREE.BoxGeometry(w, h, d); if (rx) b.rotateX(rx); if (rz) b.rotateZ(rz); b.translate(x, y, z); this.g.push(b); return this; }
  beam(a: number[], b: number[], t: number) {
    const A_ = new THREE.Vector3(...a), B_ = new THREE.Vector3(...b), len = A_.distanceTo(B_), geo = new THREE.BoxGeometry(t, len, t);
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B_.clone().sub(A_).normalize())); const m = A_.add(B_).multiplyScalar(0.5); geo.translate(m.x, m.y, m.z); this.g.push(geo); return this;
  }
  cyl(rad: number, h: number, x: number, y: number, z: number, rz = 0) { const c = new THREE.CylinderGeometry(rad, rad, h, 12); if (rz) c.rotateZ(rz); c.translate(x, y, z); this.g.push(c); return this; }
  mesh(mat: THREE.Material) { const m = new THREE.Mesh(mergeGeometries(this.g), mat); m.castShadow = true; m.receiveShadow = true; return m; }
}

// ---------- containers: boxes wearing the painted container art ----------
const CCOL = ["#b5552e", "#d19a3a", "#2e6e73", "#5b6f93", "#e4ded0"];
const contGeo = new THREE.BoxGeometry(6.1, 2.6, 2.44);
const contMats = CCOL.map((c, i) => {
  const map = tex(`${A}/s01/s01_port_container_0${i + 1}.webp`); map.repeat.set(0.95, 0.92); map.offset.set(0.025, 0.04);
  const side = paint("#ffffff", { map, grain: 0.35, wet: false }), end = paint(c, { wet: false });
  return [end, end, end, end, side, side];
});
class Stacks {
  m: THREE.Matrix4[][] = [[], [], [], [], []];
  add(x: number, y: number, z: number) { this.m[(r() * 5) | 0].push(new THREE.Matrix4().makeTranslation(x, y, z)); }
  build(parent: THREE.Object3D) {
    return this.m.map((list, c) => { const inst = new THREE.InstancedMesh(contGeo, contMats[c], Math.max(1, list.length)); list.forEach((mm, i) => inst.setMatrixAt(i, mm)); inst.count = list.length; inst.userData.c = c; inst.castShadow = true; inst.receiveShadow = true; parent.add(inst); return inst; });
  }
}

// ---------- quay, yard, sheds, light masts ----------
port.add(shadowed(box(700, QY, 90, M.quay, -120, QY / 2, QZ - 45)));
const yard = new Stacks();
for (let b = 0; b < 9; b++) for (let i = 0; i < 9; i++) for (let row = 0; row < 3; row++) { const h = 2 + ((r() * 4) | 0); for (let k = 0; k < h; k++) yard.add(-420 + b * 62 + i * 6.3, QY + 1.3 + k * 2.62, QZ - 34 - row * 2.6); }
yard.build(port);
const shed = paint("#aebdc6", { map: steelTex("#aebdc6"), wet: false });
for (const [x, w] of [[-380, 70], [-200, 90], [-20, 80], [120, 60]]) { const s = new Build().box(w, 11, 26, x, QY + 5.5, QZ - 68).box(w + 2, 0.6, 15, x, QY + 12.4, QZ - 61.5, 0.32).box(w + 2, 0.6, 15, x, QY + 12.4, QZ - 74.5, -0.32).mesh(shed); port.add(s); }
{ const masts = new Build(); for (let x = -400; x <= 160; x += 70) masts.beam([x, QY, QZ - 28], [x, QY + 34, QZ - 28], 0.5).box(4, 0.8, 1.2, x, QY + 34.4, QZ - 28); port.add(masts.mesh(M.white)); }
{ const rtg = new Build(); for (const x of [-330, -210, -90, 30]) rtg.beam([x - 12, QY, QZ - 30], [x - 12, QY + 20, QZ - 30], 0.9).beam([x + 12, QY, QZ - 30], [x + 12, QY + 20, QZ - 30], 0.9).beam([x - 12, QY, QZ - 42], [x - 12, QY + 20, QZ - 42], 0.9).beam([x + 12, QY, QZ - 42], [x + 12, QY + 20, QZ - 42], 0.9).box(25, 1.4, 1.4, x, QY + 20, QZ - 30).box(25, 1.4, 1.4, x, QY + 20, QZ - 42).box(3, 2.4, 3, x - 5, QY + 18, QZ - 36); port.add(rtg.mesh(M.yellow)); }

// ---------- cranes ----------
type Crane = { trolley: THREE.Group; cables: THREE.Mesh[]; spreader: THREE.Mesh; load: THREE.Mesh; pos: THREE.Vector3; prev: THREE.Vector3; x: number; ph: number };
const cranes: Crane[] = [];
const cableMat = M.black;
function crane(x: number, hue: THREE.Material) {
  const g = new THREE.Group(); g.position.set(x, QY, QZ); port.add(g);
  const s = new Build(), W = 9, ZF = 2, ZB = -18, H = 48;
  for (const lx of [-W, W]) for (const lz of [ZF, ZB]) s.box(1.5, H, 1.5, lx, H / 2, lz);
  for (const lz of [ZF, ZB]) s.box(2 * W + 1.5, 1.8, 1.6, 0, 2, lz).box(2 * W, 1.2, 1.2, 0, 34, lz).box(2 * W, 1.4, 1.4, 0, H, lz);
  for (const lx of [-W, W]) { s.box(1.2, 1.2, ZF - ZB, lx, 14, (ZF + ZB) / 2).box(1.2, 1.2, ZF - ZB, lx, 34, (ZF + ZB) / 2).box(1.3, 1.3, ZF - ZB, lx, H, (ZF + ZB) / 2);
    s.beam([lx, 14, ZF], [lx, 34, ZB], 0.7).beam([lx, 14, ZB], [lx, 34, ZF], 0.7).beam([lx, 34, ZF], [lx, H, ZB], 0.6); }
  s.beam([-W, 2, ZF], [W, 14, ZF], 0.6).beam([W, 2, ZF], [-W, 14, ZF], 0.6);
  // boom: twin girders out over the water with cross ties and a lattice top chord
  const BY = H + 2.2, B0 = -26, B1 = 66;
  for (const bx of [-2.4, 2.4]) s.box(1.0, 2.4, B1 - B0, bx, BY, (B0 + B1) / 2);
  for (let z = B0 + 3; z < B1; z += 6) s.box(5.8, 0.5, 0.5, 0, BY + 1.0, z);
  for (let z = B0; z < B1 - 6; z += 12) s.beam([-2.4, BY + 1.2, z], [2.4, BY + 1.2, z + 12], 0.35).beam([2.4, BY + 1.2, z], [-2.4, BY + 1.2, z + 12], 0.35);
  // A-frame and stays
  const AP = [0, H + 22, -4];
  s.beam([-W, H, ZF], AP, 1.0).beam([W, H, ZF], AP, 1.0).beam([-W, H, ZB], AP, 0.8).beam([W, H, ZB], AP, 0.8);
  for (const bx of [-2.4, 2.4]) s.beam(AP, [bx, BY + 1.2, 34], 0.32).beam(AP, [bx, BY + 1.2, 62], 0.32).beam(AP, [bx, BY + 1.2, B0 + 2], 0.32);
  g.add(s.mesh(hue));
  const dark = new Build(); for (const lx of [-W, W]) for (const lz of [ZF, ZB]) dark.box(3.2, 1.4, 2.0, lx, 0.7, lz);
  g.add(dark.mesh(M.black));
  const house = new Build().box(11, 6.5, 13, 0, H + 6.6, -11).box(11.6, 0.5, 13.6, 0, H + 10.1, -11); g.add(house.mesh(M.white));
  g.add(box(11.1, 1.3, 9, M.glass, 0, H + 7.4, -11));
  // tip of the boom in warning stripes
  for (let i = 0; i < 4; i++) g.add(box(5.9, 2.5, 1.6, i % 2 ? M.white : M.hullRed, 0, BY, B1 - 0.8 - i * 1.6));
  const trolley = new THREE.Group(); trolley.add(box(6.4, 1.4, 5, M.steelD, 0, 0, 0), box(2.4, 2.4, 2.6, M.white, 4.4, -2.2, 0.5), box(2.5, 1.2, 2.7, M.glass, 4.4, -2.5, 0.6)); trolley.position.set(0, BY - 2, 30); g.add(trolley);
  const cables = [0, 1, 2, 3].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 4), cableMat); port.add(c); return c; });
  const spreader = box(6.4, 0.5, 2.6, M.yellow); port.add(spreader);
  const load = new THREE.Mesh(contGeo, contMats[cranes.length % 5]); load.castShadow = true; port.add(load);
  const pos = new THREE.Vector3(x, 22, QZ + 30);
  cranes.push({ trolley, cables, spreader, load, pos, prev: pos.clone(), x, ph: r() * 6 });
}
const HUES = [M.steel, paint("#ffffff", { map: steelTex("#6c8fb5") }), M.steel, paint("#ffffff", { map: steelTex("#557aa3") })];
[-345, -290, -235, -150, -95, -40].forEach((x, i) => crane(x, HUES[i % HUES.length]));

// ---------- ships ----------
const deckTex = [deckhouseTex(5), deckhouseTex(4)];
function ship(len: number, beam: number, rows: number, tiers: number, hullCol: string, funnel: string, name: string, mirror = false) {
  const g = new THREE.Group();
  const hmap = hullTex(hullCol, name, mirror, len); hmap.repeat.set(1 / len, -1 / 9); hmap.offset.set(0.5, 1 / 9);
  const hullMat = paint("#ffffff", { map: hmap, grain: 0.5 }), plain = paint(hullCol);
  const plan = (l: number, b: number) => { const sh = new THREE.Shape(); sh.moveTo(-l / 2, -b / 2); sh.lineTo(l / 2 - 20, -b / 2); sh.bezierCurveTo(l / 2 - 5, -b / 2, l / 2 + 5, -b / 6, l / 2 + 7, 0); sh.bezierCurveTo(l / 2 + 5, b / 6, l / 2 - 5, b / 2, l / 2 - 20, b / 2); sh.lineTo(-l / 2, b / 2); sh.quadraticCurveTo(-l / 2 - 3, 0, -l / 2, -b / 2); return sh; };
  const ext = (l: number, b: number, d: number) => new THREE.ExtrudeGeometry(plan(l, b), { depth: d, bevelEnabled: false }).rotateX(-Math.PI / 2);
  const hull = new THREE.Mesh(ext(len, beam, 9), hullMat); hull.position.y = -2; g.add(hull);
  const boot = new THREE.Mesh(ext(len * 0.997, beam * 1.012, 2.6), M.hullRed); boot.position.y = -2.2; g.add(boot);
  const sheer = new THREE.Mesh(ext(len * 1.002, beam * 1.014, 0.35), M.white); sheer.position.y = 6.5; g.add(sheer);
  const deck = new THREE.Mesh(ext(len * 0.985, beam * 0.96, 0.2), paint("#7d5a4a", { wet: false })); deck.position.y = 7; g.add(deck);
  const fx = new Build().box(16, 2.4, beam * 0.62, len / 2 - 9, 8.2, 0).box(8, 2.4, beam * 0.3, len / 2 - 1, 8.2, 0); g.add(fx.mesh(plain));
  // the accommodation block at the stern: stacked decks, bridge wings, funnel, mast, lifeboats
  const sx = -len / 2 + 11, wallMat = (i: number) => { const t = paint("#ffffff", { map: deckTex[i % 2], grain: 0.4, wet: false }); return [t, t, M.white, M.white, t, t]; };
  g.add(box(13, 12, beam * 0.9, wallMat(0), sx, 13.2, 0), box(11, 5, beam * 0.72, wallMat(1), sx - 0.5, 21.7, 0));
  const top = new Build().box(13.6, 0.4, beam * 0.94, sx, 19.3, 0).box(6, 0.5, beam * 1.12, sx + 2, 24.3, 0).box(5, 2.6, beam * 0.5, sx + 2.4, 25.8, 0).box(5.6, 0.4, beam * 0.56, sx + 2.4, 27.3, 0).beam([sx + 1, 27.4, 0], [sx + 1, 35, 0], 0.4).box(0.4, 0.4, 6, sx + 1, 33, 0).box(0.3, 0.3, 3.4, sx + 1, 31, 0);
  for (let y = 9.7; y < 19; y += 2.4) top.box(13.5, 0.22, beam * 0.95, sx, y, 0);                     // deck edges throw a line of shadow
  for (const sd of [-1, 1]) top.box(2.6, 0.9, 0.2, sx + 3.6, 25.0, sd * beam * 0.56).box(0.2, 1.0, 3, sx + 5, 25.0, sd * beam * 0.5);
  // rails along both sides, the foremast and windlasses on the forecastle
  for (const sd of [-1, 1]) { const z = sd * beam * 0.475; top.box(len - 34, 0.1, 0.1, -6, 8.3, z).box(len - 34, 0.08, 0.08, -6, 7.8, z); for (let x = -len / 2 + 12; x < len / 2 - 24; x += 4) top.box(0.1, 1.1, 0.1, x, 7.75, z); }
  top.beam([len / 2 - 6, 9.4, 0], [len / 2 - 6, 19, 0], 0.35).box(0.3, 0.3, 4.4, len / 2 - 6, 17, 0).box(2.2, 1.2, 1.6, len / 2 - 11, 10, -3).box(2.2, 1.2, 1.6, len / 2 - 11, 10, 3);
  g.add(top.mesh(M.white));
  g.add(box(5.2, 1.2, beam * 0.5, M.glass, sx + 2.6, 26, 0));
  const fn = new Build().cyl(2.1, 7, sx - 3.6, 25.5, 0); g.add(fn.mesh(paint(funnel, { wet: false }))); g.add(new Build().cyl(2.2, 1.4, sx - 3.6, 28.6, 0).mesh(M.black));
  for (const sd of [-1, 1]) { const lb = new THREE.Mesh(new THREE.CapsuleGeometry(1.0, 3.6, 4, 8), paint("#e2701e", { wet: false })); lb.rotation.z = Math.PI / 2; lb.position.set(sx - 1, 20.6, sd * beam * 0.42); g.add(lb); }
  // deck cargo, with lashing bridges between the bays
  const st = new Stacks(), bays = Math.floor((len - 44) / 13.2);
  const lash = new Build();
  for (let b = 0; b < bays; b++) {
    const bx = -len / 2 + 28 + b * 13.2;
    for (const half of [0, 6.25]) for (let row = 0; row < rows; row++) { const h = tiers - ((b * 7 + row * 3) % 4 === 0 ? 1 : 0) - ((b + row) % 5 === 0 ? 1 : 0); for (let k = 0; k < h; k++) st.add(bx + half, 8.5 + k * 2.62, -((rows - 1) * 2.5) / 2 + row * 2.5); }
    lash.box(0.5, tiers * 2.2, beam * 0.92, bx + 9.75, 7.2 + tiers * 1.1, 0);
  }
  g.add(lash.mesh(M.steelD));
  const insts = st.build(g);
  shadowed(g); return { g, insts, len };
}
const moored = [ship(190, 30, 11, 6, "#2c3440", "#b03a2e", "MALABAR DAWN"), ship(150, 26, 9, 5, "#1f4a52", "#e0b84a", "PERIYAR")];
moored[0].g.position.set(-290, 0, QZ + 22); moored[1].g.position.set(-95, 0, QZ + 20);
moored.forEach((s) => { port.add(s.g); for (const dx of [-s.len / 2 + 6, s.len / 2 - 8]) port.add(stick(new THREE.Vector3(s.g.position.x + dx, 6.5, s.g.position.z - 10), new THREE.Vector3(s.g.position.x + dx * 1.12, QY + 0.4, QZ - 1), 0.09, 0.09, M.rope, 4)); });
export const passing = ship(128, 24, 8, 5, "#3a2f38", "#2f6f8a", "KAIRALI", true);
port.add(passing.g);

// the tug shepherding it
const tug = new THREE.Group();
{ const sh = new THREE.Shape(); sh.moveTo(-6, -2.2); sh.lineTo(3, -2.2); sh.bezierCurveTo(6, -2.2, 7.5, -0.8, 8, 0); sh.bezierCurveTo(7.5, 0.8, 6, 2.2, 3, 2.2); sh.lineTo(-6, 2.2); sh.quadraticCurveTo(-7, 0, -6, -2.2);
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 2.6, bevelEnabled: false }).rotateX(-Math.PI / 2), paint("#2a3640")); hull.position.y = -0.9; tug.add(hull);
  const boot = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.9, bevelEnabled: false }).rotateX(-Math.PI / 2), M.hullRed); boot.scale.set(1.01, 1, 1.02); boot.position.y = -1; tug.add(boot);
  tug.add(new Build().box(5, 2.4, 3.2, -0.4, 2.9, 0).box(3.2, 2, 2.6, 0.4, 5.1, 0).box(3.8, 0.25, 3.1, 0.4, 6.2, 0).beam([0.4, 6.3, 0], [0.4, 9.4, 0], 0.18).mesh(paint("#e6dcc6", { wet: false })));
  tug.add(box(3.3, 0.9, 2.7, M.glass, 0.5, 5.3, 0), new Build().cyl(0.7, 2.6, -2.3, 5, 0).mesh(paint("#b5552e", { wet: false })));
  for (let i = 0; i < 6; i++) { const ty = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.2, 6, 12), M.black); ty.position.set(-4.5 + i * 2, 1.3, 2.3); tug.add(ty); }
  shadowed(tug); port.add(tug); }

// ---------- candy: a container on the passing ship turns into a wrapped sweet ----------
type Candy = { m: THREE.Mesh; inst: THREE.InstancedMesh | null; id: number; t0: number; local: THREE.Vector3; saved: THREE.Matrix4 };
const candies: Candy[] = [0, 1, 2, 3, 4].flatMap((c) => [0, 1].map(() => {
  const m = billboard(`${A}/s01/s01_port_candy_0${c + 1}.webp`, 9.6, 9.6 / 3.3, 0, false); m.geometry.translate(0, -1.45, 0); m.visible = false; m.userData.c = c; port.add(m);
  return { m, inst: null, id: -1, t0: 0, local: new THREE.Vector3(), saved: new THREE.Matrix4() };
}));
let portActive = false, lastKey = "";
const ndc = new THREE.Vector2(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
function pick(e: { clientX: number; clientY: number }) {
  if (!portActive) return;
  const rc = stage.getBoundingClientRect();
  ndc.set(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hit = raycaster.intersectObjects(passing.insts, false)[0];
  if (!hit || hit.instanceId === undefined) return;
  const inst = hit.object as THREE.InstancedMesh, key = inst.userData.c + ":" + hit.instanceId;
  if (key === lastKey || candies.some((k) => k.inst === inst && k.id === hit.instanceId)) return;
  lastKey = key;
  const pool = candies.filter((k) => k.m.userData.c === inst.userData.c), c = pool.find((k) => k.id === -1) || pool.sort((a, b) => a.t0 - b.t0)[0];
  if (c.id !== -1) restore(c);
  inst.getMatrixAt(hit.instanceId, c.saved); c.local.setFromMatrixPosition(c.saved);
  inst.setMatrixAt(hit.instanceId, zero); inst.instanceMatrix.needsUpdate = true;
  c.inst = inst; c.id = hit.instanceId; c.t0 = performance.now() / 1000; c.m.visible = true;
}
function restore(c: Candy) { if (c.inst) { c.inst.setMatrixAt(c.id, c.saved); c.inst.instanceMatrix.needsUpdate = true; } c.m.visible = false; c.inst = null; c.id = -1; }
stage.addEventListener("pointermove", pick);
stage.addEventListener("click", pick);

let lastWake = 0;
const top = new THREE.Vector3(), d = new THREE.Vector3(), cp = new THREE.Vector3(), g9 = new THREE.Vector3();
export function updatePort(t: number, dt: number, T: number, active: boolean) {
  port.visible = active; portActive = active && T > 60 && T < 88;
  if (!active) return;
  // the passing ship steams west across the harbour as you scroll, pitching gently
  const k = Math.min(1, Math.max(0, (T - 56) / 34)), sx = 380 - k * 640;
  passing.g.visible = T > 60.5 && T < 92; tug.visible = passing.g.visible;
  passing.g.position.set(sx, Math.sin(t * 0.4) * 0.08, -196); passing.g.rotation.set(0, Math.PI, Math.sin(t * 0.35) * 0.004);
  tug.position.set(sx - 86, 0.15 + Math.sin(t * 1.2) * 0.12, -172); tug.rotation.set(Math.sin(t * 1.1) * 0.03, Math.PI, Math.sin(t * 0.9) * 0.02);
  if (passing.g.visible && t - lastWake > 0.9) { lastWake = t; wake(sx + 62, -196 + (Math.random() - 0.5) * 6, 2.6); wake(sx - 66, -196, 1.6); wake(sx - 78, -172, 1.2); }
  passing.g.updateMatrixWorld();
  const now = performance.now() / 1000;
  for (const c of candies) {
    if (c.id === -1) continue;
    const a = now - c.t0, sIn = Math.min(1, a / 0.3), pop = 1 + Math.sin(Math.min(1, a / 0.55) * Math.PI) * 0.4, out = a > 2.6 ? Math.max(0, 1 - (a - 2.6) / 0.3) : 1;
    cp.copy(c.local); passing.g.localToWorld(cp);
    c.m.position.set(cp.x, cp.y + Math.sin(a * 7) * 0.25 * out, cp.z); faceCamera(c.m);
    c.m.scale.setScalar(Math.max(0.01, sIn * pop * out)); c.m.rotation.z = Math.sin(a * 9) * 0.18 * Math.max(0, 1 - a);
    if (a > 2.9) restore(c);
  }
  // cranes: trolleys run out over the ships and back; each box swings on its cables
  for (const cr of cranes) {
    const ph = (t * 0.05 + cr.ph) % 1, out = 0.5 - 0.5 * Math.cos(ph * Math.PI * 2);
    const tz = -8 + out * 62; cr.trolley.position.z = tz;
    top.set(cr.x, QY + 47.6, QZ + tz);
    const len = 12 + 22 * Math.sin(ph * Math.PI * 2) ** 2;
    d.copy(cr.pos).sub(cr.prev).multiplyScalar(0.992); cr.prev.copy(cr.pos); cr.pos.add(d); cr.pos.y -= 9.8 * dt * dt;
    d.copy(cr.pos).sub(top).setLength(len); cr.pos.copy(top).add(d);
    cr.spreader.position.copy(cr.pos); cr.load.position.copy(cr.pos).add(g9.set(0, -1.6, 0));
    cr.cables.forEach((cb, i) => { const ox = i < 2 ? -2.6 : 2.6, oz = i % 2 ? -1 : 1; setStick(cb, g9.set(top.x + ox, top.y, top.z + oz).clone(), cp.set(cr.pos.x + ox, cr.pos.y + 0.2, cr.pos.z + oz)); });
  }
}
void C;
