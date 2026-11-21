// Option 1 — the painted gouache scenes, choreographed to the paragraphs.
import { initRead, gsap, $, $$, reduce } from "./onam-read-core";

const R = initRead();
const panel = R.panel;
const PW = () => panel.clientWidth, PH = () => panel.clientHeight;
const panOf = (name: string) => $(`[data-scene="${name}"] .rp-pan`, panel);
// how far a painting can slide before its edge shows
const over = (el: HTMLElement) => Math.max(0, (el.offsetWidth - PW()) / 2) * 0.92;
const pan = (tl: gsap.core.Timeline, el: HTMLElement, from: number, to: number, t0 = 0, t1 = 1) =>
  tl.fromTo(el, { x: () => over(el) * from }, { x: () => over(el) * to, duration: t1 - t0 }, t0);

// Kochi: drift along the jetty, clouds crossing, the garland swaying overhead
R.scrub("city", (tl) => {
  const p = panOf("city");
  pan(tl, p, 0.9, -0.7);
  tl.fromTo(p, { scale: 1.07 }, { scale: 1, duration: 1 }, 0);
  tl.fromTo(".rp-cloud--1", { x: () => -0.5 * PW() }, { x: () => 0.9 * PW(), duration: 1 }, 0);
  tl.fromTo(".rp-cloud--2", { x: () => 0.2 * PW() }, { x: () => 1.1 * PW(), duration: 1 }, 0);
});

// The water metro: we step back from the doorway, then the doors slide shut on the festival
const cabin = $("#cabin-box"), doorway = $("#doorway");
const door = { d: 0 };
function setDoor() {
  const c = 48, l = c * door.d, r = 100 - (100 - c) * door.d;
  const top = (x: number) => (7 * (1 - x / 100)).toFixed(2);
  doorway.style.clipPath = `polygon(${l}% ${top(l)}%, ${r}% ${top(r)}%, ${r}% 100%, ${l}% 100%)`;
}
setDoor();
R.scrub("cabin", (tl) => {
  tl.fromTo(cabin, { scale: 3.1, xPercent: -54, yPercent: -46 }, { scale: 1, xPercent: 0, yPercent: 0, duration: 0.42, ease: "power2.inOut" }, 0.02);
  tl.fromTo(door, { d: 0 }, { d: 1, duration: 0.3, ease: "power1.inOut", onUpdate: setDoor }, 0.46);
});

// Hyacinth: rafts float past at different speeds; a kingfisher darts across
R.scrub("hyacinth", (tl) => {
  pan(tl, panOf("hyacinth"), 1, -1);
  tl.fromTo(panOf("hyacinth"), { scale: 1.12 }, { scale: 1, duration: 0.35, ease: "power2.out" }, 0);
  $$(".rp-clump").forEach((el) => {
    const k = parseFloat(el.dataset.speed || "1");
    tl.fromTo(el, { x: () => 0.3 * k * PW() }, { x: () => -0.7 * k * PW(), duration: 1 }, 0);
  });
  tl.fromTo(".rp-kingfisher", { x: () => 1.08 * PW(), y: 0 }, { x: () => -0.2 * PH(), y: () => -0.14 * PH(), duration: 0.24, ease: "power1.in" }, 0.42);
});

// The banks: trees leaning over their reflections, a canoe crossing
R.scrub("banks", (tl) => {
  pan(tl, panOf("banks"), 1, -0.7);
  tl.fromTo(".rp-canoe", { x: () => 0.75 * PW() }, { x: () => 0.04 * PW(), duration: 1 }, 0);
});

// The port: a kite circling, a tug pushing, then a ship slides in and holds still so you can touch it
R.scrub("port", (tl) => {
  pan(tl, panOf("port"), 1, -0.6);
  tl.fromTo(".rp-kite:not(.rp-kite--2)", { x: () => -0.3 * PH() }, { x: () => 1.05 * PW(), duration: 0.6 }, 0.05);
  tl.fromTo(".rp-kite:not(.rp-kite--2)", { y: 0 }, { y: () => 0.07 * PH(), duration: 0.3, ease: "sine.inOut" }, 0.05)
    .to(".rp-kite:not(.rp-kite--2)", { y: () => -0.03 * PH(), duration: 0.3, ease: "sine.inOut" }, 0.35);
  tl.fromTo(".rp-tug", { x: () => 0.86 * PW() }, { x: () => 0.24 * PW(), duration: 1 }, 0);
  const ship = $("#ship");
  tl.fromTo(ship, { x: () => 1.02 * PW() }, { x: () => (PW() - ship.offsetWidth) / 2, duration: 0.55, ease: "power2.out" }, 0.08);
});

// The nets: the great net dips into the water and rises again
R.scrub("nets", (tl) => {
  pan(tl, panOf("nets"), 0.5, -0.5);
  tl.fromTo(".rp-kite--2", { x: () => 1.02 * PW(), y: 0 }, { x: () => -0.25 * PH(), y: () => 0.05 * PH(), duration: 0.9 }, 0.05);
  tl.fromTo("#rig-arm", { rotation: -7 }, { rotation: 16, duration: 0.38, ease: "sine.inOut" }, 0.12)
    .to("#rig-arm", { rotation: -3, duration: 0.36, ease: "sine.inOut" }, 0.56);
  tl.fromTo(".rp-man", { x: "0%" }, { x: "60%", duration: 0.38, ease: "sine.inOut" }, 0.12).to(".rp-man", { x: "10%", duration: 0.36, ease: "sine.inOut" }, 0.56);
});

// Arrived: the nets in clear afternoon light, settling
R.scrub("arrive", (tl) => {
  const p = panOf("arrive");
  pan(tl, p, 0.6, -0.2);
  tl.fromTo(p, { scale: 1.08 }, { scale: 1, duration: 1, ease: "power1.out" }, 0);
});

// ---------- hyacinth drifts away from the pointer ----------
const pointer = { x: -9999, y: -9999, live: false };
const clumps = $$(".rp-clump").map((el) => {
  const push = $(".rp-push", el);
  return { el, qx: gsap.quickTo(push, "x", { duration: 0.8, ease: "power3.out" }), qy: gsap.quickTo(push, "y", { duration: 0.8, ease: "power3.out" }) };
});
function repel() {
  const unit = PH() / 100;
  for (const c of clumps) {
    if (!pointer.live || R.scene !== "hyacinth") { c.qx(0); c.qy(0); continue; }
    const r = c.el.getBoundingClientRect();
    const rad = Math.max(r.width, r.height) * 0.8 + 8 * unit;
    const dx = r.left + r.width / 2 - pointer.x, dy = r.top + r.height / 2 - pointer.y, d = Math.hypot(dx, dy) || 1;
    if (d < rad) { const f = Math.pow(1 - d / rad, 1.4) * 22 * unit; c.qx((dx / d) * f); c.qy((dy / d) * f * 0.4); }
    else { c.qx(0); c.qy(0); }
  }
}

// ---------- containers turn to candy ----------
$$(".ctr").forEach((b) => {
  let out: number | undefined;
  b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { clearTimeout(out); b.classList.add("is-candy"); } });
  b.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") out = window.setTimeout(() => b.classList.remove("is-candy"), 900); });
  b.addEventListener("click", () => { if (!matchMedia("(hover: hover)").matches) b.classList.toggle("is-candy"); });
});

// ---------- ripples on the water ----------
const canvas = $("#ripples") as unknown as HTMLCanvasElement;
const g = canvas.getContext("2d")!;
type Ripple = { x: number; y: number; r: number; max: number };
let ripples: Ripple[] = [];
let lastSpawn = 0, lastAmbient = 0, cw = 0, ch = 0;
function size() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  cw = PW(); ch = PH();
  canvas.width = cw * dpr; canvas.height = ch * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
}
size();
new ResizeObserver(size).observe(panel);
const onWater = () => ["hyacinth", "banks", "port", "nets", "arrive"].includes(R.scene);
gsap.ticker.add((time) => {
  if (!ripples.length && !onWater()) return;
  if (onWater() && !reduce && time - lastAmbient > 1.8) {
    lastAmbient = time;
    ripples.push({ x: Math.random() * cw, y: ch * (0.72 + Math.random() * 0.22), r: 2, max: 18 + Math.random() * 20 });
  }
  g.clearRect(0, 0, cw, ch);
  ripples = ripples.filter((p) => p.r < p.max);
  for (const p of ripples) {
    p.r += 0.5 + p.max * 0.006;
    const a = (1 - p.r / p.max) * 0.55;
    g.lineWidth = 1.3;
    for (const k of [1, 0.55]) {
      g.strokeStyle = `rgba(255,255,255,${a * k})`;
      g.beginPath(); g.ellipse(p.x, p.y, p.r * k, p.r * k * 0.3, 0, 0, Math.PI * 2); g.stroke();
    }
  }
});
panel.addEventListener("pointermove", (e) => {
  const r = panel.getBoundingClientRect();
  pointer.x = e.clientX; pointer.y = e.clientY; pointer.live = true;
  repel();
  const y = e.clientY - r.top, now = performance.now();
  if (onWater() && y > ch * 0.58 && now - lastSpawn > 80) { lastSpawn = now; ripples.push({ x: e.clientX - r.left, y, r: 3, max: 30 + Math.random() * 22 }); }
});
panel.addEventListener("pointerleave", () => { pointer.live = false; repel(); });
