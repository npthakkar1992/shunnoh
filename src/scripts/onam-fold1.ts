// The Guest of Onam — Fold 1 "Arriving by water": scroll choreography + interactions.
// One timeline, 0–100, scrubbed by scroll through #fold1. Times below are in those units.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createOnamAudio } from "./onam-audio";

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const fold = $("#fold1");
const stage = $("#stage1");

// ---------- Smooth scroll ----------
const lenis = new Lenis({ lerp: reduce ? 1 : 0.09 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// ---------- Timeline ----------
const tl = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: { trigger: fold, start: "top top", end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true },
});

// Painted backdrops over-cover the stage; panning them sideways is the voyage.
const over = (pan: HTMLElement) => Math.max(0, (pan.offsetWidth - stage.clientWidth) / 2) * 0.9;
function pan(id: string, t0: number, t1: number, from = 1, to = -1) {
  const el = $(`${id} .pan`);
  tl.fromTo(el, { x: () => over(el) * from }, { x: () => over(el) * to, duration: t1 - t0 }, t0);
}
const wipe = (id: string, t: number) => tl.fromTo(id, { "--w": 0 }, { "--w": 1, duration: 3 }, t);
const drift = (sel: string, from: gsap.TweenVars, to: gsap.TweenVars, t0: number, t1: number) =>
  tl.fromTo(sel, from, { ...to, duration: t1 - t0 }, t0);

// 1a. City (0–14)
pan("#sc-city", 0, 14, 0.9, -0.5);
drift(".walker--1", { x: "-45vh" }, { x: "78vw" }, 0, 13.5);
drift(".walker--2", { x: "104vw" }, { x: "18vw" }, 1, 14);
drift(".walker--3", { x: "-70vh" }, { x: "40vw" }, 3.5, 14);
drift(".walker--4", { x: "125vw" }, { x: "52vw" }, 5, 14);
drift(".auto", { x: "112vw" }, { x: "-70vh" }, 5.5, 13);
tl.to("#sc-city", { opacity: 0, duration: 2 }, 12);
tl.to("#sc-city .pan", { scale: 1.35, duration: 3, ease: "power1.in" }, 11);

// 1b. Cabin (12–26.5): we step back through the doorway, and the doors slide shut
const cabin = $("#cabin-box");
const doorway = $("#doorway");
const door = { d: 0 };
function setDoor() {
  const c = 48, l = c * door.d, r = 100 - (100 - c) * door.d;
  const top = (x: number) => (7 * (1 - x / 100)).toFixed(2);
  doorway.style.clipPath = `polygon(${l}% ${top(l)}%, ${r}% ${top(r)}%, ${r}% 100%, ${l}% 100%)`;
}
setDoor();
tl.fromTo("#sc-cabin", { opacity: 0 }, { opacity: 1, duration: 2 }, 12);
tl.fromTo(cabin, { scale: 3.2, xPercent: -56, yPercent: -48 }, { scale: 1, xPercent: 0, yPercent: 0, duration: 5.5, ease: "power2.inOut" }, 13.5);
tl.to(door, { d: 1, duration: 3.1, ease: "power1.inOut", onUpdate: setDoor }, 15.5);
tl.to(cabin, { scale: 5, xPercent: 122, yPercent: -22, duration: 5, ease: "power2.in" }, 21.5);

// 2. Hyacinth (24–46)
tl.fromTo("#sc-hy", { opacity: 0 }, { opacity: 1, duration: 2.5 }, 24);
tl.fromTo("#sc-hy .pan", { scale: 1.22 }, { scale: 1, duration: 4.5, ease: "power2.out" }, 24);
pan("#sc-hy", 24, 46);
$$("#clumps .clump").forEach((el) => {
  const k = parseFloat(el.dataset.speed || "1");
  tl.fromTo(el, { x: `${26 * k}vw` }, { x: `${-62 * k}vw`, duration: 22 }, 24);
});
drift(".kingfisher", { x: "108vw", y: "0vh" }, { x: "-22vh", y: "-14vh", ease: "power1.in" }, 36.5, 40.5);

// 3. Trees (43–62)
wipe("#sc-trees", 43);
pan("#sc-trees", 43, 62, 1, -0.7);
drift(".canoe", { x: "62vw" }, { x: "6vw" }, 44, 61);

// 4. Port (59–81)
wipe("#sc-port", 59);
pan("#sc-port", 59, 81);
drift("#sc-port .kite", { x: "-26vh" }, { x: "104vw" }, 62.5, 77);
tl.fromTo("#sc-port .kite", { y: "0vh" }, { y: "7vh", duration: 7, ease: "sine.inOut" }, 62.5).to("#sc-port .kite", { y: "-3vh", duration: 7.5, ease: "sine.inOut" }, 69.5);
drift(".tug", { x: "84vw" }, { x: "30vw" }, 60, 80);
drift("#ship", { x: "100vw" }, { x: "-128vh" }, 60, 81);

// 5a. Nets, close (78–95): the net dips, and rises nearly empty
wipe("#sc-nets", 78);
pan("#sc-nets", 78, 95, 0.5, -0.5);
drift(".kite--2", { x: "102vw", y: "0vh" }, { x: "-24vh", y: "5vh" }, 80, 93);
tl.fromTo("#rig-arm", { rotation: -7 }, { rotation: 16, duration: 5, ease: "sine.inOut" }, 83)
  .to("#rig-arm", { rotation: -3, duration: 4, ease: "sine.inOut" }, 88.2);
tl.fromTo(".rig__man", { x: "0%" }, { x: "60%", duration: 5, ease: "sine.inOut" }, 83).to(".rig__man", { x: "10%", duration: 4, ease: "sine.inOut" }, 88.2);

// 5b. Arrived (92–100)
wipe("#sc-arrive", 92);
pan("#sc-arrive", 92, 100, 0.6, -0.2);
tl.fromTo("#sc-arrive .pan", { scale: 1.07 }, { scale: 1, duration: 8, ease: "power1.out" }, 92);

// Captions
$$(".cap").forEach((cap) => {
  const a = parseFloat(cap.dataset.in!), b = parseFloat(cap.dataset.out!);
  tl.fromTo(cap, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: "power2.out" }, a);
  if (b <= 100) tl.to(cap, { autoAlpha: 0, y: -14, duration: 1, ease: "power2.in" }, b - 1);
});
tl.set({}, {}, 100);

// ---------- Per-frame sync: which scenes are live, the boat, the sound ----------
const scenes: [HTMLElement, number, number, number?][] = [
  [$("#sc-city"), 0, 14], [$("#sc-cabin"), 12, 26.5], [$("#sc-hy"), 24, 46],
  [$("#sc-trees"), 43, 62, 46], [$("#sc-port"), 59, 81, 62], [$("#sc-nets"), 78, 95, 81], [$("#sc-arrive"), 92, 101, 95],
];
const boat = $("#voyage-boat");
const line = $(".voyage__line");
const audio = createOnamAudio("/stories/guest-of-onam/audio/boat-rumble.m4a");
let T = 0;

function sync() {
  T = tl.time();
  for (const [el, a, b, full] of scenes) {
    el.style.visibility = T >= a && T <= b ? "visible" : "hidden";
    if (full !== undefined) el.classList.toggle("is-full", T >= full);
  }
  boat.style.transform = `translateX(${(T / 100) * line.offsetWidth}px) scaleX(-1) rotate(${Math.sin(T * 1.7) * 1.6}deg)`;
  audio.progress(T);
  if (T > 24 && T < 46) repel();
}
tl.eventCallback("onUpdate", sync);
sync();

// ---------- Interaction: hyacinth drifts away from the pointer ----------
const pointer = { x: -9999, y: -9999, live: false };
const clumps = $$("#clumps .clump").map((el) => {
  const push = $(".push", el);
  return { el, qx: gsap.quickTo(push, "x", { duration: 0.8, ease: "power3.out" }), qy: gsap.quickTo(push, "y", { duration: 0.8, ease: "power3.out" }) };
});
function repel() {
  const unit = stage.clientHeight / 100;
  for (const c of clumps) {
    if (!pointer.live) { c.qx(0); c.qy(0); continue; }
    const r = c.el.getBoundingClientRect();
    const R = Math.max(r.width, r.height) * 0.8 + 8 * unit;
    const dx = r.left + r.width / 2 - pointer.x, dy = r.top + r.height / 2 - pointer.y, d = Math.hypot(dx, dy) || 1;
    if (d < R) { const f = Math.pow(1 - d / R, 1.4) * 22 * unit; c.qx((dx / d) * f); c.qy((dy / d) * f * 0.4); }
    else { c.qx(0); c.qy(0); }
  }
}

// ---------- Interaction: containers turn to candy ----------
$$(".ctr").forEach((b) => {
  let out: number | undefined;
  b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { clearTimeout(out); b.classList.add("is-candy"); } });
  b.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") out = window.setTimeout(() => b.classList.remove("is-candy"), 900); });
  b.addEventListener("click", () => { if (!matchMedia("(hover: hover)").matches) b.classList.toggle("is-candy"); });
});

// ---------- Interaction: ripples on the water ----------
const canvas = $("#ripples") as unknown as HTMLCanvasElement;
const g = canvas.getContext("2d")!;
type Ripple = { x: number; y: number; r: number; max: number };
let ripples: Ripple[] = [];
let lastSpawn = 0, lastAmbient = 0, cw = 0, ch = 0;
function sizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  cw = stage.clientWidth; ch = stage.clientHeight;
  canvas.width = cw * dpr; canvas.height = ch * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
}
sizeCanvas();
addEventListener("resize", sizeCanvas);
const onWater = () => T >= 26.5 && !(T > 59 && T < 62);
gsap.ticker.add((time) => {
  if (!ripples.length && !onWater()) return;
  if (onWater() && !reduce && time - lastAmbient > 1.8) {
    lastAmbient = time;
    ripples.push({ x: Math.random() * cw, y: ch * (0.7 + Math.random() * 0.22), r: 2, max: 22 + Math.random() * 24 });
  }
  g.clearRect(0, 0, cw, ch);
  ripples = ripples.filter((p) => p.r < p.max);
  for (const p of ripples) {
    p.r += 0.55 + p.max * 0.006;
    const a = (1 - p.r / p.max) * 0.55;
    g.lineWidth = 1.4;
    for (const k of [1, 0.55]) {
      g.strokeStyle = `rgba(255,255,255,${a * k})`;
      g.beginPath(); g.ellipse(p.x, p.y, p.r * k, p.r * k * 0.3, 0, 0, Math.PI * 2); g.stroke();
    }
  }
});
stage.addEventListener("pointermove", (e) => {
  const r = stage.getBoundingClientRect();
  pointer.x = e.clientX; pointer.y = e.clientY; pointer.live = true;
  if (T > 24 && T < 46) repel();
  const y = e.clientY - r.top, now = performance.now();
  if (onWater() && y > ch * 0.56 && now - lastSpawn > 80) {
    lastSpawn = now;
    ripples.push({ x: e.clientX - r.left, y, r: 3, max: 34 + Math.random() * 26 });
  }
});
stage.addEventListener("pointerleave", () => { pointer.live = false; repel(); });

// ---------- Sound ----------
const soundBtn = $("#sound-toggle");
async function setSound(next?: boolean) {
  const on = await audio.toggle(next);
  soundBtn.setAttribute("aria-pressed", String(on));
  $(".onam-sound__label", soundBtn).textContent = on ? "Sound on" : "Sound off";
}
soundBtn.addEventListener("click", () => setSound());
const enter = () => lenis.scrollTo(fold, { duration: 2.4, offset: stage.clientHeight * 0.5 });
$("#enter-sound").addEventListener("click", () => { setSound(true); enter(); });
$("#enter-quiet").addEventListener("click", enter);

addEventListener("load", () => ScrollTrigger.refresh());

// Dev handle: __onam.go(40) jumps to timeline position 40 (0–100).
if (import.meta.env.DEV) {
  (window as any).__onam = {
    tl, lenis,
    go(t: number) {
      const range = fold.offsetHeight - window.innerHeight;
      lenis.scrollTo(fold.offsetTop + (t / 100) * range, { immediate: true, force: true });
      ScrollTrigger.update();
      return t;
    },
  };
}
