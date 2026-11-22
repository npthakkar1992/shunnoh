// Option 1 — "Arriving by water", read-first. The whole fold pins and one timeline (0–100) is scrubbed by
// scroll: each sentence fades in word by word on the left and stays; the painting on the right plays that
// beat. The last sentence lands at 86; the rest is a hold so the whole passage can be read before moving on.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createOnamAudio } from "./onam-audio";
import { STEPS } from "./onam-read-text";

gsap.registerPlugin(ScrollTrigger);
const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const lenis = new Lenis({ lerp: reduce ? 1 : 0.1 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

const fold = $("#fold1"), panel = $("#panel"), flow = $("#flow"), textCol = $(".rx-text");
const PW = () => panel.clientWidth, PH = () => panel.clientHeight;

// ---------- the timing: how much scroll each sentence gets ----------
const WEIGHT = [0, 11, 12, 13, 11, 9, 11, 10, 9];         // (sub-header, shown above the fold), city, doors, hyacinth, banks, turn, cranes, nets, arrived
const a: number[] = [], e: number[] = [];
WEIGHT.reduce((t, w, i) => { a[i] = t; e[i] = t + w; return t + w; }, 0);
const END = e[e.length - 1];                              // 86: the last sentence is in; the rest is the hold

const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: fold, start: "top top", end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true } });

// ---------- the words: each sentence arrives word by word, then stays ----------
const sentences = $$(".rx-s", flow);
gsap.set($$(".rx-w", flow), { autoAlpha: 0, y: 7, filter: "blur(4px)" });   // nothing of the passage shows until it is reached
sentences.forEach((s) => {
  const i = parseInt(s.dataset.step!), w = $$(".rx-w", s);
  const t0 = a[i] + (i === 0 ? 0.3 : 0.6), span = WEIGHT[i] * 0.5, d = Math.min(1.6, span * 0.4);
  tl.to(w, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: d, ease: "power1.out", stagger: w.length > 1 ? (span - d) / (w.length - 1) : 0 }, t0);
});

// ---------- the scenes ----------
const scene = (n: string) => $(`[data-scene="${n}"]`, panel);
const panOf = (n: string) => $(".rp-pan", scene(n));
const over = (el: HTMLElement) => Math.max(0, (el.offsetWidth - PW()) / 2) * 0.92;
const pan = (el: HTMLElement, from: number, to: number, t0: number, t1: number) =>
  tl.fromTo(el, { x: () => over(el) * from }, { x: () => over(el) * to, duration: t1 - t0 }, t0);
const wipe = (n: string, t: number) => tl.fromTo(scene(n), { "--w": 0 }, { "--w": 1, duration: 3 }, t - 0.5);
// [scene, visible from, visible to, full (no wipe mask) from]
const RANGE: [string, number, number, number][] = [
  ["city", 0, e[1] + 3, 0], ["cabin", a[2] - 0.5, e[2] + 3, a[2] + 2.5], ["hyacinth", a[3] - 0.5, e[3] + 3, a[3] + 2.5],
  ["banks", a[4] - 0.5, e[4] + 3, a[4] + 2.5], ["port", a[5] - 0.5, e[6] + 3, a[5] + 2.5], ["nets", a[7] - 0.5, 101, a[7] + 2.5],
];

// Kochi (sentences 0–1): drift along the jetty under the garland
pan(panOf("city"), 0.9, -0.7, 0, e[1] + 3);
tl.fromTo(panOf("city"), { scale: 1.07 }, { scale: 1, duration: e[1] }, 0);

// The water metro (2): step back from the doorway, then the doors slide shut on the festival
const cabin = $("#cabin-box"), doorway = $("#doorway"), door = { d: 0 };
function setDoor() {
  const c = 48, l = c * door.d, r = 100 - (100 - c) * door.d;
  const top = (x: number) => (7 * (1 - x / 100)).toFixed(2);
  doorway.style.clipPath = `polygon(${l}% ${top(l)}%, ${r}% ${top(r)}%, ${r}% 100%, ${l}% 100%)`;
}
setDoor();
wipe("cabin", a[2]);
tl.fromTo(cabin, { scale: 3.1, xPercent: -54, yPercent: -46 }, { scale: 1, xPercent: 0, yPercent: 0, duration: 5.5, ease: "power2.inOut" }, a[2]);
tl.fromTo(door, { d: 0 }, { d: 1, duration: 4, ease: "power1.inOut", onUpdate: setDoor }, a[2] + 5.8);

// Hyacinth (3): rafts float past; a kingfisher beats across
wipe("hyacinth", a[3]);
pan(panOf("hyacinth"), 1, -1, a[3], e[3] + 3);
tl.fromTo(panOf("hyacinth"), { scale: 1.12 }, { scale: 1, duration: 4, ease: "power2.out" }, a[3]);
$$(".rp-clump").forEach((el) => {
  const k = parseFloat(el.dataset.speed || "1");
  tl.fromTo(el, { x: () => 0.3 * k * PW() }, { x: () => -0.7 * k * PW(), duration: e[3] + 3 - a[3] }, a[3]);
});
tl.fromTo("#kingfisher", { x: () => 1.05 * PW(), y: 0 }, { x: () => -0.25 * PH(), y: () => -0.12 * PH(), duration: 4.5, ease: "power1.in" }, a[3] + 4);
tl.fromTo("#hint-hy", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, a[3] + 3).to("#hint-hy", { autoAlpha: 0, duration: 1 }, e[3] - 1);

// The banks (4): a canoe slides along the water, leaving a wake
wipe("banks", a[4]);
pan(panOf("banks"), 1, -0.7, a[4], e[4] + 3);
const canoe = $("#canoe");
tl.fromTo(canoe, { x: () => 0.78 * PW() }, { x: () => 0.06 * PW(), duration: WEIGHT[4] + 1, ease: "sine.inOut" }, a[4] + 0.5);

// The port (5–6): a tug pushes past; the ship slides in and lies alongside
wipe("port", a[5]);
pan(panOf("port"), 1, -0.6, a[5], e[6] + 3);
tl.fromTo(".rp-tug", { x: () => 0.86 * PW() }, { x: () => 0.22 * PW(), duration: e[6] - a[5] }, a[5]);
const ship = $("#ship");
tl.fromTo(ship, { x: () => 1.02 * PW() }, { x: () => (PW() - ship.offsetWidth) / 2, duration: 8, ease: "power2.out" }, a[5] + 1);
tl.to(ship, { x: () => (PW() - ship.offsetWidth) / 2 - 0.05 * PW(), duration: e[6] - a[5] - 9 }, a[5] + 9);

// The nets (7–8): lean in towards the nets as a kite crosses, then step back into the warm afternoon and hold
wipe("nets", a[7]);
const netsPan = $("#nets-pan");
tl.fromTo(netsPan, { scale: 1, x: () => over(netsPan) * 0.4 }, { scale: 1.16, x: () => -over(netsPan) * 0.1, duration: WEIGHT[7], ease: "sine.inOut" }, a[7]);
tl.to(netsPan, { scale: 1, x: 0, duration: WEIGHT[8] + 2, ease: "sine.inOut" }, a[8]);
tl.fromTo("#warm", { opacity: 0 }, { opacity: 0.55, duration: WEIGHT[8] + 2 }, a[8]);
tl.fromTo("#kite", { x: () => 1.04 * PW(), y: 0 }, { x: () => -0.32 * PH(), y: () => 0.06 * PH(), duration: 13, ease: "none" }, a[7] + 1);
tl.set({}, {}, 100);

// ---------- per-frame: which scenes are live, which sentence is being read, the boat, the sound ----------
const voyageBoat = $("#voyage-boat"), vline = $("#voyage-line");
const stopsAt = [0, a[3], a[4], a[5], a[7]];
$$(".rd-voyage__stop").forEach((s, k) => (s.style.left = `${(stopsAt[k] / END) * 100}%`));
const stops = $$(".rd-voyage__stop");
const audio = createOnamAudio("/stories/guest-of-onam/audio/boat-rumble.m4a");
const audioT = (T: number) => {          // map the timeline onto the sound's 0–100 cues
  for (let i = 0; i < a.length; i++) if (T < e[i]) return STEPS[i].t + ((STEPS[i + 1]?.t ?? 100) - STEPS[i].t) * ((T - a[i]) / WEIGHT[i]);
  return 100;
};
const lift = gsap.quickTo(flow, "y", { duration: 0.6, ease: "power2.out" });
let T = 0, liftY = 0;
function sync() {
  T = tl.time();
  for (const [n, from, to, full] of RANGE) {
    const el = scene(n);
    el.style.visibility = T >= from && T <= to ? "visible" : "hidden";
    el.classList.toggle("is-full", T >= full);
  }
  // the sentence being read is full ink; the ones before it rest a shade softer
  let cur = 0;
  a.forEach((t, i) => { if (T >= t) cur = i; });
  sentences.forEach((s) => s.classList.toggle("is-past", parseInt(s.dataset.step!) < cur && T < END + 2));
  // if the text outgrows its column (phones, short laptops), slide it up so the newest line stays in view
  const shown = sentences.filter((s) => T >= a[parseInt(s.dataset.step!)] + 0.6);
  const last = shown[shown.length - 1];
  if (last) {
    const lw = $$(".rx-w", last).pop()!;
    const room = textCol.clientHeight - parseFloat(getComputedStyle(textCol).paddingBottom);
    const need = flow.offsetTop + lw.offsetTop + lw.offsetHeight - room;
    const y = -Math.max(0, need);
    if (Math.abs(y - liftY) > 1) { liftY = y; lift(y); }
  } else if (liftY !== 0) { liftY = 0; lift(0); }
  voyageBoat.style.transform = `translateX(${Math.min(1, T / END) * vline.offsetWidth}px) scaleX(-1) rotate(${Math.sin(performance.now() / 700) * 1.4}deg)`;
  stops.forEach((s, k) => s.classList.toggle("is-past", T >= stopsAt[k] - 0.01));
  audio.progress(audioT(T));
}
tl.eventCallback("onUpdate", sync);
sync();
const current = () => { let n = "city"; for (const [s, from, , full] of RANGE) if (T >= Math.min(full, from + 2)) n = s; return n; };

// ---------- hyacinth drifts away from the pointer ----------
const pointer = { x: -9999, y: -9999, live: false };
const clumps = $$(".rp-clump").map((el) => {
  const push = $(".rp-push", el);
  return { el, qx: gsap.quickTo(push, "x", { duration: 0.8, ease: "power3.out" }), qy: gsap.quickTo(push, "y", { duration: 0.8, ease: "power3.out" }) };
});
function repel() {
  const unit = PH() / 100;
  for (const c of clumps) {
    if (!pointer.live || current() !== "hyacinth") { c.qx(0); c.qy(0); continue; }
    const r = c.el.getBoundingClientRect();
    const rad = Math.max(r.width, r.height) * 0.8 + 8 * unit;
    const dx = r.left + r.width / 2 - pointer.x, dy = r.top + r.height / 2 - pointer.y, d = Math.hypot(dx, dy) || 1;
    if (d < rad) { const f = Math.pow(1 - d / rad, 1.4) * 22 * unit; c.qx((dx / d) * f); c.qy((dy / d) * f * 0.4); }
    else { c.qx(0); c.qy(0); }
  }
}

// ---------- the water: ambient ripples, the pointer, and the canoe's wake ----------
const canvas = $("#ripples") as unknown as HTMLCanvasElement;
const g = canvas.getContext("2d")!;
type Ripple = { x: number; y: number; r: number; max: number; asp: number; k: number };
let ripples: Ripple[] = [], cw = 0, ch = 0;
function size() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  cw = PW(); ch = PH();
  canvas.width = cw * dpr; canvas.height = ch * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
}
size();
new ResizeObserver(size).observe(panel);
const WATER = ["hyacinth", "banks", "port", "nets"];
let lastAmbient = 0, lastSpawn = 0, lastWake = 0, lastCanoeX = NaN;
gsap.ticker.add((time) => {
  const now = current(), wet = WATER.includes(now);
  if (wet && !reduce && time - lastAmbient > 1.8) {
    lastAmbient = time;
    ripples.push({ x: Math.random() * cw, y: ch * (0.72 + Math.random() * 0.2), r: 2, max: 18 + Math.random() * 20, asp: 0.3, k: 1 });
  }
  // the canoe's wake: arcs peeling off its stern and bow while it moves
  if (now === "banks") {
    const x = gsap.getProperty(canoe, "x") as number;
    if (!Number.isNaN(lastCanoeX) && Math.abs(x - lastCanoeX) > 0.4 && time - lastWake > 0.12) {
      lastWake = time;
      const w = canoe.offsetWidth, h = canoe.offsetHeight, y = canoe.offsetTop + h * 0.6;
      const dir = Math.sign(x - lastCanoeX);           // -1: heading left, so the stern is on the right
      const stern = x + (dir < 0 ? w * 0.92 : w * 0.08), bow = x + (dir < 0 ? w * 0.06 : w * 0.94);
      ripples.push({ x: stern, y, r: 3, max: w * 0.32, asp: 0.16, k: 1.4 });
      ripples.push({ x: bow, y: y + h * 0.02, r: 2, max: w * 0.12, asp: 0.22, k: 1 });
    }
    lastCanoeX = x;
  } else lastCanoeX = NaN;
  if (!ripples.length) return;
  g.clearRect(0, 0, cw, ch);
  ripples = ripples.filter((p) => p.r < p.max);
  for (const p of ripples) {
    p.r += (0.5 + p.max * 0.006) * p.k;
    const al = (1 - p.r / p.max) * 0.55;
    g.lineWidth = 1.3;
    for (const k of [1, 0.55]) {
      g.strokeStyle = `rgba(255,255,255,${al * k})`;
      g.beginPath(); g.ellipse(p.x, p.y, p.r * k, p.r * k * p.asp, 0, 0, Math.PI * 2); g.stroke();
    }
  }
});
panel.addEventListener("pointermove", (ev) => {
  const r = panel.getBoundingClientRect();
  pointer.x = ev.clientX; pointer.y = ev.clientY; pointer.live = true;
  repel();
  const y = ev.clientY - r.top, now = performance.now();
  if (WATER.includes(current()) && y > ch * 0.6 && now - lastSpawn > 80) { lastSpawn = now; ripples.push({ x: ev.clientX - r.left, y, r: 3, max: 30 + Math.random() * 22, asp: 0.3, k: 1 }); }
});
panel.addEventListener("pointerleave", () => { pointer.live = false; repel(); });

// ---------- sound + the opening buttons ----------
const soundBtn = $("#sound-toggle");
async function setSound(next?: boolean) {
  const on = await audio.toggle(next);
  soundBtn.setAttribute("aria-pressed", String(on));
  $(".onam-sound__label", soundBtn).textContent = on ? "Sound on" : "Sound off";
}
soundBtn.addEventListener("click", () => setSound());
const enter = () => lenis.scrollTo($("#fold1-head"), { duration: 2.2 });
$("#enter-sound").addEventListener("click", () => { setSound(true); enter(); });
$("#enter-quiet").addEventListener("click", enter);
addEventListener("load", () => ScrollTrigger.refresh());

// dev: __read.go(T) jumps to timeline position T (0–100); __read.at(i) to the middle of sentence i
if (import.meta.env.DEV) (window as any).__read = {
  tl, lenis, a, e, get T() { return T; }, get scene() { return current(); },
  go(t: number) { const range = fold.offsetHeight - innerHeight; lenis.scrollTo(fold.offsetTop + (t / 100) * range, { immediate: true, force: true }); ScrollTrigger.update(); return t; },
  at(i: number) { return this.go(a[i] + WEIGHT[i] * 0.75); },
};
