// Fold 1 — the Chinese nets at Fort Kochi (world origin). Wooden rigs, cloth-simulated nets with fish,
// swinging counterweights, a hauling rope with fishermen gripping it, drips, palms and hyacinth.
import { THREE, scene, camera, C, M, A, paint, stick, setStick, ripple, onFrame, billboard, faceCamera, pointer, small, tex, box, shadowed, cardShadow } from "./core";
import { palm, shadeTree, bush } from "./flora";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { rng, stoneTex } from "./textures";
import { drawPerson, walkPose, haulPose, FISHER_BLUE, FISHER_RUST } from "../onam-figures";

export const nets = new THREE.Group();
scene.add(nets);

// ---------- platform ----------
function platform(x0: number, x1: number, z0: number, z1: number, deckY: number, k = 1) {
  const g = new THREE.Group();
  const planks = Math.round((x1 - x0) / 0.55);
  for (let i = 0; i < planks; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry((x1 - x0) / planks * 0.92, 0.16 * k, z1 - z0), [M.wood, M.woodL, M.woodD][i % 3]);
    p.position.set(x0 + (i + 0.5) * (x1 - x0) / planks, deckY + (i % 2) * 0.02, (z0 + z1) / 2);
    p.rotation.y = (i % 3 - 1) * 0.015; g.add(p);
  }
  for (let x = x0 + 0.3; x <= x1; x += 1.9 * k) for (const z of [z0 + 0.2, z1 - 0.2])
    g.add(stick(new THREE.Vector3(x, -2, z), new THREE.Vector3(x + 0.05, deckY + (z === z1 - 0.2 ? 1.1 * k : 0), z), 0.13 * k, 0.11 * k, M.woodD));
  g.add(stick(new THREE.Vector3(x0 + 0.3, deckY + 1.0 * k, z1 - 0.2), new THREE.Vector3(x1, deckY + 1.0 * k, z1 - 0.2), 0.06 * k, 0.06 * k, M.wood));
  nets.add(shadowed(g));
}
function bowed(a: THREE.Vector3, b: THREE.Vector3, bulge: THREE.Vector3, r: number, mat: THREE.Material) {
  const mid = a.clone().add(b).multiplyScalar(0.5).add(bulge);
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 18, r, 6, false), mat);
}

// ---------- cloth + pendulums ----------
class Pendulum {
  anchor = new THREE.Vector3(); pos = new THREE.Vector3(); prev = new THREE.Vector3(); local = new THREE.Vector3();
  stone: THREE.Mesh; rope: THREE.Mesh;
  constructor(public len: number, size: number) {
    this.stone = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), Math.random() < 0.5 ? M.stone : M.stoneD); this.stone.scale.set(1, 0.85, 1);
    this.rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 4), M.rope);
  }
  step(dt: number) {
    const v = this.pos.clone().sub(this.prev).multiplyScalar(0.985);
    this.prev.copy(this.pos); this.pos.add(v).add(new THREE.Vector3(0, -9.8 * dt * dt, 0));
    const d = this.pos.clone().sub(this.anchor); d.setLength(this.len); this.pos.copy(this.anchor).add(d);
    this.stone.position.copy(this.pos); setStick(this.rope, this.anchor, this.pos);
  }
}
class Cloth {
  pos: Float32Array; prev: Float32Array; rest: number; geo: THREE.BufferGeometry; mesh: THREE.Mesh; lastCross = 0;
  constructor(public n: number, corners: THREE.Vector3[], mat: THREE.Material) {
    const N = n * n;
    this.pos = new Float32Array(N * 3); this.prev = new Float32Array(N * 3);
    const span = (corners[0].distanceTo(corners[1]) + corners[1].distanceTo(corners[3])) / 2;
    this.rest = (span / (n - 1)) * 1.3;
    const uv = new Float32Array(N * 2), idx: number[] = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const u = i / (n - 1), v = j / (n - 1), k = j * n + i;
      const p = corners[0].clone().lerp(corners[1], u).lerp(corners[2].clone().lerp(corners[3], u), v);
      p.y -= Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * span * 0.25;
      this.pos.set([p.x, p.y, p.z], k * 3); this.prev.set([p.x, p.y, p.z], k * 3); uv.set([u, v], k * 2);
      if (i < n - 1 && j < n - 1) idx.push(k, k + 1, k + n, k + 1, k + n + 1, k + n);
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    this.geo.setIndex(idx);
    this.mesh = new THREE.Mesh(this.geo, mat); this.mesh.frustumCulled = false;
  }
  step(dt: number, corners: THREE.Vector3[], t: number, load: number, onCross: (x: number, z: number, down: boolean) => void) {
    const n = this.n, P = this.pos, Q = this.prev, g = -9.8 * dt * dt;
    const pins = [0, n - 1, n * (n - 1), n * n - 1];
    const wind = (Math.sin(t * 0.7) * 0.5 + Math.sin(t * 1.9 + 1.0) * 0.25) * 0.6 * dt * dt;
    const c0 = Math.floor(n * 0.35), c1 = Math.ceil(n * 0.65);
    for (let k = 0; k < n * n; k++) {
      const o = k * 3, under = P[o + 1] < 0, damp = under ? 0.82 : 0.985;
      const i = k % n, j = (k / n) | 0, belly = i >= c0 && i <= c1 && j >= c0 && j <= c1 ? load : 0;   // the catch weighs the middle down
      const vx = (P[o] - Q[o]) * damp, vy = (P[o + 1] - Q[o + 1]) * damp, vz = (P[o + 2] - Q[o + 2]) * damp;
      Q[o] = P[o]; Q[o + 1] = P[o + 1]; Q[o + 2] = P[o + 2];
      P[o] += vx + wind; P[o + 1] += vy + (under ? -g * 0.35 : g * (1 + belly)); P[o + 2] += vz + wind * 0.4;
      if ((Q[o + 1] >= 0) !== (P[o + 1] >= 0) && t - this.lastCross > 0.05 && k % 3 === 0) { this.lastCross = t; onCross(P[o], P[o + 2], P[o + 1] < 0); }
    }
    for (let it = 0; it < 7; it++) {
      for (let c = 0; c < 4; c++) P.set([corners[c].x, corners[c].y, corners[c].z], pins[c] * 3);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i; if (i < n - 1) this.link(k, k + 1); if (j < n - 1) this.link(k, k + n); }
    }
    for (let c = 0; c < 4; c++) P.set([corners[c].x, corners[c].y, corners[c].z], pins[c] * 3);
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }
  link(a: number, b: number) {
    const P = this.pos, oa = a * 3, ob = b * 3;
    const dx = P[ob] - P[oa], dy = P[ob + 1] - P[oa + 1], dz = P[ob + 2] - P[oa + 2];
    const d = Math.hypot(dx, dy, dz) || 1e-6; if (d <= this.rest) return;
    const f = (d - this.rest) / d * 0.5;
    P[oa] += dx * f; P[oa + 1] += dy * f; P[oa + 2] += dz * f; P[ob] -= dx * f; P[ob + 1] -= dy * f; P[ob + 2] -= dz * f;
  }
  point(k: number, out: THREE.Vector3) { return out.set(this.pos[k * 3], this.pos[k * 3 + 1], this.pos[k * 3 + 2]); }
}
const netMat = new THREE.ShaderMaterial({
  transparent: true, side: THREE.DoubleSide, depthWrite: false,
  uniforms: { cNet: { value: C("#f6f0e2") }, cShadow: { value: C("#a7b2ae") }, cRope: { value: C("#6b5138") }, cWater: { value: C("#4d6a6b") }, uWet: { value: 0 } },
  vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `
    varying vec2 vUv; varying vec3 vW; uniform vec3 cNet, cShadow, cRope, cWater; uniform float uWet;
    void main(){
      vec2 gUv = vUv * 46.0; vec2 gd = abs(fract(gUv - 0.5) - 0.5) / fwidth(gUv);
      float line = 1.0 - min(min(gd.x, gd.y), 1.0);
      float edge = 1.0 - smoothstep(0.0, 0.018, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
      vec3 col = mix(cNet, cShadow, 0.35 + 0.35 * sin(vUv.x * 3.14) * sin(vUv.y * 3.14));
      col = mix(col, col * 0.78, uWet);
      float camD = distance(cameraPosition, vW);
      float a = mix(0.14, 0.42, smoothstep(9.0, 32.0, camD)) + line * mix(0.75, 0.45, smoothstep(9.0, 32.0, camD));
      col = mix(col, cRope, edge); a = max(a, edge * 0.9);
      float under = smoothstep(0.05, -0.35, vW.y);
      col = mix(col, cWater, under * 0.7); a *= 1.0 - under * 0.6;
      gl_FragColor = vec4(col, a);
    }`,
});

// ---------- rigs ----------
type Rig = { pivot: THREE.Group; corners: THREE.Vector3[]; cloth: Cloth; weights: Pendulum[]; rest: number; mastTop: THREE.Vector3; k: number };
function makeRig(P: THREE.Vector3, k: number, n: number, rest: number): Rig {
  const pivot = new THREE.Group(); pivot.position.copy(P); pivot.rotation.z = rest; nets.add(pivot); pivot.updateMatrixWorld(true);
  const L = 12 * k, back = 4 * k;
  pivot.add(stick(new THREE.Vector3(back, 0, 0), new THREE.Vector3(-L, 0, 0), 0.17 * k, 0.11 * k, M.wood));
  const tip = new THREE.Vector3(-L, 0, 0);
  const corners = [new THREE.Vector3(-L - 4.6 * k, -3.6 * k, -2.8 * k), new THREE.Vector3(-L - 4.6 * k, -3.6 * k, 2.8 * k),
    new THREE.Vector3(-L + 3.6 * k, -4.2 * k, -2.8 * k), new THREE.Vector3(-L + 3.6 * k, -4.2 * k, 2.8 * k)];
  for (const c of corners) pivot.add(bowed(tip, c, c.clone().sub(tip).setY(0).normalize().multiplyScalar(0.45 * k).add(new THREE.Vector3(0, 0.5 * k, 0)), 0.075 * k, M.woodL));
  for (const d of [-0.35, 0, 0.35]) pivot.add(new THREE.Mesh(new THREE.TorusGeometry(0.2 * k, 0.05 * k, 5, 10), M.rope).translateX(-L + d * k).rotateY(Math.PI / 2));
  const mastTop = new THREE.Vector3(-0.6 * k, 4.6 * k, 0);
  pivot.add(stick(new THREE.Vector3(0, 0, 0), mastTop, 0.1 * k, 0.07 * k, M.woodD));
  pivot.add(stick(mastTop, tip, 0.03 * k, 0.03 * k, M.rope));
  pivot.add(stick(mastTop, new THREE.Vector3(back, 0, 0), 0.03 * k, 0.03 * k, M.rope));
  nets.add(stick(new THREE.Vector3(P.x + 0.4 * k, P.y - 2.4 * k, P.z - 0.7 * k), P.clone(), 0.12 * k, 0.1 * k, M.woodD));
  nets.add(stick(new THREE.Vector3(P.x + 0.4 * k, P.y - 2.4 * k, P.z + 0.7 * k), P.clone(), 0.12 * k, 0.1 * k, M.woodD));
  const cloth = new Cloth(n, corners.map((c) => pivot.localToWorld(c.clone())), netMat);
  nets.add(cloth.mesh);
  const weights: Pendulum[] = [];
  for (let i = 0; i < 4; i++) {
    const pw = new Pendulum((1.4 + (i % 2) * 0.5) * k, (0.32 + (i % 3) * 0.07) * k);
    pw.local.set(back - 0.2 * k - i * 0.35 * k, 0, (i - 1.5) * 0.3 * k);
    pw.anchor.copy(pivot.localToWorld(pw.local.clone())); pw.pos.copy(pw.anchor).add(new THREE.Vector3(0, -pw.len, 0)); pw.prev.copy(pw.pos);
    nets.add(pw.stone, pw.rope); weights.push(pw);
  }
  return { pivot, corners, cloth, weights, rest, mastTop, k };
}
function stepRig(r: Rig, angle: number, dt: number, t: number, load = 0) {
  r.pivot.rotation.z = r.rest + angle; r.pivot.updateMatrixWorld();
  const world = r.corners.map((c) => r.pivot.localToWorld(c.clone()));
  r.cloth.step(dt, world, t, load, (x, z, down) => { if (r.k > 0.8 || Math.random() < 0.4) ripple(x, z, (down ? 0.9 : 0.6) * r.k); if (!down) drip(x, 0.05, z); });
  for (const w of r.weights) { w.anchor.copy(r.pivot.localToWorld(w.local.clone())); w.step(dt); }
}

platform(5.2, 14.5, -11.2, -7.2, 1.55);
const hero = makeRig(new THREE.Vector3(6.6, 2.35, -9), 1, small ? 20 : 30, -0.5);
platform(15.6, 22, -30, -27, 1.4, 0.75);
const rig2 = makeRig(new THREE.Vector3(16.6, 2.0, -28.5), 0.75, 14, -0.52);
platform(26, 31, -50, -47.6, 1.3, 0.6);
const rig3 = makeRig(new THREE.Vector3(26.8, 1.8, -48.8), 0.6, 12, -0.5);
for (let i = 0; i < 9; i++) {
  const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7 + Math.random() * 1.1, 1), i % 2 ? M.stone : M.stoneD);
  r.position.set(12.5 + Math.random() * 6, -0.2 + Math.random() * 0.3, -8 + Math.random() * 7);
  r.rotation.set(Math.random(), Math.random(), Math.random()); r.scale.y = 0.6; nets.add(r);
}

// ---------- the catch: fish flipping in the belly of the hero net ----------
const fishGeo = (() => {
  const s = new THREE.Shape(); s.moveTo(0.22, 0); s.quadraticCurveTo(0.08, 0.09, -0.12, 0.03); s.lineTo(-0.22, 0.08); s.lineTo(-0.2, 0); s.lineTo(-0.22, -0.08); s.lineTo(-0.12, -0.03); s.quadraticCurveTo(0.08, -0.09, 0.22, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 1 }); g.translate(0, 0, -0.02); return g;
})();
const fishMat = paint("#8496a0", { wet: false, grain: 0.5, form: 0.8 });
const fishMatD = paint("#56697a", { wet: false, grain: 0.5, form: 0.8 });
const fishes = Array.from({ length: 9 }, (_, i) => {
  const m = new THREE.Mesh(fishGeo, i % 3 ? fishMat : fishMatD); m.scale.setScalar(1.9 + Math.random() * 0.8); nets.add(m);
  const n = hero.cloth.n, c = Math.floor(n / 2);
  return { m, k: (c + Math.round((Math.random() - 0.5) * n * 0.32)) * n + c + Math.round((Math.random() - 0.5) * n * 0.32), ph: Math.random() * 6, hop: 0, hv: 0, spin: Math.random() * 6 };
});
const tmp = new THREE.Vector3();

// ---------- drips ----------
const DROPS = 90, dropPos = new Float32Array(DROPS * 3), dropVel = new Float32Array(DROPS * 3);
for (let i = 0; i < DROPS; i++) dropPos[i * 3 + 1] = -99;
const dropGeo = new THREE.BufferGeometry(); dropGeo.setAttribute("position", new THREE.BufferAttribute(dropPos, 3));
const drops = new THREE.Points(dropGeo, new THREE.PointsMaterial({ color: C("#eef3f0"), size: 0.09, transparent: true, opacity: 0.85 }));
drops.frustumCulled = false; nets.add(drops);
let dropIdx = 0;
function drip(x: number, y: number, z: number) {
  for (let i = 0; i < 2; i++) { const o = dropIdx * 3; dropIdx = (dropIdx + 1) % DROPS; dropPos.set([x + (Math.random() - 0.5) * 0.3, y + 0.2 + Math.random() * 1.6, z + (Math.random() - 0.5) * 0.3], o); dropVel.set([0, -Math.random() * 1.5, 0], o); }
}

// ---------- palms and hyacinth near the nets ----------
const trees = billboard(`${A}/scene/trees.webp`, 22, 22 / 0.678, 1);
trees.position.set(33, 0.4, -16); trees.visible = false;   // the shore now grows real palms; the painted card is retired
// the shore the nets stand on: a grassy bank running north-east, with palms leaning out
const shore = box(110, 1.5, 108, M.grassD, 72.4, 0.0, -1.3); shore.rotation.y = 2.812; shore.receiveShadow = true; nets.add(shore);
{ // boulders and scrub so the water's edge is never a ruled line
  const rk: THREE.BufferGeometry[] = [], rr = rng(77);
  const edge = (ax: number, az: number, bx: number, bz: number, n: number) => { for (let i = 0; i < n; i++) {
    const k = (i + rr() * 0.8) / n, sz = 0.45 + rr() * rr() * 1.3, gg = new THREE.IcosahedronGeometry(sz, 2), pp = gg.attributes.position as THREE.BufferAttribute, a = rr() * 6, b = rr() * 6;
    for (let j = 0; j < pp.count; j++) { const x = pp.getX(j), y = pp.getY(j), z = pp.getZ(j), q = 1 + 0.22 * Math.sin(x * 2.6 / sz + a) * Math.cos(z * 2.2 / sz + b) + 0.14 * Math.sin(y * 3.4 / sz + a * 2); pp.setXYZ(j, x * q * 1.25, y * q * 0.62, z * q); }
    gg.computeVertexNormals(); rk.push(gg.rotateY(rr() * 6).translate(ax + (bx - ax) * k + (rr() - 0.5) * 2.6, 0.2, az + (bz - az) * k + (rr() - 0.5) * 2.6)); } };
  edge(2.9, 31.9, 37.9, -70.2, 110); edge(37.9, -70.2, 141.9, -34.6, 90);
  const rocks = new THREE.Mesh(mergeGeometries(rk), paint("#ffffff", { map: stoneTex("#8f8778"), form: 0.7 })); rocks.castShadow = true; rocks.receiveShadow = true; nets.add(rocks);
  for (let i = 0; i < 12; i++) bush(nets, 44 + i * 8.2 + rr() * 3, 0.6, -66 + i * 2.8 + rr() * 3, 1.3 + rr() * 0.9, i + 30);
  for (let i = 0; i < 9; i++) palm(nets, 46 + rr() * 80, -52 + rr() * 60, 12 + rr() * 6, 0.12 + rr() * 0.25, rr() * 6, 0.7);
  for (let i = 0; i < 5; i++) shadeTree(nets, 52 + i * 17 + rr() * 6, -44 + i * 5 + rr() * 20, 1.4 + rr() * 0.5, (rr() - 0.5) * 0.6, i + 40, 0.7);
}
palm(nets, 17.6, -4.5, 13, 0.42, -1.9, 0.6); palm(nets, 20.5, -8.5, 16, 0.25, -1.3, 0.7); palm(nets, 24, -17, 14, 0.35, -1.7, 0.7); palm(nets, 28, -33, 15, 0.3, -1.5, 0.7); palm(nets, 34, -52, 13, 0.3, -1.6, 0.7);
shadeTree(nets, 23, -2, 1.5, -0.5, 4, 0.7); shadeTree(nets, 31, -26, 1.6, -0.3, 9, 0.7);
for (let i = 0; i < 7; i++) bush(nets, 19 + i * 2.6, 0.6, -6 - i * 7.2, 1.1 + (i % 3) * 0.3, i + 2);
const rafts = ([[`${A}/scene/hyacinth_a.webp`, 4.8, 2.548, -7.5, 15], [`${A}/scene/hyacinth_b.webp`, 2.8, 1.88, -2.6, 18], [`${A}/scene/hyacinth_b.webp`, 3.6, 1.88, -15, 4]] as const)
  .map(([url, w, asp, x, z]) => { const m = billboard(url, w, w / asp); m.geometry.translate(0, -0.22, 0); nets.add(m); return { m, home: new THREE.Vector3(x, 0, z), off: new THREE.Vector2(), vel: new THREE.Vector2(), ph: Math.random() * 6 }; });

// ---------- fishermen: one hauls the rope hand over hand, one walks the deck ----------
type Fig = { ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; mesh: THREE.Mesh };
function makeFig(): Fig {
  const cv = document.createElement("canvas"); cv.width = 160; cv.height = 320;
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.0), new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.3, side: THREE.DoubleSide }));
  mesh.geometry.translate(0, 0.88, 0); nets.add(mesh); return { ctx: cv.getContext("2d")!, tex: t, mesh };
}
const figA = makeFig(), figB = makeFig(), pullers = [makeFig(), makeFig()];
const pullRopes = pullers.map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 4), M.rope); nets.add(m); return m; });
const beamEnd = new THREE.Vector3(), grip = new THREE.Vector3();
[figA, figB, ...pullers].forEach((f) => cardShadow(f.mesh, f.tex));
const haulRope = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 4), M.rope); nets.add(haulRope);
const cleat = new THREE.Vector3(), mastW = new THREE.Vector3(), chest = new THREE.Vector3();
const planeN = new THREE.Vector3(), rayDir = new THREE.Vector3(), hitP = new THREE.Vector3();
/** where a 3D point appears on a figure's canvas: intersect the view ray with the figure's billboard plane */
function toCanvas(fig: Fig, p: THREE.Vector3) {
  planeN.set(0, 0, 1).applyQuaternion(fig.mesh.quaternion);
  rayDir.copy(p).sub(camera.position);
  const tt = planeN.dot(tmp.copy(fig.mesh.position).sub(camera.position)) / planeN.dot(rayDir);
  hitP.copy(camera.position).addScaledVector(rayDir, tt);
  fig.mesh.worldToLocal(hitP);
  return [(hitP.x + 0.5) * 160, (1.88 - hitP.y) / 2 * 320];
}

let walkPrev = 13.6, walkPhase = 0;
export function updateNets(t: number, dt: number, dip: number, active: boolean) {
  nets.visible = active;
  if (!active) return;
  // the catch: as the hero net comes up, it carries weight in its belly
  const rising = dip < 0.3 && dip > -0.05;
  const load = rising ? 0.25 : 0;
  const sub = 2;
  for (let i = 0; i < sub; i++) {
    stepRig(hero, dip, dt / sub, t, load);
    stepRig(rig2, Math.max(0, Math.sin(t * 0.16 + 1.0)) ** 1.6 * 0.38, dt / sub, t);
    stepRig(rig3, Math.max(0, Math.sin(t * 0.13 + 3.4)) ** 1.6 * 0.36, dt / sub, t);
  }
  netMat.uniforms.uWet.value += ((dip > 0.15 ? 0.6 : 0) - netMat.uniforms.uWet.value) * 0.01;

  // fish ride the cloth; out of the water they flip and hop
  for (const f of fishes) {
    hero.cloth.point(f.k, tmp);
    const out = tmp.y > 0.15;
    f.m.visible = out;
    if (!out) { f.hop = 0; continue; }
    if (f.hop <= 0 && Math.random() < dt * 0.9) f.hv = 1.6 + Math.random() * 1.4;
    f.hv -= 9.8 * dt; f.hop = Math.max(0, f.hop + f.hv * dt); if (f.hop === 0) f.hv = 0;
    f.spin += dt * (f.hop > 0 ? 9 : 1.5);
    f.m.position.set(tmp.x, tmp.y + 0.16 + f.hop, tmp.z);
    f.m.rotation.set(Math.sin(t * 11 + f.ph) * 0.5, f.spin, Math.sin(t * 7 + f.ph) * (f.hop > 0 ? 1.2 : 0.35));
  }

  for (let i = 0; i < DROPS; i++) {
    const o = i * 3; if (dropPos[o + 1] < -50) continue;
    dropVel[o + 1] -= 9.8 * dt; dropPos[o + 1] += dropVel[o + 1] * dt;
    if (dropPos[o + 1] < 0) { if (Math.random() < 0.3) ripple(dropPos[o], dropPos[o + 2], 0.25); dropPos[o + 1] = -99; }
  }
  (dropGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

  // the hauling rope: from the mast top, past the fisherman's chest, to a cleat on the deck
  figA.mesh.position.set(8.4, 1.63, -8.2); faceCamera(figA.mesh); figA.mesh.scale.x = -1; figA.mesh.updateMatrixWorld();
  mastW.copy(hero.mastTop); hero.pivot.localToWorld(mastW);
  chest.set(8.55, 1.63 + 1.18, -8.0);
  cleat.copy(chest).sub(mastW).multiplyScalar(0.55).add(chest); cleat.y = Math.max(cleat.y, 1.72);
  setStick(haulRope, mastW, cleat);
  // effort follows how hard the net is being worked; hands move hand-over-hand along the rope
  const effort = Math.min(1, Math.abs(dip) * 3 + (rising ? 0.6 : 0));
  const cyc = t * (1.2 + effort * 1.4);
  const along = (s: number) => tmp.copy(chest).lerp(mastW, s);
  const s1 = 0.06 + 0.06 * Math.sin(cyc), s2 = 0.06 + 0.06 * Math.sin(cyc + Math.PI);
  const hF = toCanvas(figA, along(s1).clone()), hB = toCanvas(figA, along(s2 + 0.03).clone());
  const pose = haulPose(0.5 + 0.5 * Math.sin(cyc) * effort);
  pose.lean = 0.1 - effort * 0.35 + Math.sin(cyc) * 0.08 * effort;
  drawPerson(figA.ctx, pose, FISHER_BLUE, [hF, hB]);
  figA.tex.needsUpdate = true;

  // two more men haul on ropes hanging from the back of the beam
  pullers.forEach((f, i) => {
    const fx = 10.9 + i * 1.15, fz = -8.7 + i * 0.9;
    f.mesh.position.set(fx, 1.63, fz); faceCamera(f.mesh); f.mesh.scale.x = -1; f.mesh.updateMatrixWorld();
    beamEnd.set(3.7, 0, (i - 0.5) * 0.5); hero.pivot.localToWorld(beamEnd);
    const c2 = cyc + i * 1.9;
    grip.set(fx - 0.25, 1.63 + 1.55 + 0.2 * Math.sin(c2), fz);
    setStick(pullRopes[i], beamEnd, grip);
    const lo = grip.clone().lerp(beamEnd, -0.06), hi = grip.clone().lerp(beamEnd, 0.05 + 0.03 * Math.sin(c2 + Math.PI));
    const pp = haulPose(0.4 + 0.3 * Math.sin(c2) * effort); pp.lean = -0.05 + Math.sin(c2) * 0.07 * effort; pp.kneeF = 0.12 + 0.12 * (0.5 + 0.5 * Math.sin(c2)); pp.hipF = 0.12; pp.hipB = -0.12;
    drawPerson(f.ctx, pp, i ? FISHER_RUST : { ...FISHER_BLUE, cloth: "#4a7a5a", clothDark: "#2c4f3a" }, [toCanvas(f, hi), toCanvas(f, lo)]);
    f.tex.needsUpdate = true;
  });
  const walkX = 13.6 - Math.max(0, dip) * 3.2, speed = (walkX - walkPrev) / Math.max(dt, 1e-3); walkPrev = walkX;
  walkPhase += Math.abs(speed) * dt * 3.2;
  figB.mesh.position.set(walkX, 1.63, -9.6); faceCamera(figB.mesh); figB.mesh.scale.x = speed > 0.02 ? 1 : -1;
  drawPerson(figB.ctx, Math.abs(speed) > 0.02 ? walkPose(walkPhase) : walkPose(0, 0.15), FISHER_RUST);
  figB.tex.needsUpdate = true;

  for (const r of rafts) {
    if (pointer.live) {
      const dx = r.home.x + r.off.x - pointer.x, dz = r.home.z + r.off.y - pointer.z, d = Math.hypot(dx, dz);
      if (d < 3.2) { const f = (1 - d / 3.2) * 6 * dt; r.vel.x += (dx / (d || 1)) * f; r.vel.y += (dz / (d || 1)) * f; }
    }
    r.vel.addScaledVector(r.off, -0.6 * dt).multiplyScalar(0.96); r.off.addScaledVector(r.vel, dt * 2);
    r.m.position.set(r.home.x + r.off.x, Math.sin(t * 1.1 + r.ph + r.home.x * 0.3) * 0.07, r.home.z + r.off.y);
    faceCamera(r.m); r.m.rotation.z = Math.sin(t * 0.9 + r.ph) * 0.03 + r.vel.x * 0.05;
  }
  faceCamera(trees);
}
shadowed(nets);
[hero, rig2, rig3].forEach((rg) => { rg.cloth.mesh.castShadow = false; rg.cloth.mesh.receiveShadow = false; });
void tex; void onFrame; void C;
