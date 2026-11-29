// The Guest of Onam — sections 02–10 in the read-first layout. One engine for all of them, driven by
// onam-sections-data.ts. Each section pins; one timeline is scrubbed by scroll: the passage builds up word by
// word on the left and stays, the paintings change with the beats, and the small things in them move.
// (Smooth scrolling and ScrollTrigger updates come from the Fold 1 script on the same page.)
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SECTIONS, type Life, type Section } from "./onam-sections-data";

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
const HOLD = 0.14;                                   // share of each section kept at the end to finish reading

function img(src: string, cls = "") { const i = document.createElement("img"); i.src = src; i.alt = ""; i.decoding = "async"; i.className = cls; return i; }
function div(cls: string) { const d = document.createElement("div"); d.className = cls; return d; }

// ---------- sound: the trip's own recordings, one under each painting ----------
// Levels (RMS dBFS) measured when the clips were cut; each is brought towards the same loudness.
const CLIP_DB: Record<string, number> = {
  "s02-night-lane": -18.2, "s02-nets-dawn": -44.1, "s03-jew-town": -24.8, "s04-fields": -18.7, "s04-village": -19.1, "s04-dawn": -36.1,
  "s05-procession": -20.7, "s05-temple-night": -21.7, "s05-courtyard": -21.0, "s05-kitchen": -21.1, "s06-procession": -19.9,
  "s07-ducks": -42.1, "s07-open": -48.6, "s08-field": -50.9, "s08-sunrise": -19.7, "s08-morning": -17.7,
  "s09-boat-song": -29.6, "s09-welcome": -19.0, "s09-sadya": -22.0, "s10-race": -23.1, "s10-prayer": -22.3, "s10-culture": -21.0,
};
const sound = (() => {
  let ctx: AudioContext | null = null, on = false;
  const clips = new Map<string, { el: HTMLAudioElement; gain: GainNode }>();
  let want: string | null = null;
  function clip(name: string) {
    let c = clips.get(name);
    if (!c && ctx) {
      const el = new Audio(`/stories/guest-of-onam/audio/${name}.m4a`); el.loop = true; el.preload = "auto"; el.crossOrigin = "anonymous";
      const gain = ctx.createGain(); gain.gain.value = 0;
      ctx.createMediaElementSource(el).connect(gain).connect(ctx.destination);
      c = { el, gain }; clips.set(name, c);
    }
    return c;
  }
  const level = (name: string) => Math.min(3.5, Math.pow(10, (-24 - (CLIP_DB[name] ?? -24)) / 20)) * 0.8;
  function apply() {
    if (!ctx) return;
    if (on && want) clip(want);
    for (const [name, c] of clips) {
      const target = on && name === want ? level(name) : 0;
      c.gain.gain.setTargetAtTime(target, ctx.currentTime, 0.5);
      if (target > 0 && c.el.paused) c.el.play().catch(() => {});
      if (target === 0 && !c.el.paused) setTimeout(() => { if (!(on && name === want)) c.el.pause(); }, 2500);
    }
  }
  addEventListener("onam-sound", (e) => {
    on = (e as CustomEvent).detail;
    if (on && !ctx) ctx = new AudioContext();
    if (on) ctx!.resume();
    apply();
  });
  return {
    /** the recording that should be playing now (null: none) */
    set(name: string | null) { if (name === want) return; want = name; if (on && name) clip(name); apply(); },
  };
})();
const owners = new Map<string, string | null>();       // section id → the clip it wants while on screen

for (const data of SECTIONS) {
  const root = document.getElementById(data.id);
  if (root) build(root, data);
}
// whichever section fills the middle of the screen chooses the sound
gsap.ticker.add(() => {
  let pick: string | null = null;
  for (const data of SECTIONS) {
    const r = document.getElementById(data.id)?.getBoundingClientRect();
    if (r && r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.5) pick = owners.get(data.id) ?? null;
  }
  sound.set(pick);
});

function build(root: HTMLElement, data: Section) {
  const panel = $(".rs-panel", root), flow = $(".rx-flow", root), textCol = $(".rx-text", root);
  const PW = () => panel.clientWidth, PH = () => panel.clientHeight;
  const sentences = $$(".rx-s", flow);
  const W = sentences.map((s) => parseFloat(s.dataset.w || "8"));
  const a: number[] = [], e: number[] = [];
  W.reduce((t, w, i) => { a[i] = t; e[i] = t + w; return t + w; }, 0);
  const END = e[e.length - 1], TOTAL = END / (1 - HOLD);

  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true } });

  // ---------- the words ----------
  gsap.set($$(".rx-w", flow), { autoAlpha: 0, y: 7, filter: "blur(4px)" });
  sentences.forEach((s, i) => {
    const w = $$(".rx-w", s), t0 = a[i] + 0.4, span = W[i] * 0.55, d = Math.min(1.4, span * 0.4);
    tl.to(w, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: d, ease: "power1.out", stagger: w.length > 1 ? (span - d) / (w.length - 1) : 0 }, t0);
  });

  // ---------- the paintings: one window per run of beats that share a painting ----------
  type Win = { scene: string; el: HTMLElement; start: number; end: number; n: number };
  const wins: Win[] = [];
  data.beats.forEach((b, i) => {
    const last = wins[wins.length - 1];
    if (last && last.scene === b.scene) last.end = e[i];
    else wins.push({ scene: b.scene, el: $(`[data-scene="${b.scene}"]`, panel), start: a[i], end: e[i], n: wins.length });
  });
  wins[wins.length - 1].end = TOTAL;
  const over = (el: HTMLElement) => Math.max(0, (el.offsetWidth - PW()) / 2) * 0.9;
  wins.forEach((w, k) => {
    if (k > 0) tl.fromTo(w.el, { "--w": 0 }, { "--w": 1, duration: 3, immediateRender: false }, w.start - 0.6);
    const pan = $(".rp-pan", w.el), dir = k % 2 ? -1 : 1, len = w.end - w.start + 3;
    tl.fromTo(pan, { x: () => over(pan) * 0.85 * dir, scale: 1.06 }, { x: () => -over(pan) * 0.6 * dir, scale: 1, duration: len, immediateRender: k === 0 }, w.start);
  });

  // ---------- what moves in each painting (built for the first time a painting appears) ----------
  const ripples: { x: number; y: number; r: number; max: number }[] = [];
  const wakeSources: { el: HTMLElement; last: number; stern: number; small?: boolean; splash?: boolean }[] = [];
  const torches: { layer: HTMLElement; win: Win }[] = [];
  const paddles: HTMLElement[] = [];
  const flock: { el: HTMLElement; up: HTMLImageElement; down: HTMLImageElement; b: { from: [number, number]; via: [number, number]; to: [number, number]; w: number; dur: number; delay: number }; win: Win; t0: number }[] = [];
  const seen = new Set<string>();
  for (const w of wins) {
    if (seen.has(w.scene)) continue;
    seen.add(w.scene);
    const life = data.scenes[w.scene]?.life || [];
    const T = (f: number) => w.start + f * (w.end - w.start);
    for (const L of life) addLife(L, w, T);
  }

  function place(el: HTMLElement, x: number, y: number) { el.style.left = `${x}%`; el.style.top = `${y}%`; }
  function host(w: Win, anchor?: string) { return anchor === "panel" ? w.el : $(".rp-pan", w.el); }

  function addLife(L: Life, w: Win, T: (f: number) => number) {
    const [f0, f1] = ("at" in L && L.at) || [0, 1];
    switch (L.t) {
      case "fly": {
        const el = div("lf lf--fly" + (L.frames ? " is-flap" : "")); el.style.width = L.anchor === "panel" ? `${L.w}cqh` : `${L.w}%`;
        if (L.flip) el.style.scale = "-1 1";
        el.style.setProperty("--flap", `${L.flap || 0.25}s`);
        el.append(img(L.src, "lf-a")); if (L.frames) el.append(img(L.frames, "lf-b"));
        host(w, L.anchor).append(el); place(el, ...L.from);
        gsap.set(el, { autoAlpha: 0 });
        tl.set(el, { autoAlpha: 1 }, T(f0));
        tl.fromTo(el, { left: `${L.from[0]}%`, top: `${L.from[1]}%` }, { left: `${L.to[0]}%`, top: `${L.to[1]}%`, duration: T(f1) - T(f0), immediateRender: false }, T(f0));
        tl.set(el, { autoAlpha: 0 }, T(f1) + 0.01);
        break;
      }
      case "boat": {
        const el = div("lf lf--boat"); el.style.width = `${L.w}%`;
        const inner = div("lf-bob"); if (L.flip) inner.style.scale = "-1 1";
        inner.append(img(L.src, "lf-a")); el.append(inner);
        if (L.oars) {
          // a rowing boat: if the second stroke frame exists, the crew pulls in rhythm (frames swap on the beat)
          const b = img(L.src.replace(/\.webp$/, "-b.webp"), "lf-b");
          b.onerror = () => b.remove();
          b.onload = () => inner.classList.add("is-rowing");
          inner.append(b);
        }
        $(".rp-pan", w.el).append(el); place(el, ...L.from);
        tl.fromTo(el, { left: `${L.from[0]}%`, top: `${L.from[1]}%` }, { left: `${L.to[0]}%`, top: `${L.to[1]}%`, duration: T(f1) - T(f0), immediateRender: false, ease: "sine.inOut" }, T(f0));
        if (L.wake) wakeSources.push({ el, last: NaN, stern: L.flip ? 0.92 : 0.06, splash: !!L.oars });
        break;
      }
      case "rise": {
        const el = div("lf lf--rise"); el.style.width = L.anchor === "panel" ? `${L.w}cqh` : `${L.w}%`;
        el.append(img(L.src, "lf-a")); host(w, L.anchor).append(el); place(el, L.x, L.y);
        gsap.set(el, { xPercent: -50, yPercent: -60, autoAlpha: 0 });
        tl.fromTo(el, { yPercent: -60, autoAlpha: 0 }, { yPercent: -100, autoAlpha: 1, duration: T(f1) - T(f0), ease: "power2.out", immediateRender: false }, T(f0));
        break;
      }
      case "swing": {
        const el = div("lf lf--swing"); el.style.width = L.anchor === "panel" ? `${L.w}cqh` : `${L.w}%`;
        el.append(img(L.src, "lf-a")); host(w, L.anchor).append(el); place(el, L.x, L.y);
        break;
      }
      case "parasols": {
        L.xs.forEach((x, i) => {
          const el = div("lf lf--parasol"); el.style.width = `${L.w}%`;
          const set = L.srcs[0], order = [set[i % set.length], set[(i + 1) % set.length], set[(i + 2) % set.length]];
          const imgs = order.map((s, k) => { const m = img(s, "lf-p"); if (k) m.style.opacity = "0"; el.append(m); return m; });
          $(".rp-pan", w.el).append(el); place(el, x, L.y);
          el.style.setProperty("--d", `${(i * 0.37) % 1.2}s`);
          // raised high as the beat opens, then changed twice, as in the kudamattam
          gsap.set(el, { xPercent: -50, yPercent: -82, autoAlpha: 0 });
          tl.fromTo(el, { yPercent: -82, autoAlpha: 0 }, { yPercent: -100, autoAlpha: 1, duration: 2.2, ease: "power2.out", immediateRender: false }, T(0.08) + i * 0.25);
          [[0.5, 1], [0.78, 2]].forEach(([f, k]) => {
            tl.to(imgs[k - 1], { opacity: 0, duration: 0.6 }, T(f) + i * 0.15).to(imgs[k], { opacity: 1, duration: 0.6 }, T(f) + i * 0.15);
          });
        });
        break;
      }
      case "doors": {
        const pan = $(".rp-pan", w.el), dw = (L.x1 - L.x0) / 2;
        const l = img(L.left, "lf-door lf-door--l"), r = img(L.right, "lf-door lf-door--r");
        for (const [d, x] of [[l, L.x0], [r, L.x0 + dw]] as const) { d.style.left = `${x}%`; d.style.top = `${L.y0}%`; d.style.width = `${dw}%`; d.style.height = `${L.y1 - L.y0}%`; pan.append(d); }
        tl.fromTo([l, r], { scaleX: 0.06 }, { scaleX: 1, duration: T(f1) - T(f0), ease: "power2.inOut", immediateRender: false }, T(f0));
        gsap.set([l, r], { scaleX: 0.06 });
        break;
      }
      case "torch": {
        const layer = div("lf-torch"); w.el.append(layer);
        torches.push({ layer, win: w });
        tl.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 2, immediateRender: false }, w.start + 0.5);
        break;
      }
      case "warm": {
        const layer = div("lf-warm"); layer.style.background = `radial-gradient(ellipse 90% 75% at 50% 55%, ${L.color || "rgba(255,180,100,0.5)"}, transparent 72%)`;
        w.el.append(layer);
        tl.fromTo(layer, { opacity: 0 }, { opacity: L.to ?? 0.4, duration: T(f1) - T(f0), immediateRender: false }, T(f0));
        break;
      }
      case "steam": {
        for (const x of L.xs) for (let k = 0; k < 3; k++) {
          const s = div("lf-steam"); s.style.left = `${x + (k - 1) * 1.2}%`; s.style.top = `${L.y}%`; s.style.animationDelay = `${k * 1.3 + x * 0.05}s`;
          $(".rp-pan", w.el).append(s);
        }
        break;
      }
      case "shimmer": {
        const s = div("lf-shimmer"); s.style.left = `${L.x}%`; s.style.top = `${L.y}%`; s.style.width = `${L.r * 2}%`;
        $(".rp-pan", w.el).append(s);
        break;
      }
      case "paddle": {
        const p = div("lf lf--paddle"); p.append(img(L.src, "lf-a")); w.el.append(p); paddles.push(p);
        break;
      }
      case "wave": {
        const el = div("lf lf--wave"); el.style.width = `${L.w}%`;
        el.append(img(L.up, "lf-a"), img(L.down, "lf-b")); $(".rp-pan", w.el).append(el); place(el, L.x, L.y);
        break;
      }
      case "ducks": {
        for (let i = 0; i < L.n; i++) {
          const el = div("lf lf--duck"); el.style.width = `${L.w * (0.85 + (i % 3) * 0.12)}%`;
          el.append(img(L.src, "lf-a")); $(".rp-pan", w.el).append(el);
          const y = L.y + ((i * 37) % 9) - 4, x0 = 88 + (i % 3) * 5 + i * 3, x1 = 50 - i * 3.5;
          place(el, x0, y);
          tl.fromTo(el, { left: `${x0}%`, top: `${y}%`, scale: 1 }, { left: `${x1}%`, duration: T(0.55) - T(0), immediateRender: false, ease: "sine.inOut" }, T(0));
          // as the kayak slips through, they paddle off towards the far bank
          tl.to(el, { left: `${x1 - 22 - i * 3}%`, top: `${y - 9 - (i % 3) * 2}%`, scale: 0.72, duration: T(1) - T(0.55), ease: "power1.inOut" }, T(0.55) + i * 0.12);
          wakeSources.push({ el, last: NaN, stern: 0.9, small: true });
        }
        break;
      }
      case "flock": {
        for (const b of L.birds) {
          const el = div("lf lf--bird"); el.style.width = `${b.w}%`;
          const up = img(L.up, "lf-a"), down = img(L.down, "lf-b");
          el.append(up, down); if (b.flip) el.style.scale = "-1 1";
          $(".rp-pan", w.el).append(el); el.style.opacity = "0";
          flock.push({ el, up, down, b, win: w, t0: -1 });
        }
        break;
      }
      case "sadya": {
        const dim = div("lf-dim"); w.el.append(dim);
        const leaf = div("lf-leaf"); leaf.append(img(L.leaf, "lf-a")); w.el.append(leaf);
        tl.fromTo(dim, { opacity: 0 }, { opacity: 1, duration: 2, immediateRender: false }, T(0.02));
        gsap.set(leaf, { xPercent: -50, yPercent: -20, autoAlpha: 0 });
        tl.fromTo(leaf, { yPercent: -20, autoAlpha: 0, rotate: -4 }, { yPercent: -50, autoAlpha: 1, rotate: 0, duration: 2.4, ease: "power2.out", immediateRender: false }, T(0.04));
        L.dishes.forEach((d, i) => {
          const m = img(d.src, "lf-dish"); m.style.left = `${d.x}%`; m.style.top = `${d.y}%`; m.style.width = `${d.w}%`; leaf.append(m);
          gsap.set(m, { xPercent: -50, yPercent: -110, autoAlpha: 0 });
          tl.fromTo(m, { scale: 0.4, autoAlpha: 0, yPercent: -110 }, { scale: 1, autoAlpha: 1, yPercent: -50, duration: 1.2, ease: "back.out(1.6)", immediateRender: false }, T(0.12 + i * 0.13));
        });
        break;
      }
    }
  }

  // ---------- per frame: which paintings show, which sentence is being read, the text lift ----------
  const lift = gsap.quickTo(flow, "y", { duration: 0.6, ease: "power2.out" });
  const hint = $(".rx-hint", panel), hintStep = hint ? parseInt(hint.dataset.hintStep!) : -1;
  let T = 0, liftY = 0;
  function sync() {
    T = tl.time();
    let topWin = 0;
    wins.forEach((w, k) => { if (T >= w.start - 0.6) topWin = k; });
    const live = new Set<HTMLElement>();
    wins.forEach((w, k) => { if (T >= w.start - 0.6 && T <= w.end + 3) live.add(w.el); });
    for (const w of wins) {
      const on = live.has(w.el);
      w.el.style.visibility = on ? "visible" : "hidden";
    }
    const tw = wins[topWin];
    owners.set(data.id, data.scenes[tw.scene]?.sound ?? null);
    tw.el.style.zIndex = String(10 + topWin);
    tw.el.classList.toggle("is-full", T >= tw.start + 2.4 || topWin === 0);
    wins.forEach((w, k) => { if (k !== topWin && w.el !== tw.el) w.el.style.zIndex = String(1 + k); });
    let cur = 0;
    a.forEach((t, i) => { if (T >= t) cur = i; });
    sentences.forEach((s, i) => s.classList.toggle("is-past", i < cur && T < END + 2));
    if (hint) hint.classList.toggle("is-on", cur === hintStep && T > a[hintStep] + 2 && T < e[hintStep] - 1);
    const shown = sentences.filter((s, i) => T >= a[i] + 0.4);
    const last = shown[shown.length - 1];
    if (last) {
      const lw = $$(".rx-w", last).pop()!;
      const room = textCol.clientHeight - parseFloat(getComputedStyle(textCol).paddingBottom);
      const y = -Math.max(0, flow.offsetTop + lw.offsetTop + lw.offsetHeight - room);
      if (Math.abs(y - liftY) > 1) { liftY = y; lift(y); }
    } else if (liftY) { liftY = 0; lift(0); }
  }
  tl.eventCallback("onUpdate", sync);
  sync();

  // ---------- water, oars, the torch, the paddle ----------
  const canvas = $("canvas.rp-ripples", panel) as unknown as HTMLCanvasElement, g = canvas.getContext("2d")!;
  let cw = 0, ch = 0;
  const size = () => { const dpr = Math.min(devicePixelRatio || 1, 1.5); cw = PW(); ch = PH(); canvas.width = cw * dpr; canvas.height = ch * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); new ResizeObserver(size).observe(panel);
  const pointer = { x: 0.5, y: 0.5, live: false };
  panel.addEventListener("pointermove", (ev) => { const r = panel.getBoundingClientRect(); pointer.x = (ev.clientX - r.left) / r.width; pointer.y = (ev.clientY - r.top) / r.height; pointer.live = true; });
  panel.addEventListener("pointerleave", () => { pointer.live = false; });
  let lastWake = 0;
  const active = () => root.getBoundingClientRect().top < innerHeight && root.getBoundingClientRect().bottom > 0;
  gsap.ticker.add((time) => {
    if (!active()) return;
    // boats leave a wake as they move
    if (time - lastWake > 0.14) {
      lastWake = time;
      const pr = panel.getBoundingClientRect();
      for (const s of wakeSources) {
        const r = s.el.getBoundingClientRect();
        if (!r.width || s.el.closest<HTMLElement>(".rp-scene")!.style.visibility === "hidden") { s.last = NaN; continue; }
        if (!Number.isNaN(s.last) && Math.abs(r.left - s.last) > 0.4) {
          const dir = Math.sign(r.left - s.last), x = r.left - pr.left + r.width * (dir > 0 ? 0.08 : 0.92);
          if (s.small) ripples.push({ x: r.left - pr.left + r.width * (dir > 0 ? 0.1 : 0.9), y: r.bottom - pr.top - r.height * 0.22, r: 1, max: r.width * 0.55 });
          else ripples.push({ x, y: r.bottom - pr.top - r.height * 0.1, r: 3, max: r.width * 0.22 });
        }
        if (s.splash && (time * 1.8) % 1 < 0.14) {
          // every stroke: a line of small splashes where the paddles bite
          for (let k = 0; k < 7; k++) ripples.push({ x: r.left - pr.left + r.width * (0.16 + k * 0.085), y: r.bottom - pr.top - r.height * 0.13, r: 1, max: r.width * 0.035 });
        }
        s.last = r.left;
      }
    }
    // the torch follows the pointer, or wanders on its own
    for (const t of torches) {
      const x = pointer.live ? pointer.x : 0.5 + Math.sin(time * 0.5) * 0.18, y = pointer.live ? pointer.y : 0.62 + Math.sin(time * 0.37) * 0.06;
      t.layer.style.setProperty("--tx", `${x * 100}%`); t.layer.style.setProperty("--ty", `${y * 100}%`);
    }
    // birds: each flies a gentle curve on its own clock; wings beat faster on take-off, then settle,
    // with the occasional glide; the body lifts a little on every downstroke
    for (const f of flock) {
      const on = f.win.el.style.visibility !== "hidden" && T >= f.win.start - 0.6 && T <= f.win.end + 3;
      if (!on) { f.t0 = -1; f.el.style.opacity = "0"; continue; }
      if (f.t0 < 0) f.t0 = time;
      const cycle = f.b.dur + 5, local = (time - f.t0 - f.b.delay) % cycle;
      if (time - f.t0 < f.b.delay || local > f.b.dur) { f.el.style.opacity = "0"; continue; }
      const p = local / f.b.dur, e2 = p < 0.25 ? 2 * p * p + 0.5 * p : p;   // gathers speed as it takes off
      const q = Math.min(1, Math.max(0, e2)), [x0, y0] = f.b.from, [x1, y1] = f.b.via, [x2, y2] = f.b.to;
      const x = (1 - q) ** 2 * x0 + 2 * (1 - q) * q * x1 + q * q * x2, y = (1 - q) ** 2 * y0 + 2 * (1 - q) * q * y1 + q * q * y2;
      const dx = 2 * (1 - q) * (x1 - x0) + 2 * q * (x2 - x1), dy = 2 * (1 - q) * (y1 - y0) + 2 * q * (y2 - y1);
      const period = p < 0.3 ? 0.34 : 0.5, beat = ((time - f.t0) / period) % 1;
      const gliding = p > 0.45 && Math.floor((time - f.t0) / (period * 4)) % 3 === 2;
      const wingsDown = !gliding && beat > 0.5;
      f.up.style.opacity = wingsDown ? "0" : "1"; f.down.style.opacity = wingsDown ? "1" : "0";
      const lift = gliding ? 0 : Math.sin(beat * Math.PI * 2) * 0.35;
      f.el.style.left = `${x}%`; f.el.style.top = `${y - lift}%`;
      f.el.style.rotate = `${Math.max(-14, Math.min(14, Math.atan2(dy, Math.abs(dx) + 0.001) * 57 * 0.35))}deg`;
      f.el.style.opacity = String(Math.min(1, p * 8, (1 - p) * 8));
    }
    for (const p of paddles) { const s = Math.sin(time * 1.3); p.style.rotate = `${s * 11}deg`; p.style.translate = `-50% ${Math.abs(s) * 4}%`; }
    if (!ripples.length) { g.clearRect(0, 0, cw, ch); return; }
    g.clearRect(0, 0, cw, ch);
    for (let i = ripples.length - 1; i >= 0; i--) {
      const p = ripples[i]; p.r += 0.6 + p.max * 0.01;
      if (p.r >= p.max) { ripples.splice(i, 1); continue; }
      const al = (1 - p.r / p.max) * 0.5; g.lineWidth = 1.2;
      for (const k of [1, 0.55]) { g.strokeStyle = `rgba(255,255,255,${al * k})`; g.beginPath(); g.ellipse(p.x, p.y, p.r * k, p.r * k * 0.2, 0, 0, Math.PI * 2); g.stroke(); }
    }
  });

  if (import.meta.env.DEV) {
    (window as any).__sec = (window as any).__sec || {};
    (window as any).__sec[data.id] = {
      tl, a, e, END, TOTAL, get T() { return T; },
      go(t: number) { const lenis = (window as any).__read?.lenis; const y = root.offsetTop + (t / TOTAL) * (root.offsetHeight - innerHeight); lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); ScrollTrigger.update(); return t; },
      at(i: number) { return this.go(a[i] + W[i] * 0.8); },
    };
  }
}
void reduce;
