// Option 2 — gouache dioramas in motion. Each stop is a small floating world; as the paragraph changes,
// the next one rises into place and the last floats away. On each block, boats sail along the water edge,
// birds cross, rafts drift, cloud shadows pass, and the water answers the pointer. At the end, all six
// stops line up as one trail and the boat sails through them.
import { initRead, gsap, $, $$, reduce } from "./onam-read-core";

const A = "/stories/guest-of-onam/s01";
const R = initRead({
  enter(el, prev) {
    const tl = gsap.timeline();
    tl.set(el, { autoAlpha: 1 });
    const tile = $(".dz-tile", el);
    if (tile) tl.fromTo(tile, { yPercent: 16, rotationX: 18, scale: 0.9, autoAlpha: 0 }, { yPercent: 0, rotationX: 0, scale: 1, autoAlpha: 1, duration: reduce ? 0.01 : 1.35, ease: "power3.out" }, 0);
    else tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9 }, 0);
    if (prev) {
      const pt = $(".dz-tile", prev);
      if (pt) tl.to(pt, { yPercent: -12, scale: 0.94, autoAlpha: 0, duration: 0.8, ease: "power2.in" }, 0);
      else tl.to(prev, { autoAlpha: 0, duration: 0.6 }, 0);
    }
    if (el.dataset.scene === "arrive") revealTrail();
    return tl;
  },
});
const panel = R.panel;

// ---------- life on each block (positions in % of the square tile; the water runs along the front-left edge) ----------
type Sprite = { src: string; w: number; from: [number, number]; to: [number, number]; t?: [number, number]; flip?: boolean; bob?: boolean; wake?: boolean };
const LIFE: Record<string, Sprite[]> = {
  city: [
    { src: "s01_boat_water-metro-side", w: 13, from: [31, 51], to: [29, 50], bob: true },
    { src: "s01_bird_kite-flying_01", w: 9, from: [18, 9], to: [78, 5] },
  ],
  cabin: [
    { src: "s01_boat_water-metro-side", w: 15, from: [57, 62], to: [19, 40], bob: true, wake: true },
    { src: "s01_bird_kite-flying_02", w: 8, from: [16, 12], to: [70, 4] },
  ],
  hyacinth: [
    { src: "s01_river_hyacinth-clump_01", w: 12, from: [44, 56], to: [34, 50], bob: true },
    { src: "s01_river_hyacinth-clump_03", w: 10, from: [27, 45], to: [18, 40], bob: true },
    { src: "s01_river_hyacinth-clump_02", w: 8, from: [55, 61], to: [47, 57], bob: true },
    { src: "s01_bird_kingfisher-flying", w: 7, from: [92, 30], to: [8, 22], t: [0.42, 0.68], flip: true },
  ],
  banks: [
    { src: "s01_river_canoe", w: 13, from: [56, 60], to: [21, 41], bob: true, wake: true },
  ],
  port: [
    { src: "s01_port_tugboat", w: 9, from: [57, 61], to: [27, 44], bob: true, wake: true },
    { src: "s01_bird_kite-flying_01", w: 9, from: [12, 8], to: [84, 4], t: [0.05, 0.7] },
  ],
  nets: [
    { src: "s01_bird_kite-flying_02", w: 9, from: [86, 8], to: [16, 14], flip: true },
  ],
};
const live: Record<string, { el: HTMLImageElement; s: Sprite }[]> = {};
for (const [scene, list] of Object.entries(LIFE)) {
  const layer = $(`[data-scene="${scene}"] .dz-life`, panel);
  if (!layer) continue;
  live[scene] = list.map((s) => {
    const el = document.createElement("img");
    el.src = `${A}/${s.src}.webp`; el.alt = ""; el.className = "dz-sprite" + (s.bob ? " is-bob" : "");
    el.style.width = `${s.w}%`; el.style.left = `${s.from[0]}%`; el.style.top = `${s.from[1]}%`;
    if (s.flip) el.style.scale = "-1 1";
    layer.appendChild(el);
    return { el, s };
  });
  R.scrub(scene, (tl) => {
    const float = $(`[data-scene="${scene}"] .dz-float`, panel);
    tl.fromTo(float, { scale: 1, rotation: -0.8 }, { scale: 1.05, rotation: 0.8, duration: 1 }, 0);
    for (const { el, s } of live[scene]) {
      const [a, b] = s.t ?? [0, 1];
      tl.fromTo(el, { left: `${s.from[0]}%`, top: `${s.from[1]}%` }, { left: `${s.to[0]}%`, top: `${s.to[1]}%`, duration: b - a }, a);
    }
  });
}
// the last beat: the trail of all six stops, the boat sailing through
const route = $("#route") as unknown as SVGPathElement, trailBoat = $("#trail-boat");
const minis = $$(".dz-mini");
function revealTrail() {
  gsap.fromTo(minis, { autoAlpha: 0, yPercent: 30, scale: 0.85 }, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.9, stagger: 0.12, ease: "back.out(1.4)" });
}
const len = route.getTotalLength();
const boatAt = { k: 0 };
function placeBoat() {
  const p = route.getPointAtLength(boatAt.k * len), q = route.getPointAtLength(Math.min(len, boatAt.k * len + 1));
  trailBoat.style.left = `${p.x}%`; trailBoat.style.top = `${p.y}%`;
  trailBoat.style.scale = q.x >= p.x ? "-1 1" : "1 1";      // face the way it is going
}
placeBoat();
R.scrub("arrive", (tl) => { tl.fromTo(boatAt, { k: 0 }, { k: 1, duration: 0.85, onUpdate: placeBoat }, 0.05); });

// ---------- the water: ripples on each block's front-left water, wakes behind boats, the pointer ----------
const WATER: [number, number][] = [[8, 40], [50, 64], [64, 56], [22, 32]];
const canvas = $("#ripples") as unknown as HTMLCanvasElement;
const g = canvas.getContext("2d")!;
type Ripple = { x: number; y: number; r: number; max: number };
let ripples: Ripple[] = [], cw = 0, ch = 0;
function size() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  cw = panel.clientWidth; ch = panel.clientHeight;
  canvas.width = cw * dpr; canvas.height = ch * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
}
size();
new ResizeObserver(size).observe(panel);
function tileRect() {
  const el = $(`[data-scene="${R.scene}"] .dz-float`, panel);
  if (!el) return null;
  const r = el.getBoundingClientRect(), p = panel.getBoundingClientRect();
  return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height };
}
const toPanel = (t: { x: number; y: number; w: number; h: number }, px: number, py: number) => ({ x: t.x + (px / 100) * t.w, y: t.y + (py / 100) * t.h });
function inWater(t: { x: number; y: number; w: number; h: number }, x: number, y: number) {
  const pts = WATER.map(([a, b]) => toPanel(t, a, b));
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i], b = pts[j];
    if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}
let lastAmbient = 0, lastWake = 0, lastPointer = 0;
gsap.ticker.add((time) => {
  const t = R.scene in LIFE ? tileRect() : null;
  if (t && !reduce) {
    if (time - lastAmbient > 1.4) {                       // a ripple somewhere on the water
      lastAmbient = time;
      const u = Math.random(), v = Math.random();
      const [p0, p1, p2, p3] = WATER;
      const px = (1 - v) * ((1 - u) * p0[0] + u * p1[0]) + v * ((1 - u) * p3[0] + u * p2[0]);
      const py = (1 - v) * ((1 - u) * p0[1] + u * p1[1]) + v * ((1 - u) * p3[1] + u * p2[1]);
      const q = toPanel(t, px, py); ripples.push({ ...q, r: 1, max: t.w * (0.025 + Math.random() * 0.03) });
    }
    if (time - lastWake > 0.45) {                         // wakes behind moving boats
      lastWake = time;
      for (const { el, s } of live[R.scene] ?? []) {
        if (!s.wake) continue;
        const q = toPanel(t, parseFloat(el.style.left), parseFloat(el.style.top));
        ripples.push({ x: q.x + t.w * 0.03, y: q.y - t.h * 0.004, r: 1, max: t.w * 0.04 });
      }
    }
  }
  if (!ripples.length) return;
  g.clearRect(0, 0, cw, ch);
  ripples = ripples.filter((p) => p.r < p.max);
  for (const p of ripples) {
    p.r += 0.35 + p.max * 0.012;
    const a = (1 - p.r / p.max) * 0.6;
    g.lineWidth = 1.1;
    for (const k of [1, 0.55]) {
      g.strokeStyle = `rgba(255,255,255,${a * k})`;
      g.beginPath(); g.ellipse(p.x, p.y, p.r * k, p.r * k * 0.5, -0.5, 0, Math.PI * 2); g.stroke();
    }
  }
});

// ---------- the port: touch the ship and its containers pop out as wrapped sweets ----------
const SHIP = { x0: 52, x1: 88, y0: 20, y1: 48 };        // where the ship and its stacks sit on the port block
let lastCandy = 0;
function candy(clientX: number, clientY: number, force = false) {
  if (R.scene !== "port") return;
  const layer = $(`[data-scene="port"] .dz-life`, panel), f = $(`[data-scene="port"] .dz-float`, panel);
  const r = f.getBoundingClientRect();
  const px = ((clientX - r.left) / r.width) * 100, py = ((clientY - r.top) / r.height) * 100;
  if (px < SHIP.x0 || px > SHIP.x1 || py < SHIP.y0 || py > SHIP.y1) return;
  const now = performance.now();
  if (!force && now - lastCandy < 140) return;
  lastCandy = now;
  const c = document.createElement("img");
  c.src = `${A}/s01_port_candy_0${1 + Math.floor(Math.random() * 5)}.webp`; c.className = "dz-candy"; c.alt = "";
  c.style.left = `${px}%`; c.style.top = `${py}%`;
  layer.appendChild(c);
  gsap.timeline({ onComplete: () => c.remove() })
    .fromTo(c, { scale: 0.2, rotation: -20, y: 0 }, { scale: 1.15, rotation: 10 + Math.random() * 20, y: () => -r.height * (0.08 + Math.random() * 0.06), duration: 0.55, ease: "back.out(2)" })
    .to(c, { y: () => -r.height * 0.02, rotation: "+=25", autoAlpha: 0, duration: 1.1, ease: "power1.in" }, 0.9);
}

// ---------- pointer ----------
panel.addEventListener("pointermove", (e) => {
  const t = tileRect(), p = panel.getBoundingClientRect();
  const x = e.clientX - p.left, y = e.clientY - p.top, now = performance.now();
  if (t && R.scene in LIFE && inWater(t, x, y) && now - lastPointer > 90) { lastPointer = now; ripples.push({ x, y, r: 2, max: t.w * (0.05 + Math.random() * 0.03) }); }
  if (e.pointerType === "mouse") candy(e.clientX, e.clientY);
});
panel.addEventListener("click", (e) => candy(e.clientX, e.clientY, true));
