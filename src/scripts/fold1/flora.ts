// Fold 1 — plants built to move and to be lit: coconut palms with arching, swaying fronds,
// mangroves with prop roots in the water, broad shade trees, bushes, banana plants.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { paint, onFrame } from "./core";
import { frondTex, trunkTex, leavesTex, bananaLeafTex, rng } from "./textures";

const windTime = { value: 0 };
onFrame((t) => { windTime.value = t; });
const WIND = /* glsl */ `
  float along = uv.y; float gust = 0.6 + 0.4 * sin(uTime * 0.23) * sin(uTime * 0.61 + 1.3);
  transformed.x += sin(uTime * 1.5 + aPhase) * 0.5 * along * along * gust;
  transformed.y += sin(uTime * 2.0 + aPhase * 1.3) * 0.22 * along * along * gust;`;
function swaying<T extends THREE.Material>(m: T) {
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev?.call(m, sh, r);
    sh.uniforms.uTime = windTime;
    sh.vertexShader = "uniform float uTime;\nattribute float aPhase;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n" + WIND);
  };
  return m;
}
const frondMap = frondTex();
const frondMat = swaying(new THREE.MeshBasicMaterial({ map: frondMap, alphaTest: 0.4, side: THREE.DoubleSide, color: new THREE.Color("#f2f0e4") }));
const frondDepth = swaying(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: frondMap, alphaTest: 0.4, side: THREE.DoubleSide }));
const trunkMat = paint("#ffffff", { map: trunkTex() });
const nutMat = paint("#7c8a3a");
const rootMat = paint("#7a5f44");
const canopyMats = [paint("#ffffff", { map: leavesTex(1, 0), wet: false, form: 0.75, grain: 1.2 }), paint("#f4f6ea", { map: leavesTex(2, 1), wet: false, form: 0.75, grain: 1.2 }), paint("#f6f2dc", { map: leavesTex(3, 0), wet: false, form: 0.75, grain: 1.2 })];
const bananaMap = bananaLeafTex();
const bananaMat = swaying(new THREE.MeshBasicMaterial({ map: bananaMap, alphaTest: 0.4, side: THREE.DoubleSide }));

function withPhase(g: THREE.BufferGeometry, ph: number) { g.setAttribute("aPhase", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(ph), 1)); return g; }

function frond(L: number, tilt: number, yaw: number, ph: number) {
  const g = new THREE.PlaneGeometry(L * 0.26, L, 2, 10); g.translate(0, L / 2, 0);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); p.setZ(i, (0.42 / L) * y * y - Math.abs(x) * 0.5); }   // arch down, folded along the midrib
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tilt, yaw, 0, "YXZ")));
  return withPhase(g, ph);
}
/** a coconut palm; lean = how far the crown overhangs (fraction of height), yaw = which way it leans */
export function palm(parent: THREE.Object3D, x: number, z: number, height: number, lean = 0.2, yaw = 0, y0 = 0.5) {
  const r = rng(Math.round(x * 13 + z * 7 + height * 3));
  const base = new THREE.Vector3(x, y0, z);
  const top = new THREE.Vector3(x + Math.sin(yaw) * height * lean, y0 + height, z + Math.cos(yaw) * height * lean);
  const mid = base.clone().lerp(top, 0.45).add(new THREE.Vector3(Math.sin(yaw) * height * lean * 0.35, -height * 0.1 * lean * 3, Math.cos(yaw) * height * lean * 0.35));
  const tg = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(base, mid, top), 18, 0.26 + height * 0.006, 7, false);
  const uv = tg.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i) * height * 0.45);
  const trunk = new THREE.Mesh(tg, trunkMat); trunk.castShadow = true; trunk.receiveShadow = true; parent.add(trunk);
  const fr: THREE.BufferGeometry[] = [], n = 17, L = 4.6 + height * 0.14;
  for (let i = 0; i < n; i++) {
    const ring = i / n, tilt = 0.25 + ring * 1.75 + (r() - 0.5) * 0.25;
    fr.push(frond(L * (0.8 + r() * 0.35) * (ring > 0.8 ? 0.85 : 1), tilt, i * 2.4 + r() * 0.5, i * 0.9 + x * 0.13));
  }
  const crown = new THREE.Mesh(mergeGeometries(fr), frondMat);
  crown.position.copy(top); crown.castShadow = true; crown.customDepthMaterial = frondDepth; crown.frustumCulled = false; parent.add(crown);
  const nuts = mergeGeometries([0, 1, 2, 3, 4].map((i) => new THREE.SphereGeometry(0.19, 6, 5).translate(Math.cos(i * 1.3) * 0.34, -0.32 - (i % 2) * 0.12, Math.sin(i * 1.3) * 0.34)));
  const nm = new THREE.Mesh(nuts, nutMat); nm.position.copy(top); parent.add(nm);
  return { top, crown };
}

function blob(rad: number, r: () => number, detail = 2) {
  const g = new THREE.IcosahedronGeometry(rad, detail), p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3();
  const a = r() * 6, b = r() * 6;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.2 * Math.sin(v.x * 2.3 / rad + a) * Math.cos(v.z * 2.1 / rad + b) + 0.14 * Math.sin(v.y * 3.7 / rad + a * 2) + 0.1 * Math.sin((v.x + v.z) * 6.1 / rad + b * 3) * Math.sin(v.y * 5.3 / rad); p.setXYZ(i, v.x * k, v.y * k * 0.74, v.z * k); }
  const uv = g.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2 + a, uv.getY(i) * 1.3 + b);
  // round normals (the solid has no shared vertices, so computed ones would show every facet)
  const nn = g.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.y *= 1.5; v.normalize(); nn.setXYZ(i, v.x, v.y, v.z); }
  return g;
}
/** a leafy mass made of several lumpy spheres */
export function canopy(parent: THREE.Object3D, x: number, y: number, z: number, rad: number, lumps = 7, tone = 0, seed = 1) {
  const r = rng(seed + 3), gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < lumps * 2; i++) { const a = r() * 6.28, d = rad * (0.2 + r() * 0.75), big = i < lumps; gs.push(blob(rad * (big ? 0.4 + r() * 0.3 : 0.2 + r() * 0.16), r, big ? 2 : 1).translate(Math.cos(a) * d, (r() - 0.3) * rad * (big ? 0.5 : 0.8), Math.sin(a) * d * 0.8)); }
  const m = new THREE.Mesh(mergeGeometries(gs), canopyMats[tone % canopyMats.length]); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
/** a mangrove: low leafy crown standing on arching prop roots in the water */
export function mangrove(parent: THREE.Object3D, x: number, z: number, s = 1, seed = 1) {
  const r = rng(seed * 17 + 5), roots: THREE.BufferGeometry[] = [];
  const n = 9 + ((r() * 5) | 0);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.28 + r() * 0.4, out = (1.6 + r() * 2.2) * s, h = (1.6 + r() * 1.6) * s;
    const p0 = new THREE.Vector3((r() - 0.5) * s, h, (r() - 0.5) * s), p2 = new THREE.Vector3(Math.cos(a) * out, -0.6, Math.sin(a) * out);
    const p1 = new THREE.Vector3(Math.cos(a) * out * 0.75, h * 0.95, Math.sin(a) * out * 0.75);
    roots.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p0, p1, p2), 9, (0.07 + r() * 0.06) * s, 5, false));
  }
  roots.push(new THREE.CylinderGeometry(0.22 * s, 0.3 * s, 2.4 * s, 6).translate(0, 2.6 * s, 0));
  const rm = new THREE.Mesh(mergeGeometries(roots), rootMat); rm.position.set(x, 0, z); rm.castShadow = true; parent.add(rm);
  canopy(parent, x, 4.3 * s, z, 3.4 * s, 8, seed, seed);
}
/** a broad shade tree with a leaning trunk and a wide crown */
export function shadeTree(parent: THREE.Object3D, x: number, z: number, s = 1, leanX = 0, seed = 1, y0 = 0.5) {
  const r = rng(seed * 29 + 1), parts: THREE.BufferGeometry[] = [];
  const top = new THREE.Vector3(leanX * 4 * s, 5 * s, 0);
  parts.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(leanX * s, 3 * s, 0), top), 8, 0.42 * s, 7, false));
  const tips: THREE.Vector3[] = [];
  for (let i = 0; i < 4; i++) { const a = i * 1.6 + r(), tip = top.clone().add(new THREE.Vector3(Math.cos(a) * 3.2 * s + leanX * 2 * s, (1.6 + r() * 1.6) * s, Math.sin(a) * 2.6 * s)); tips.push(tip);
    parts.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(top, top.clone().lerp(tip, 0.5).add(new THREE.Vector3(0, 0.8 * s, 0)), tip), 6, 0.2 * s, 5, false)); }
  const tm = new THREE.Mesh(mergeGeometries(parts), rootMat); tm.position.set(x, y0, z); tm.castShadow = true; parent.add(tm);
  canopy(parent, x + top.x + leanX * 1.5 * s, y0 + 7.4 * s, z, 5.2 * s, 10, seed, seed + 9);
}
export function bush(parent: THREE.Object3D, x: number, y: number, z: number, rad: number, seed = 1) { return canopy(parent, x, y + rad * 0.45, z, rad, 4, seed, seed + 50); }
/** a banana plant: fat stem, big arching leaves */
export function banana(parent: THREE.Object3D, x: number, y: number, z: number, s = 1) {
  const gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 6; i++) {
    const L = (2.6 + (i % 3) * 0.5) * s, g = new THREE.PlaneGeometry(L * 0.3, L, 2, 8); g.translate(0, L / 2, 0);
    const p = g.attributes.position as THREE.BufferAttribute; for (let k = 0; k < p.count; k++) { const yy = p.getY(k); p.setZ(k, (0.5 / L) * yy * yy - Math.abs(p.getX(k)) * 0.3); }
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.35 + (i % 3) * 0.35, i * 1.1, 0, "YXZ"))); g.translate(0, 1.5 * s, 0);
    gs.push(withPhase(g, i + x));
  }
  const leaves = new THREE.Mesh(mergeGeometries(gs), bananaMat); leaves.position.set(x, y, z); leaves.frustumCulled = false; parent.add(leaves);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.13 * s, 0.2 * s, 1.7 * s, 7), paint("#9aa860")); stem.position.set(x, y + 0.85 * s, z); stem.castShadow = true; parent.add(stem);
}
