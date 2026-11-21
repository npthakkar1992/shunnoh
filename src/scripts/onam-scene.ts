// The Guest of Onam — the nets, rebuilt as a real 3D scene with a painterly finish.
// Everything near the viewer is built and simulated in code so it can move naturally:
// a reflective water surface, the wooden net rigs (the net itself is a cloth simulation),
// counterweight stones on ropes, jointed fishermen, floating hyacinth, swaying trees, birds.
// Only far, still things (the port, the distant shore) come from the painting.
import * as THREE from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createOnamAudio } from "./onam-audio";
import { drawFisherman, walkPose, haulPose, drawEgret, drawKite } from "./onam-figures";

gsap.registerPlugin(ScrollTrigger);
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = Math.min(screen.width, screen.height) < 820;
const S = "/stories/guest-of-onam/scene";
const C = (hex: string) => new THREE.Color(hex);

// ================= Renderer, scene, camera =================
const stage = $("#scene-stage");
const canvas = $("#scene-gl") as unknown as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
const DPR = Math.min(devicePixelRatio, small ? 1.25 : 1.5);
renderer.setPixelRatio(DPR);
renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene();
const HAZE = C("#e9e1cf");
scene.fog = new THREE.Fog(HAZE, 140, 900);
const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 1500);

scene.add(new THREE.HemisphereLight(C("#d7e3ee"), C("#6d7c74"), 1.35));
const sun = new THREE.DirectionalLight(C("#fff0d6"), 2.3);
sun.position.set(-30, 40, 30);
scene.add(sun);
const SUN_DIR = new THREE.Vector3(0.18, 0.16, -1).normalize(); // the glow behind the nets, for water glints

// three-step toon ramp: flat, gouache-like shading
const ramp = new THREE.DataTexture(new Uint8Array([90, 150, 205, 255]), 4, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const toon = (hex: string) => new THREE.MeshToonMaterial({ color: C(hex), gradientMap: ramp });
const WOOD = toon("#9b6a3d"), WOOD_D = toon("#6e4526"), WOOD_L = toon("#b88a55"), ROPE = toon("#5b4330"), STONE = toon("#8f8476"), STONE_D = toon("#5f574d");

const loader = new THREE.TextureLoader();
const tex = (url: string) => { const t = loader.load(url); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

// ================= Sky (painted gradient + drifting clouds) =================
const NOISE = /* glsl */ `
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return v; }
`;
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(900, 48, 24),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uTime: { value: 0 }, cTop: { value: C("#6f97c9") }, cMid: { value: C("#b4c8d9") }, cHor: { value: C("#f0e2c2") },
      cCloud: { value: C("#f7f1e4") }, cCloudSh: { value: C("#aebccb") }, cSun: { value: C("#fff3d6") }, uSun: { value: SUN_DIR } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: NOISE + /* glsl */ `
      varying vec3 vDir; uniform float uTime; uniform vec3 cTop, cMid, cHor, cCloud, cCloudSh, cSun, uSun;
      void main(){
        float el = max(vDir.y, 0.0);
        vec3 col = mix(cHor, cMid, smoothstep(0.0, 0.12, el));
        col = mix(col, cTop, smoothstep(0.1, 0.45, el));
        float sunG = pow(max(dot(normalize(vDir), uSun), 0.0), 6.0);
        col = mix(col, cSun, sunG * 0.55);
        // clouds: stretched fbm, banded like brush strokes, drifting slowly
        float az = atan(vDir.x, -vDir.z);
        vec2 q = vec2(az * 2.2 + uTime * 0.004, el * 7.0);
        float n = fbm(q * vec2(1.0, 1.6) + vec2(uTime * 0.006, 0.0));
        float band = smoothstep(0.02, 0.2, el) * (1.0 - smoothstep(0.32, 0.6, el));
        float c = smoothstep(0.46, 0.66, n) * band;
        float shade = smoothstep(0.55, 0.85, fbm(q * 1.7 + 3.0));
        vec3 cc = mix(cCloud, cCloudSh, shade * 0.6 + (1.0 - smoothstep(0.0, 0.25, el)) * 0.1);
        col = mix(col, cc, c * 0.95);
        col = mix(col, cHor, 1.0 - smoothstep(-0.01, 0.05, vDir.y));
        gl_FragColor = vec4(col, 1.0);
      }`,
  }),
);
scene.add(sky);

// ================= Far: the port and the distant shore, from the painting =================
const port = new THREE.Mesh(new THREE.PlaneGeometry(240, 240 / 5.668), new THREE.MeshBasicMaterial({ map: tex(`${S}/port.webp`), transparent: true, depthWrite: false, fog: false }));
port.position.set(-128, 240 / 5.668 / 2 - 2.2, -470);
scene.add(port);

// ================= Water (reflective, waves, ripples, glints) =================
const MAX_RIP = 18;
const water = new Reflector(new THREE.PlaneGeometry(3000, 3000), {
  textureWidth: Math.round(innerWidth * DPR * 0.5), textureHeight: Math.round(innerHeight * DPR * 0.5), clipBias: 0.003, multisample: 0,
  shader: {
    name: "OnamWater",
    uniforms: {
      color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
      uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uSun: { value: SUN_DIR },
      uRip: { value: Array.from({ length: MAX_RIP }, () => new THREE.Vector4(0, 0, -99, 0)) },
      cDeep: { value: C("#2c474b") }, cMid: { value: C("#4f6b6c") }, cHor: { value: C("#c9cbbd") }, cGlint: { value: C("#fff4dc") }, cFleck: { value: C("#c9d2cc") },
      uMotion: { value: reduce ? 0.3 : 1 },
    },
    vertexShader: /* glsl */ `
      uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vWorld;
      void main(){ vUv = textureMatrix * vec4(position, 1.0); vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: NOISE + /* glsl */ `
      uniform vec3 color; uniform sampler2D tDiffuse; varying vec4 vUv; varying vec3 vWorld;
      uniform float uTime, uMotion; uniform vec3 uCam, uSun, cDeep, cMid, cHor, cGlint, cFleck; uniform vec4 uRip[${MAX_RIP}];
      vec2 wave(vec2 p, vec2 dir, float f, float a, float s){ float ph = dot(dir, p) * f + uTime * s; return dir * f * a * cos(ph); }
      void main(){
        vec2 p = vWorld.xz; float t = uTime;
        float dist = length(vWorld.xz - uCam.xz);
        float detail = 1.0 / (1.0 + dist * 0.025);
        vec2 g = vec2(0.0);
        g += wave(p, normalize(vec2(0.15, 1.0)), 0.55, 0.05, 1.1);
        g += wave(p, normalize(vec2(-0.5, 0.85)), 0.9, 0.025, 1.5);
        g += wave(p, normalize(vec2(0.8, 0.6)), 1.6, 0.012, 2.1);
        g += (vec2(vnoise(p * vec2(0.9, 2.6) + t * 0.35), vnoise(p * vec2(1.1, 3.1) - t * 0.3)) - 0.5) * 0.06;
        g *= uMotion * detail;
        float ringLight = 0.0;
        for (int i = 0; i < ${MAX_RIP}; i++){
          vec4 r = uRip[i]; float age = t - r.z;
          if (age < 0.0 || age > 5.0) continue;
          vec2 d = p - r.xy; float dd = length(d); float front = age * (1.1 + r.w * 0.6);
          float w = sin((dd - front) * 7.0) * exp(-age * 0.75) * smoothstep(front + 1.3, front, dd) * r.w;
          g += (dd > 0.001 ? d / dd : vec2(0.0)) * w * 0.32;
          ringLight += max(w, 0.0) * 0.5;
        }
        vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 V = normalize(uCam - vWorld);
        // reflection, distorted by the waves
        vec4 ruv = vUv; ruv.xy += n.xz * 1.2 * vUv.w * (0.25 + detail);
        vec3 refl = texture2DProj(tDiffuse, ruv).rgb;
        float fres = 0.12 + 0.45 * pow(1.0 - max(dot(n, V), 0.0), 3.5);
        // painted body of the water: deep near, pale at the horizon, horizontal strokes and light flecks
        vec3 base = mix(cDeep, cMid, smoothstep(6.0, 90.0, dist));
        float stroke = fbm(vec2(p.x * 0.05 + t * 0.008, p.y * 0.75));
        base *= 0.86 + 0.3 * stroke;
        float fleck = smoothstep(0.78, 0.9, fbm(p * vec2(0.16, 1.9) + vec2(t * 0.06, 0.0)));
        base = mix(base, cFleck, fleck * 0.55 * smoothstep(4.0, 30.0, dist));
        vec3 col = mix(base, refl * vec3(0.82, 0.88, 0.9), fres);
        vec3 H = normalize(normalize(uSun) + V);
        float spec = pow(max(dot(n, H), 0.0), 320.0) * 0.55 + ringLight * 0.1;
        col += cGlint * spec;
        col = mix(col, cHor, smoothstep(180.0, 900.0, dist));
        gl_FragColor = vec4(col, 1.0);
      }`,
  },
});
water.rotation.x = -Math.PI / 2;
scene.add(water);
const wu = (water.material as THREE.ShaderMaterial).uniforms;
let ripIdx = 0;
function ripple(x: number, z: number, amp: number) { wu.uRip.value[ripIdx].set(x, z, wu.uTime.value, amp); ripIdx = (ripIdx + 1) % MAX_RIP; }

// ================= Helpers for wood and rope =================
function stick(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, mat: THREE.Material) {
  const len = a.distanceTo(b);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 7, 1), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
function bowed(a: THREE.Vector3, b: THREE.Vector3, bulge: THREE.Vector3, r: number, mat: THREE.Material) {
  const mid = a.clone().add(b).multiplyScalar(0.5).add(bulge);
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 18, r, 6, false), mat);
}

// ================= Platform =================
function platform(x0: number, x1: number, z0: number, z1: number, deckY: number, k = 1) {
  const g = new THREE.Group();
  const planks = Math.round((x1 - x0) / 0.55);
  for (let i = 0; i < planks; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry((x1 - x0) / planks * 0.92, 0.16 * k, z1 - z0), [WOOD, WOOD_L, WOOD_D][i % 3]);
    p.position.set(x0 + (i + 0.5) * (x1 - x0) / planks, deckY + (i % 2) * 0.02, (z0 + z1) / 2);
    p.rotation.y = (i % 3 - 1) * 0.015;
    g.add(p);
  }
  for (let x = x0 + 0.3; x <= x1; x += 1.9 * k) for (const z of [z0 + 0.2, z1 - 0.2]) {
    g.add(stick(new THREE.Vector3(x, -2, z), new THREE.Vector3(x + 0.05, deckY + (z === z1 - 0.2 ? 1.1 * k : 0), z), 0.13 * k, 0.11 * k, WOOD_D));
  }
  g.add(stick(new THREE.Vector3(x0 + 0.3, deckY + 1.0 * k, z1 - 0.2), new THREE.Vector3(x1, deckY + 1.0 * k, z1 - 0.2), 0.06 * k, 0.06 * k, WOOD));
  return g;
}

// ================= A Chinese net: rig + cloth =================
type Rig = {
  pivot: THREE.Group; corners: THREE.Vector3[]; cloth: Cloth; weights: Pendulum[]; rest: number; mastTop: THREE.Vector3; k: number;
};
class Pendulum {   // a stone hanging on a rope from a point on the beam
  anchor = new THREE.Vector3(); pos = new THREE.Vector3(); prev = new THREE.Vector3(); len: number; stone: THREE.Mesh; rope: THREE.Mesh;
  constructor(len: number, size: number) {
    this.len = len;
    this.stone = new THREE.Mesh(new THREE.IcosahedronGeometry(size, 0), Math.random() < 0.5 ? STONE : STONE_D);
    this.stone.scale.set(1, 0.85, 1);
    this.rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 4), ROPE);
  }
  step(dt: number) {
    const v = this.pos.clone().sub(this.prev).multiplyScalar(0.985);
    this.prev.copy(this.pos); this.pos.add(v).add(new THREE.Vector3(0, -9.8 * dt * dt, 0));
    const d = this.pos.clone().sub(this.anchor); d.setLength(this.len); this.pos.copy(this.anchor).add(d);
    this.stone.position.copy(this.pos);
    this.rope.position.copy(this.anchor).add(this.pos).multiplyScalar(0.5);
    this.rope.scale.y = this.len;
    this.rope.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  }
}
class Cloth {      // a square net hanging from four corners (verlet integration)
  n: number; pos: Float32Array; prev: Float32Array; rest: number; geo: THREE.BufferGeometry; mesh: THREE.Mesh; wet = 0;
  lastCross = 0;
  constructor(n: number, corners: THREE.Vector3[], mat: THREE.Material) {
    this.n = n; const N = n * n;
    this.pos = new Float32Array(N * 3); this.prev = new Float32Array(N * 3);
    const span = (corners[0].distanceTo(corners[1]) + corners[1].distanceTo(corners[3])) / 2;
    this.rest = (span / (n - 1)) * 1.3;
    const uv = new Float32Array(N * 2), idx: number[] = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const u = i / (n - 1), v = j / (n - 1), k = j * n + i;
      const top = corners[0].clone().lerp(corners[1], u), bot = corners[2].clone().lerp(corners[3], u);
      const p = top.lerp(bot, v); p.y -= Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * span * 0.25;
      this.pos.set([p.x, p.y, p.z], k * 3); this.prev.set([p.x, p.y, p.z], k * 3);
      uv.set([u, v], k * 2);
      if (i < n - 1 && j < n - 1) idx.push(k, k + 1, k + n, k + 1, k + n + 1, k + n);
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    this.geo.setIndex(idx);
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
  }
  step(dt: number, corners: THREE.Vector3[], t: number, onCross: (x: number, z: number, down: boolean) => void) {
    const n = this.n, P = this.pos, Q = this.prev, g = -9.8 * dt * dt;
    const pins = [0, n - 1, n * (n - 1), n * n - 1];
    const wind = (Math.sin(t * 0.7) * 0.5 + Math.sin(t * 1.9 + 1.0) * 0.25) * 0.6 * dt * dt;
    for (let k = 0; k < n * n; k++) {
      const o = k * 3, y = P[o + 1];
      const under = y < 0;
      const damp = under ? 0.82 : 0.985;
      const vx = (P[o] - Q[o]) * damp, vy = (P[o + 1] - Q[o + 1]) * damp, vz = (P[o + 2] - Q[o + 2]) * damp;
      Q[o] = P[o]; Q[o + 1] = P[o + 1]; Q[o + 2] = P[o + 2];
      P[o] += vx + wind; P[o + 1] += vy + (under ? -g * 0.35 : g); P[o + 2] += vz + wind * 0.4;
      if ((Q[o + 1] >= 0) !== (P[o + 1] >= 0) && t - this.lastCross > 0.05 && (k % 3 === 0)) {
        this.lastCross = t; onCross(P[o], P[o + 2], P[o + 1] < 0);
      }
    }
    for (let it = 0; it < 7; it++) {
      for (let c = 0; c < 4; c++) P.set([corners[c].x, corners[c].y, corners[c].z], pins[c] * 3);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const k = j * n + i;
        if (i < n - 1) this.link(k, k + 1);
        if (j < n - 1) this.link(k, k + n);
      }
    }
    for (let c = 0; c < 4; c++) P.set([corners[c].x, corners[c].y, corners[c].z], pins[c] * 3);
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }
  link(a: number, b: number) {
    const P = this.pos, oa = a * 3, ob = b * 3;
    const dx = P[ob] - P[oa], dy = P[ob + 1] - P[oa + 1], dz = P[ob + 2] - P[oa + 2];
    const d = Math.hypot(dx, dy, dz) || 1e-6;
    if (d <= this.rest) return;                 // a net only resists stretching
    const f = (d - this.rest) / d * 0.5;
    P[oa] += dx * f; P[oa + 1] += dy * f; P[oa + 2] += dz * f;
    P[ob] -= dx * f; P[ob + 1] -= dy * f; P[ob + 2] -= dz * f;
  }
  submergedFraction() { let s = 0; for (let k = 1; k < this.pos.length; k += 3) if (this.pos[k] < 0) s++; return s / (this.n * this.n); }
}
const netMat = new THREE.ShaderMaterial({
  transparent: true, side: THREE.DoubleSide, depthWrite: false,
  uniforms: { cNet: { value: C("#f6f0e2") }, cShadow: { value: C("#a7b2ae") }, cRope: { value: C("#6b5138") }, cWater: { value: C("#4d6a6b") }, uWet: { value: 0 } },
  vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `
    varying vec2 vUv; varying vec3 vW; uniform vec3 cNet, cShadow, cRope, cWater; uniform float uWet;
    void main(){
      vec2 gUv = vUv * 46.0;
      vec2 gd = abs(fract(gUv - 0.5) - 0.5) / fwidth(gUv);
      float line = 1.0 - min(min(gd.x, gd.y), 1.0);
      float edge = 1.0 - smoothstep(0.0, 0.018, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
      vec3 col = mix(cNet, cShadow, 0.35 + 0.35 * sin(vUv.x * 3.14) * sin(vUv.y * 3.14));
      col = mix(col, col * 0.78, uWet);
      float a = 0.42 + line * 0.45;
      col = mix(col, cRope, edge); a = max(a, edge * 0.9);
      float under = smoothstep(0.05, -0.35, vW.y);
      col = mix(col, cWater, under * 0.7); a *= 1.0 - under * 0.6;
      gl_FragColor = vec4(col, a);
    }`,
});

function makeRig(P: THREE.Vector3, k: number, n: number, rest: number): Rig {
  const pivot = new THREE.Group(); pivot.position.copy(P); pivot.rotation.z = rest; scene.add(pivot);
  pivot.updateMatrixWorld(true);
  const L = 12 * k, back = 4 * k;
  pivot.add(stick(new THREE.Vector3(back, 0, 0), new THREE.Vector3(-L, 0, 0), 0.17 * k, 0.11 * k, WOOD));      // main beam
  const tip = new THREE.Vector3(-L, 0, 0);
  const cornersLocal = [new THREE.Vector3(-L - 4.6 * k, -3.6 * k, -2.8 * k), new THREE.Vector3(-L - 4.6 * k, -3.6 * k, 2.8 * k),
    new THREE.Vector3(-L + 3.6 * k, -4.2 * k, -2.8 * k), new THREE.Vector3(-L + 3.6 * k, -4.2 * k, 2.8 * k)];
  for (const c of cornersLocal) {
    const out = c.clone().sub(tip).setY(0).normalize().multiplyScalar(0.45 * k).add(new THREE.Vector3(0, 0.5 * k, 0));
    pivot.add(bowed(tip, c, out, 0.075 * k, WOOD_L));
  }
  for (const d of [-0.35, 0, 0.35]) pivot.add(new THREE.Mesh(new THREE.TorusGeometry(0.2 * k, 0.05 * k, 5, 10), ROPE).translateX(-L + d * k).rotateY(Math.PI / 2));
  // short mast at the pivot and the ropes that give the net its triangular silhouette
  const mastTop = new THREE.Vector3(-0.6 * k, 4.6 * k, 0);
  pivot.add(stick(new THREE.Vector3(0, 0, 0), mastTop, 0.1 * k, 0.07 * k, WOOD_D));
  pivot.add(stick(mastTop, tip, 0.03 * k, 0.03 * k, ROPE));
  pivot.add(stick(mastTop, new THREE.Vector3(back, 0, 0), 0.03 * k, 0.03 * k, ROPE));
  // fixed support under the pivot
  scene.add(stick(new THREE.Vector3(P.x + 0.4 * k, P.y - 2.4 * k, P.z - 0.7 * k), P.clone(), 0.12 * k, 0.1 * k, WOOD_D));
  scene.add(stick(new THREE.Vector3(P.x + 0.4 * k, P.y - 2.4 * k, P.z + 0.7 * k), P.clone(), 0.12 * k, 0.1 * k, WOOD_D));
  pivot.updateMatrixWorld(true);
  const corners = cornersLocal.map((c) => pivot.localToWorld(c.clone()));
  const cloth = new Cloth(n, corners, netMat);
  scene.add(cloth.mesh);
  const weights: Pendulum[] = [];
  for (let i = 0; i < 4; i++) {
    const pw = new Pendulum((1.4 + (i % 2) * 0.5) * k, (0.32 + (i % 3) * 0.07) * k);
    (pw as any).local = new THREE.Vector3(back - 0.2 * k - i * 0.35 * k, 0, (i - 1.5) * 0.3 * k);
    pw.anchor.copy(pivot.localToWorld((pw as any).local.clone()));
    pw.pos.copy(pw.anchor).add(new THREE.Vector3(0, -pw.len, 0)); pw.prev.copy(pw.pos);
    scene.add(pw.stone, pw.rope); weights.push(pw);
  }
  return { pivot, corners: cornersLocal, cloth, weights, rest, mastTop, k };
}
function stepRig(r: Rig, angle: number, dt: number, t: number) {
  r.pivot.rotation.z = r.rest + angle;
  r.pivot.updateMatrixWorld();
  const world = r.corners.map((c) => r.pivot.localToWorld(c.clone()));
  r.cloth.step(dt, world, t, (x, z, down) => { if (r.k > 0.8 || Math.random() < 0.4) ripple(x, z, (down ? 0.9 : 0.6) * r.k); if (!down) drip(x, 0.05, z); });
  for (const w of r.weights) { w.anchor.copy(r.pivot.localToWorld((w as any).local.clone())); w.step(dt); }
}

// Main net (hero) on its platform, two more further along the shore
const MAIN_P = new THREE.Vector3(6.6, 2.35, -9);
scene.add(platform(5.2, 14.5, -11.2, -7.2, 1.55));
const hero = makeRig(MAIN_P, 1, small ? 18 : 24, -0.5);
scene.add(platform(15.6, 22, -30, -27, 1.4, 0.75));
const rig2 = makeRig(new THREE.Vector3(16.6, 2.0, -28.5), 0.75, 14, -0.52);
scene.add(platform(26, 31, -50, -47.6, 1.3, 0.6));
const rig3 = makeRig(new THREE.Vector3(26.8, 1.8, -48.8), 0.6, 12, -0.5);
// rocks at the foot of the main platform
for (let i = 0; i < 9; i++) {
  const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7 + Math.random() * 1.1, 1), i % 2 ? STONE : STONE_D);
  r.position.set(12.5 + Math.random() * 6, -0.2 + Math.random() * 0.3, -8 + Math.random() * 7);
  r.rotation.set(Math.random(), Math.random(), Math.random()); r.scale.y = 0.6;
  scene.add(r);
}

// ================= Drips =================
const DROPS = 90;
const dropPos = new Float32Array(DROPS * 3), dropVel = new Float32Array(DROPS * 3);
for (let i = 0; i < DROPS; i++) dropPos[i * 3 + 1] = -99;
const dropGeo = new THREE.BufferGeometry(); dropGeo.setAttribute("position", new THREE.BufferAttribute(dropPos, 3));
const drops = new THREE.Points(dropGeo, new THREE.PointsMaterial({ color: C("#eef3f0"), size: 0.09, transparent: true, opacity: 0.85 }));
drops.frustumCulled = false; scene.add(drops);
let dropIdx = 0;
function drip(x: number, y: number, z: number) {
  for (let i = 0; i < 2; i++) {
    const o = dropIdx * 3; dropIdx = (dropIdx + 1) % DROPS;
    dropPos.set([x + (Math.random() - 0.5) * 0.3, y + 0.2 + Math.random() * 1.6, z + (Math.random() - 0.5) * 0.3], o);
    dropVel.set([0, -Math.random() * 1.5, 0], o);
  }
}

// ================= Trees (painted, swaying in the wind) =================
const treeMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { map: { value: tex(`${S}/trees.webp`) }, uTime: { value: 0 }, uMotion: { value: reduce ? 0.3 : 1 } },
  vertexShader: /* glsl */ `
    uniform float uTime, uMotion; varying vec2 vUv;
    void main(){ vUv = uv; vec3 p = position;
      float h = uv.y * uv.y; float gust = 0.6 + 0.4 * sin(uTime * 0.23) * sin(uTime * 0.61 + 1.3);
      p.x += (sin(uTime * 0.9 + p.y * 0.25) * 0.35 + sin(uTime * 2.3 + p.y * 0.9 + p.x) * 0.08) * h * gust * uMotion;
      p.y += sin(uTime * 1.7 + p.x * 0.8) * 0.05 * h * uMotion;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D map; uniform float uTime, uMotion; varying vec2 vUv;
    void main(){ vec2 uv = vUv; uv.x += sin(uTime * 3.1 + uv.y * 40.0) * 0.0015 * uv.y * uMotion; vec4 c = texture2D(map, uv); if (c.a < 0.08) discard; gl_FragColor = c; }`,
});
const trees = new THREE.Mesh(new THREE.PlaneGeometry(17, 17 / 0.678, 24, 36), treeMat);
trees.position.set(17.5, 17 / 0.678 / 2 - 1.2, -5);
scene.add(trees);

// ================= Hyacinth rafts (painted, floating, pushed by the pointer) =================
type Raft = { mesh: THREE.Mesh; home: THREE.Vector3; off: THREE.Vector2; vel: THREE.Vector2; ph: number };
const rafts: Raft[] = [
  [`${S}/hyacinth_a.webp`, 4.8, 2.548, new THREE.Vector3(-7.5, 0, 15)],
  [`${S}/hyacinth_b.webp`, 2.8, 1.88, new THREE.Vector3(-2.6, 0, 18)],
  [`${S}/hyacinth_b.webp`, 3.6, 1.88, new THREE.Vector3(-15, 0, 4)],
].map(([url, w, asp, home]) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w as number, (w as number) / (asp as number)), new THREE.MeshBasicMaterial({ map: tex(url as string), transparent: true, alphaTest: 0.1, fog: true }));
  m.geometry.translate(0, (w as number) / (asp as number) / 2 - 0.22, 0);
  scene.add(m);
  return { mesh: m, home: home as THREE.Vector3, off: new THREE.Vector2(), vel: new THREE.Vector2(), ph: Math.random() * 6 };
});

// ================= Fishermen (jointed, painted on canvases) =================
type Fig = { cv: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; mesh: THREE.Mesh };
function makeFig(): Fig {
  const cv = document.createElement("canvas"); cv.width = 160; cv.height = 320;
  const ctx = cv.getContext("2d")!; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.0), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, fog: true }));
  mesh.geometry.translate(0, 1.0 - 0.12, 0);
  scene.add(mesh); return { cv, ctx, tex: t, mesh };
}
const figA = makeFig(), figB = makeFig();

// ================= Birds (2D canvas overlay, projected from 3D) =================
const bc = $("#scene-birds") as unknown as HTMLCanvasElement;
const bx = bc.getContext("2d")!;
type Bird = { t0: number; dur: number; y: number; z: number; dir: 1 | -1; size: number; ph: number; dx: number; dy: number };
let flock: Bird[] = []; let nextFlock = 3;
function spawnFlock(now: number) {
  const n = 3 + Math.floor(Math.random() * 3), y = 26 + Math.random() * 18, z = -150 - Math.random() * 60, dir: 1 | -1 = Math.random() < 0.7 ? 1 : -1;
  for (let i = 0; i < n; i++) flock.push({ t0: now + i * 0.3 + Math.random() * 0.3, dur: 20 + Math.random() * 4, y, z, dir, size: 1.8 + Math.random() * 0.5, ph: Math.random() * 6.28, dx: -i * 3.5 + (Math.random() - 0.5) * 3, dy: i * 1.6 + (Math.random() - 0.5) * 2 });
}
const v3 = new THREE.Vector3();
function project(x: number, y: number, z: number) { v3.set(x, y, z).project(camera); return [(v3.x * 0.5 + 0.5) * bc.width, (-v3.y * 0.5 + 0.5) * bc.height, v3.z]; }
function pxPerUnit(x: number, y: number, z: number) { const a = project(x, y, z), b = project(x + 1, y, z); return Math.hypot(b[0] - a[0], b[1] - a[1]); }
function drawBirds(now: number) {
  bx.clearRect(0, 0, bc.width, bc.height);
  if (now > nextFlock) { spawnFlock(now); nextFlock = now + 16 + Math.random() * 10; }
  flock = flock.filter((b) => now - b.t0 < b.dur);
  for (const b of flock) {
    const k = (now - b.t0) / b.dur; if (k < 0) continue;
    const x = b.dir > 0 ? -170 + k * 340 + b.dx : 170 - k * 340 - b.dx, y = b.y + b.dy + Math.sin(k * 7 + b.ph) * 1.2;
    const [sx, sy, sz] = project(x, y, b.z); if (sz > 1) continue;
    drawEgret(bx, sx, sy, b.size * pxPerUnit(x, y, b.z), (now - b.t0) * 5.3 + b.ph, b.dir);
  }
  const a = now * 0.09, kx = -42 + Math.cos(a) * 20, ky = 34 + Math.sin(a * 1.3) * 3, kz = -130 + Math.sin(a) * 12;
  const [sx, sy, sz] = project(kx, ky, kz);
  if (sz < 1) drawKite(bx, sx, sy, 2.4 * pxPerUnit(kx, ky, kz), Math.sin(now * 0.45) > 0.72 ? now * 8.5 : 0.35, Math.cos(a) * 0.22);
}

// ================= Painterly post-process =================
const composer = new EffectComposer(renderer);
composer.setPixelRatio(DPR);
composer.addPass(new RenderPass(scene, camera));
const R = small ? 2 : 3;
const paint = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: NOISE + /* glsl */ `
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime; varying vec2 vUv;
    // Kuwahara filter: flattens shading into soft, brush-like patches (the gouache look)
    void main(){
      vec2 px = 1.0 / uRes;
      vec3 m[4]; vec3 s[4];
      for (int k = 0; k < 4; k++){ m[k] = vec3(0.0); s[k] = vec3(0.0); }
      for (int j = -${R}; j <= 0; j++) for (int i = -${R}; i <= 0; i++){
        vec3 c0 = texture2D(tDiffuse, vUv + vec2(i, j) * px).rgb; m[0] += c0; s[0] += c0 * c0;
        vec3 c1 = texture2D(tDiffuse, vUv + vec2(-i, j) * px).rgb; m[1] += c1; s[1] += c1 * c1;
        vec3 c2 = texture2D(tDiffuse, vUv + vec2(i, -j) * px).rgb; m[2] += c2; s[2] += c2 * c2;
        vec3 c3 = texture2D(tDiffuse, vUv + vec2(-i, -j) * px).rgb; m[3] += c3; s[3] += c3 * c3;
      }
      float nS = float((${R} + 1) * (${R} + 1));
      vec3 col = vec3(0.0); float best = 1e9;
      for (int k = 0; k < 4; k++){
        vec3 mean = m[k] / nS; vec3 v = abs(s[k] / nS - mean * mean);
        float sv = v.r + v.g + v.b;
        if (sv < best){ best = sv; col = mean; }
      }
      // paper: a slow fibre texture plus fine grain
      vec2 fp = vUv * uRes;
      float fibre = fbm(fp * vec2(0.012, 0.05)) - 0.5;
      float grain = fract(sin(dot(fp + floor(uTime * 12.0) * 13.1, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      col *= 1.0 + fibre * 0.05;
      col += grain * 0.022;
      // shared grade: lifted blacks, warm, soft vignette
      col = (col - 0.42) * 1.1 + 0.42;
      col = col * 0.95 + 0.018;
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.12);
      col *= vec3(1.02, 1.0, 0.97);
      vec2 q = vUv - 0.5; col *= 1.0 - 0.14 * pow(length(q * vec2(1.0, 1.25)) * 1.3, 2.5);
      gl_FragColor = vec4(col, 1.0);
    }`,
});
composer.addPass(paint);
composer.addPass(new OutputPass());

// ================= Size =================
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false); composer.setSize(w, h);
  paint.uniforms.uRes.value.set(w * DPR, h * DPR);
  camera.aspect = w / h; camera.fov = w / h < 0.9 ? 58 : w / h < 1.4 ? 42 : 32; camera.updateProjectionMatrix();
  (water as any).getRenderTarget().setSize(Math.round(w * DPR * 0.5), Math.round(h * DPR * 0.5));
  const dpr = Math.min(devicePixelRatio, 2); bc.width = w * dpr; bc.height = h * dpr;
  ScrollTrigger.refresh();
}
addEventListener("resize", resize);

// ================= Scroll choreography =================
const lenis = new Lenis({ lerp: reduce ? 1 : 0.08 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
const portrait = () => stage.clientWidth / stage.clientHeight < 0.9;
const cam = { px: -16, py: 3.1, pz: 32, tx: -46, ty: 5.4, tz: -60, dip: 0 };
const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#scene", start: "top top", end: "bottom bottom", scrub: 1, invalidateOnRefresh: true } });
tl.fromTo(cam, { px: -16, py: 3.1, pz: 32, tx: -46, ty: 5.4, tz: -60 },
  { px: () => (portrait() ? -2.5 : -2), py: 3.2, pz: () => (portrait() ? 17 : 34), tx: () => (portrait() ? -4.8 : 1.5), ty: () => (portrait() ? 4.4 : 5.4), tz: -10, duration: 55, ease: "power1.inOut" }, 0);
tl.to(cam, { dip: 0.38, duration: 15, ease: "sine.inOut" }, 32)
  .to(cam, { dip: 0.36, duration: 5, ease: "sine.inOut" }, 47)
  .to(cam, { dip: -0.04, duration: 15, ease: "sine.inOut" }, 53)
  .to(cam, { dip: 0, duration: 8, ease: "sine.inOut" }, 68);
tl.to(cam, { pz: () => (portrait() ? 15 : 30.5), px: () => (portrait() ? -2.8 : -1), duration: 24, ease: "power1.out" }, 76);
document.querySelectorAll<HTMLElement>(".lcap").forEach((c) => {
  const a = parseFloat(c.dataset.in!), b = parseFloat(c.dataset.out!);
  tl.fromTo(c, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 4, ease: "power2.out" }, a);
  if (b < 100) tl.to(c, { autoAlpha: 0, y: -10, duration: 3, ease: "power2.in" }, b - 3);
});
tl.set({}, {}, 100);

// ================= Pointer: ripples and hyacinth =================
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
const pointer = { x: 0, z: 0, live: false };
let lastRip = 0;
function toWater(e: PointerEvent) {
  const r = stage.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  return ray.ray.intersectPlane(waterPlane, hit) ? hit : null;
}
stage.addEventListener("pointermove", (e) => {
  const h = toWater(e); if (!h || h.distanceTo(camera.position) > 160) { pointer.live = false; return; }
  pointer.x = h.x; pointer.z = h.z; pointer.live = true;
  const now = performance.now(); if (now - lastRip > 110) { lastRip = now; ripple(h.x, h.z, 0.45); }
});
stage.addEventListener("pointerdown", (e) => { const h = toWater(e); if (h) ripple(h.x, h.z, 1.2); });
stage.addEventListener("pointerleave", () => { pointer.live = false; });

// ================= Sound =================
const audio = createOnamAudio("/stories/guest-of-onam/audio/boat-rumble.m4a");
const soundBtn = $("#sound-toggle");
soundBtn.addEventListener("click", async () => {
  const on = await audio.toggle();
  soundBtn.setAttribute("aria-pressed", String(on));
  soundBtn.querySelector(".onam-sound__label")!.textContent = on ? "Sound on" : "Sound off";
});

// ================= Frame loop =================
const clock = new THREE.Clock();
let last = 0, ambient = 0;
const look = new THREE.Vector3();
gsap.ticker.add(() => {
  const t = clock.getElapsedTime(), dt = Math.min(1 / 30, t - last || 1 / 60); last = t;
  // camera with a slow, handheld breath
  const br = reduce ? 0 : 1;
  camera.position.set(cam.px + Math.sin(t * 0.21) * 0.12 * br, cam.py + Math.sin(t * 0.33) * 0.05 * br, cam.pz);
  look.set(cam.tx + Math.sin(t * 0.17) * 0.15 * br, cam.ty, cam.tz);
  camera.lookAt(look);
  camera.updateMatrixWorld();

  // nets: hero follows the scroll; the other two dip on their own slow rhythm
  const sub = 2;
  for (let i = 0; i < sub; i++) {
    stepRig(hero, cam.dip, dt / sub, t);
    stepRig(rig2, Math.max(0, Math.sin(t * 0.16 + 1.0)) ** 1.6 * 0.38, dt / sub, t);
    stepRig(rig3, Math.max(0, Math.sin(t * 0.13 + 3.4)) ** 1.6 * 0.36, dt / sub, t);
  }
  const wet = hero.cloth.submergedFraction();
  netMat.uniforms.uWet.value += ((wet > 0.05 ? 0.6 : 0) - netMat.uniforms.uWet.value) * 0.01;

  // drips
  for (let i = 0; i < DROPS; i++) {
    const o = i * 3; if (dropPos[o + 1] < -50) continue;
    dropVel[o + 1] -= 9.8 * dt; dropPos[o + 1] += dropVel[o + 1] * dt;
    if (dropPos[o + 1] < 0) { if (Math.random() < 0.3) ripple(dropPos[o], dropPos[o + 2], 0.25); dropPos[o + 1] = -99; }
  }
  (dropGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

  // fishermen: one hauls the rope while the net comes up, one walks the deck toward the pivot as it dips
  const effort = Math.min(1, Math.abs(cam.dip) * 3);
  const haul = 0.5 + 0.5 * Math.sin(t * 2.2);
  drawFisherman(figA.ctx, haulPose(effort > 0.05 ? haul : 0.35 + Math.sin(t * 0.6) * 0.05), "#3d6c99", "#24476a");
  figA.tex.needsUpdate = true;
  figA.mesh.position.set(8.4, 1.63, -8.2);
  const walkX = 11.6 - cam.dip * 5.2, walking = Math.abs(walkX - (figB.mesh.position.x || walkX)) > 0.0015;
  figB.mesh.position.set(walkX, 1.63, -9.6);
  drawFisherman(figB.ctx, walking ? walkPose(t * 7.5) : walkPose(0, 0.15), "#b0582f", "#7d3a1c", true);
  figB.tex.needsUpdate = true;
  for (const f of [figA, figB]) { f.mesh.rotation.y = Math.atan2(camera.position.x - f.mesh.position.x, camera.position.z - f.mesh.position.z); f.mesh.scale.x = -1; }

  // hyacinth: bob on the swell, drift away from the pointer, spring back
  for (const r of rafts) {
    if (pointer.live) {
      const dx = r.home.x + r.off.x - pointer.x, dz = r.home.z + r.off.y - pointer.z, d = Math.hypot(dx, dz);
      if (d < 3.2) { const f = (1 - d / 3.2) * 6 * dt; r.vel.x += (dx / (d || 1)) * f; r.vel.y += (dz / (d || 1)) * f; }
    }
    r.vel.addScaledVector(r.off, -0.6 * dt).multiplyScalar(0.96);
    r.off.addScaledVector(r.vel, dt * 2);
    r.mesh.position.set(r.home.x + r.off.x, Math.sin(t * 1.1 + r.ph + r.home.x * 0.3) * 0.07, r.home.z + r.off.y);
    r.mesh.rotation.y = Math.atan2(camera.position.x - r.mesh.position.x, camera.position.z - r.mesh.position.z);
    r.mesh.rotation.z = Math.sin(t * 0.9 + r.ph) * 0.03 + r.vel.x * 0.05;
  }

  // the river is never still
  if (!reduce && t - ambient > 1.7) { ambient = t; ripple(camera.position.x - 12 + Math.random() * 24, camera.position.z - 6 - Math.random() * 30, 0.3 + Math.random() * 0.25); }

  wu.uTime.value = t; wu.uCam.value.copy(camera.position);
  (sky.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
  treeMat.uniforms.uTime.value = t;
  paint.uniforms.uTime.value = t;
  audio.progress(78 + (tl.time() / 100) * 22);
  composer.render();
  drawBirds(t);
});

resize();
if (import.meta.env.DEV) (window as any).__scene = { tl, lenis, cam, camera, scene, hero, flock: () => spawnFlock(clock.getElapsedTime() - 8), go: (v: number) => { const el = $("#scene"); lenis.scrollTo(el.offsetTop + (v / 100) * (el.offsetHeight - innerHeight), { immediate: true, force: true }); ScrollTrigger.update(); } };
