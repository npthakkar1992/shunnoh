// The Guest of Onam — "living painting" renderer (test scene: the nets).
// One painting, split into a clean background plate + the net as its own layer,
// brought to life in a single shader: depth-based camera parallax, flowing water,
// swaying foliage, drifting sky, ripples and hyacinth that respond to the pointer,
// a net that dips into the water, and one shared colour grade.
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createOnamAudio } from "./onam-audio";

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = Math.min(screen.width, screen.height) < 820;
const L = "/stories/guest-of-onam/living";
const IA = 2560 / 1429; // image aspect

// ---------------- Renderer ----------------
const stage = $("#living-stage");
const canvas = $("#living-gl") as unknown as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // pass colours through untouched
renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

const loader = new THREE.TextureLoader();
function tex(url: string) {
  const t = loader.load(url);
  t.flipY = false;
  t.colorSpace = THREE.NoColorSpace; // the shader works directly in the painting's own (sRGB) values
  t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}
const sfx = small ? "-sm" : "";

const MAX_RIP = 14;
const uniforms = {
  uPlate: { value: tex(`${L}/nets_plate${sfx}.webp`) },
  uNet: { value: tex(`${L}/nets_net${sfx}.webp`) },
  uDepth: { value: tex(`${L}/nets_depth.png`) },
  uFx: { value: tex(`${L}/nets_fx.png`) },
  uRes: { value: new THREE.Vector2(1, 1) },
  uScale: { value: new THREE.Vector2(1, 1) },
  uTime: { value: 0 },
  uZoom: { value: 1.2 },
  uPan: { value: new THREE.Vector2(0, 0) },
  uPar: { value: new THREE.Vector2(0, 0) },
  uAngle: { value: 0 },
  uPivot: { value: new THREE.Vector2(0.69, 0.718) },
  uPointer: { value: new THREE.Vector2(-9, -9) },
  uPush: { value: 0 },
  uRip: { value: Array.from({ length: MAX_RIP }, () => new THREE.Vector4(-9, -9, -99, 0)) },
  uMotion: { value: reduce ? 0.25 : 1 },
};

const vert = /* glsl */ `
  varying vec2 vS;
  void main() { vS = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5); gl_Position = vec4(position.xy, 0.0, 1.0); }
`;
const frag = /* glsl */ `
  precision highp float;
  varying vec2 vS;
  uniform sampler2D uPlate, uNet, uDepth, uFx;
  uniform vec2 uRes, uScale, uPan, uPar, uPivot, uPointer;
  uniform float uTime, uZoom, uAngle, uPush, uMotion;
  uniform vec4 uRip[${MAX_RIP}];
  const float IA = ${IA.toFixed(5)};
  const float FOCUS = 0.45;

  vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    float t = uTime;
    // camera: cover-fit the painting, then zoom and pan
    vec2 base = 0.5 + (vS - 0.5) * uScale / uZoom + uPan;

    // depth parallax (two refinement steps keep edges from tearing)
    float d = texture2D(uDepth, base).r;
    vec2 uv = base + uPar * (d - FOCUS);
    d = texture2D(uDepth, uv).r;
    uv = base + uPar * (d - FOCUS);

    vec3 fx = texture2D(uFx, uv).rgb;   // r water, g foliage, b sky
    float hy = texture2D(uDepth, uv).g; // hyacinth influence
    float w = fx.r, g = fx.g, sky = fx.b;
    float m = uMotion;

    // ---- water: slow flow + pointer ripples
    vec2 off = vec2(0.0);
    float near = 0.35 + d;
    off.x += sin(uv.y * 170.0 + t * 1.05 + sin(uv.x * 11.0 + t * 0.35) * 2.2) * 0.0010 * near * w * m;
    off.y += sin(uv.x * 85.0 + t * 0.75 + uv.y * 30.0) * 0.00055 * near * w * m;
    float glint = 0.0;
    for (int i = 0; i < ${MAX_RIP}; i++) {
      vec4 r = uRip[i];
      float age = t - r.z;
      if (age < 0.0 || age > 4.5) continue;
      vec2 dv = vec2((uv.x - r.x) * IA, (uv.y - r.y) * 3.2);   // flattened: we look across the water
      float dist = length(dv);
      float front = age * 0.075 * (0.6 + r.w * 0.5);
      float ring = sin((dist - front) * 170.0) * exp(-age * 0.95) * smoothstep(front + 0.035, front, dist) * smoothstep(0.0, 0.006, dist);
      vec2 n = dist > 0.0001 ? dv / dist : vec2(0.0);
      off += vec2(n.x / IA, n.y / 3.2) * ring * 0.0032 * r.w * w;
      glint += max(ring, 0.0) * r.w * w;
    }

    // ---- foliage sway (a little gust every so often)
    float gust = 0.6 + 0.4 * sin(t * 0.23) * sin(t * 0.61 + 1.3);
    off += vec2(sin(t * 1.15 + uv.y * 9.0 + uv.x * 4.0), cos(t * 0.85 + uv.x * 7.0) * 0.6) * 0.0017 * g * gust * m;

    // ---- sky: clouds drift back and forth very slowly
    off += vec2(sin(t * 0.055 + uv.y * 4.0) * 0.0065, sin(t * 0.045 + uv.x * 3.0) * 0.0018) * sky * m;

    // ---- hyacinth: bob, and part away from the pointer
    vec2 away = vec2((uv.x - uPointer.x) * IA, uv.y - uPointer.y);
    float pd = length(away);
    float push = uPush * hy * exp(-pd * pd / 0.006);
    off -= (pd > 0.0001 ? vec2(away.x / IA, away.y) / pd : vec2(0.0)) * push * 0.028;
    off.y += sin(t * 1.25 + uv.x * 22.0) * 0.0011 * hy * m;

    vec3 col = texture2D(uPlate, uv + off).rgb;
    col += vec3(1.0, 0.97, 0.9) * glint * 0.11;
    // sun glints on the water near the horizon
    float sparkle = pow(max(0.0, sin(uv.x * 70.0 + t * 1.6 + sin(uv.y * 260.0 + t * 0.5) * 2.5)), 28.0);
    col += vec3(1.0, 0.96, 0.86) * sparkle * w * (1.0 - smoothstep(0.68, 0.85, uv.y)) * 0.07 * m;

    // ---- the net: its own layer, rotating about the pivot on the platform
    vec2 nb = base + uPar * (0.52 - FOCUS);
    vec2 v = (nb - uPivot) * vec2(IA, 1.0);
    float r = length(v);
    float flutter = sin(t * 1.3 + r * 5.0) * 0.006 * smoothstep(0.15, 0.6, r) * m;
    v = rot(v, -(uAngle + flutter));
    vec2 nuv = uPivot + v / vec2(IA, 1.0);
    nuv.y += sin(nuv.x * 26.0 + t * 1.8) * 0.0016 * smoothstep(0.2, 0.55, r) * m;   // breeze in the cloth
    vec4 net = texture2D(uNet, nuv);
    if (nuv.x < 0.0 || nuv.x > 1.0 || nuv.y < 0.0 || nuv.y > 1.0) net.a = 0.0;
    // under the waterline the net fades into the river
    float sub = smoothstep(0.735, 0.775, uv.y) * smoothstep(0.3, 0.7, w);
    net.rgb = mix(net.rgb, col * vec3(0.92, 0.98, 1.0), sub * 0.7);
    net.a *= 1.0 - sub * 0.72;
    col = mix(col, net.rgb, net.a);

    // ---- shared grade: soft blacks, a touch of warmth, gentle vignette, paper grain
    col = col * 0.95 + 0.03;
    col *= vec3(1.02, 1.0, 0.975);
    vec2 q = vS - 0.5;
    col *= 1.0 - 0.16 * pow(length(q * vec2(1.0, 1.2)) * 1.25, 2.6);
    float grain = hash(vS * uRes + floor(t * 18.0)) - 0.5;
    col += grain * 0.035;
    gl_FragColor = vec4(col, 1.0);
  }
`;
const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag });
scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

// ---------------- Birds (procedural, flapping) ----------------
const bc = $("#living-birds") as unknown as HTMLCanvasElement;
const bx = bc.getContext("2d")!;
type Bird = { kind: "egret" | "kite"; x0: number; y0: number; t0: number; dur: number; size: number; phase: number; dir: 1 | -1; lift: number };
let birds: Bird[] = [];
let nextFlock = 2.5;
function spawnFlock(now: number) {
  const n = 3 + Math.floor(Math.random() * 3), y = 0.16 + Math.random() * 0.16, dir: 1 | -1 = Math.random() < 0.7 ? 1 : -1;
  for (let i = 0; i < n; i++) birds.push({
    kind: "egret", dir, t0: now + i * 0.35 + Math.random() * 0.3, dur: 16 + Math.random() * 3,
    x0: (Math.random() - 0.5) * 0.05 - i * 0.025, y0: y + i * 0.018 + (Math.random() - 0.5) * 0.02,
    size: 0.011 + Math.random() * 0.004, phase: Math.random() * 6.28, lift: (Math.random() - 0.5) * 0.04,
  });
}
birds.push({ kind: "kite", dir: 1, t0: 0, dur: 1e9, x0: 0.34, y0: 0.17, size: 0.026, phase: 0, lift: 0 }); // circles over open sky, above the port

// image uv -> screen px (inverse of the shader's camera; birds sit far away, depth ~0.1)
function toScreen(u: number, v: number, W: number, H: number) {
  const z = uniforms.uZoom.value, s = uniforms.uScale.value, p = uniforms.uPan.value, par = uniforms.uPar.value;
  const bu = u - par.x * (0.1 - 0.45), bv = v - par.y * (0.1 - 0.45);
  return [((bu - 0.5 - p.x) * z / s.x + 0.5) * W, ((bv - 0.5 - p.y) * z / s.y + 0.5) * H, z / s.x];
}
function drawEgret(x: number, y: number, s: number, flap: number, dir: number) {
  const span = s * 1.15, up = Math.sin(flap);
  bx.save(); bx.translate(x, y); bx.scale(dir, 1);
  bx.fillStyle = "rgba(245, 240, 230, 0.95)"; bx.strokeStyle = "rgba(120, 112, 100, 0.35)"; bx.lineWidth = Math.max(0.6, s * 0.04);
  for (const side of [-1, 1]) {   // wings: far wing a touch darker
    bx.fillStyle = side < 0 ? "rgba(214, 210, 204, 0.92)" : "rgba(246, 242, 234, 0.96)";
    bx.beginPath(); bx.moveTo(-s * 0.15, 0);
    bx.quadraticCurveTo(-s * 0.05 + side * 0.0, -up * span * 0.55 * side * side - s * 0.1, -s * 0.35, -up * span * 0.9);
    bx.quadraticCurveTo(s * 0.15, -up * span * 0.45, s * 0.25, 0);
    bx.closePath(); bx.fill(); bx.stroke();
  }
  bx.fillStyle = "rgba(244, 239, 229, 1)";
  bx.beginPath(); bx.ellipse(0, 0, s * 0.42, s * 0.11, -0.05, 0, Math.PI * 2); bx.fill();
  bx.beginPath(); bx.moveTo(s * 0.38, -s * 0.02); bx.quadraticCurveTo(s * 0.52, -s * 0.12, s * 0.62, -s * 0.06); bx.lineWidth = s * 0.07; bx.strokeStyle = "rgba(240,235,224,1)"; bx.stroke();
  bx.beginPath(); bx.moveTo(s * 0.62, -s * 0.06); bx.lineTo(s * 0.75, -s * 0.04); bx.lineWidth = s * 0.03; bx.strokeStyle = "rgba(196,160,70,0.9)"; bx.stroke();
  bx.beginPath(); bx.moveTo(-s * 0.4, s * 0.02); bx.lineTo(-s * 0.72, s * 0.06); bx.lineWidth = s * 0.025; bx.strokeStyle = "rgba(40,36,30,0.8)"; bx.stroke();
  bx.restore();
}
function drawKite(x: number, y: number, s: number, flap: number, bank: number) {
  const up = Math.sin(flap) * 0.35;
  bx.save(); bx.translate(x, y); bx.rotate(bank);
  bx.fillStyle = "rgba(120, 62, 34, 0.95)";
  for (const side of [-1, 1]) {
    bx.beginPath(); bx.moveTo(0, 0);
    bx.quadraticCurveTo(side * s * 0.45, -s * (0.18 + up), side * s, -s * (0.05 + up * 1.6));
    bx.lineTo(side * s * 0.92, s * 0.04 - s * up);
    bx.quadraticCurveTo(side * s * 0.5, s * 0.06, 0, s * 0.08);
    bx.fill();
  }
  bx.beginPath(); bx.ellipse(0, s * 0.05, s * 0.09, s * 0.22, 0, 0, Math.PI * 2); bx.fill();
  bx.fillStyle = "rgba(240, 232, 216, 0.95)"; bx.beginPath(); bx.ellipse(0, -s * 0.13, s * 0.075, s * 0.09, 0, 0, Math.PI * 2); bx.fill();
  bx.fillStyle = "rgba(120, 62, 34, 0.95)"; bx.beginPath(); bx.moveTo(-s * 0.08, s * 0.24); bx.lineTo(s * 0.08, s * 0.24); bx.lineTo(0, s * 0.36); bx.fill();
  bx.restore();
}
function drawBirds(now: number) {
  const W = bc.width, H = bc.height;
  bx.clearRect(0, 0, W, H);
  if (now > nextFlock) { spawnFlock(now); nextFlock = now + 18 + Math.random() * 10; }
  birds = birds.filter((b) => now - b.t0 < b.dur + 1);
  for (const b of birds) {
    const k = (now - b.t0) / b.dur;
    if (k < 0) continue;
    if (b.kind === "egret") {
      const u = b.dir > 0 ? -0.08 + k * 1.2 + b.x0 : 1.08 - k * 1.2 - b.x0;
      const v = b.y0 + Math.sin(k * 6 + b.phase) * 0.012 + b.lift * k;
      const [x, y, sc] = toScreen(u, v, W, H);
      drawEgret(x, y, b.size * W * sc, (now - b.t0) * 2.4 * Math.PI * 0.85 + b.phase, b.dir);
    } else {
      const a = now * 0.11;
      const u = b.x0 + Math.cos(a) * 0.07, v = b.y0 + Math.sin(a) * 0.035;
      const flapping = Math.sin(now * 0.45) > 0.75;
      const [x, y, sc] = toScreen(u, v, W, H);
      drawKite(x, y, b.size * W * sc, flapping ? now * 9 : 0.4, Math.cos(a) * 0.18);
    }
  }
}

// ---------------- Size ----------------
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  uniforms.uRes.value.set(w, h);
  const va = w / h;
  uniforms.uScale.value.set(va > IA ? 1 : va / IA, va > IA ? IA / va : 1);
  const dpr = Math.min(devicePixelRatio, 2);
  bc.width = w * dpr; bc.height = h * dpr;
  ScrollTrigger.refresh();
}
addEventListener("resize", resize);

// ---------------- Scroll choreography ----------------
const lenis = new Lenis({ lerp: reduce ? 1 : 0.08 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

const portrait = () => stage.clientWidth / stage.clientHeight < 1;
const cam = { zoom: 1.22, x: -0.1, y: 0.02, truck: 1, angle: 0 };
const tl = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: { trigger: "#living", start: "top top", end: "bottom bottom", scrub: 0.9, invalidateOnRefresh: true },
});
// 0–55: dolly back and truck right, from the port to the nets
tl.fromTo(cam, { zoom: 1.24, x: () => (portrait() ? -0.12 : -0.11), y: 0.03, truck: 1 },
  { zoom: 1.0, x: () => (portrait() ? 0.07 : 0.0), y: 0.0, truck: 0, duration: 55, ease: "power1.inOut" }, 0);
// 32–80: the net dips, holds under the water, and rises
tl.to(cam, { angle: -0.165, duration: 16, ease: "sine.inOut" }, 32)
  .to(cam, { angle: -0.15, duration: 5, ease: "sine.inOut" }, 48)
  .to(cam, { angle: 0.03, duration: 15, ease: "sine.inOut" }, 53)
  .to(cam, { angle: 0, duration: 8, ease: "sine.inOut" }, 68);
// 76–100: a slow push in on the arrival
tl.to(cam, { zoom: 1.06, y: -0.01, duration: 24, ease: "power1.out" }, 76);
// captions
document.querySelectorAll<HTMLElement>(".lcap").forEach((c) => {
  const a = parseFloat(c.dataset.in!), b = parseFloat(c.dataset.out!);
  tl.fromTo(c, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 4, ease: "power2.out" }, a);
  if (b < 100) tl.to(c, { autoAlpha: 0, y: -10, duration: 3, ease: "power2.in" }, b - 3);
});
tl.set({}, {}, 100);

// ---------------- Pointer ----------------
const pointer = { x: -9, y: -9, live: false, push: 0 };
let ripIdx = 0, lastRip = 0;
function screenToImage(px: number, py: number) {
  const r = stage.getBoundingClientRect();
  const sx = (px - r.left) / r.width, sy = (py - r.top) / r.height;
  return [0.5 + (sx - 0.5) * uniforms.uScale.value.x / uniforms.uZoom.value + uniforms.uPan.value.x,
          0.5 + (sy - 0.5) * uniforms.uScale.value.y / uniforms.uZoom.value + uniforms.uPan.value.y];
}
function ripple(x: number, y: number, amp: number) {
  uniforms.uRip.value[ripIdx].set(x, y, uniforms.uTime.value, amp);
  ripIdx = (ripIdx + 1) % MAX_RIP;
}
stage.addEventListener("pointermove", (e) => {
  const [u, v] = screenToImage(e.clientX, e.clientY);
  pointer.x = u; pointer.y = v; pointer.live = true;
  const now = performance.now();
  if (v > 0.69 && now - lastRip > 140) { lastRip = now; ripple(u, v, 0.55); }
});
stage.addEventListener("pointerdown", (e) => { const [u, v] = screenToImage(e.clientX, e.clientY); if (v > 0.68) ripple(u, v, 1.3); });
stage.addEventListener("pointerleave", () => { pointer.live = false; });

// ---------------- Sound ----------------
const audio = createOnamAudio("/stories/guest-of-onam/audio/boat-rumble.m4a");
const soundBtn = $("#sound-toggle");
soundBtn.addEventListener("click", async () => {
  const on = await audio.toggle();
  soundBtn.setAttribute("aria-pressed", String(on));
  soundBtn.querySelector(".onam-sound__label")!.textContent = on ? "Sound on" : "Sound off";
});

// ---------------- Frame loop ----------------
let wasUnder = false, ambient = 0;
const clock = new THREE.Clock();
gsap.ticker.add(() => {
  const t = clock.getElapsedTime();
  uniforms.uTime.value = t;
  const p = tl.time();
  // camera: zoom, pan, and parallax that follows the truck move + a slow breath
  const breath = reduce ? 0 : Math.sin(t * 0.21) * 0.0025;
  uniforms.uZoom.value = cam.zoom + breath * 0.6;
  uniforms.uPan.value.set(cam.x + breath, cam.y);
  const look = pointer.live && !reduce ? (pointer.x - 0.5) * 0.006 : 0;
  uniforms.uPar.value.set(-cam.truck * 0.045 + look + breath * 1.5, 0.004 + breath);
  uniforms.uAngle.value = cam.angle;
  // hyacinth push eases in and out with the pointer
  pointer.push += ((pointer.live ? 1 : 0) - pointer.push) * 0.08;
  uniforms.uPush.value = pointer.push;
  uniforms.uPointer.value.set(pointer.x, pointer.y);
  // splash where the net meets the water
  const under = cam.angle < -0.12;
  if (under && !wasUnder) { ripple(0.47, 0.775, 1.4); ripple(0.56, 0.79, 1.2); setTimeout(() => ripple(0.63, 0.785, 1.0), 180); }
  if (!under && wasUnder) { ripple(0.5, 0.78, 1.1); ripple(0.6, 0.79, 0.9); }
  wasUnder = under;
  // the river is never perfectly still
  if (!reduce && t - ambient > 2.2) { ambient = t; ripple(0.05 + Math.random() * 0.9, 0.72 + Math.random() * 0.24, 0.35 + Math.random() * 0.3); }
  audio.progress(78 + (p / 100) * 22);
  drawBirds(t);
  renderer.render(scene, camera);
});

resize();
if (import.meta.env.DEV) (window as any).__living = { tl, lenis, uniforms, cam, birds: () => birds, flock: () => spawnFlock(uniforms.uTime.value - 6), go: (v: number) => { const el = $("#living"); lenis.scrollTo(el.offsetTop + (v / 100) * (el.offsetHeight - innerHeight), { immediate: true, force: true }); ScrollTrigger.update(); } };
