// The Guest of Onam — read-first layout engine, shared by option 1 (paintings) and option 2 (dioramas).
// The paragraph crossing the reading line becomes "on"; its scene takes over the picture with a soft
// brush wipe. Motion inside a scene is scrubbed by scroll across the paragraphs that share it.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createOnamAudio } from "./onam-audio";

gsap.registerPlugin(ScrollTrigger);

export const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
export const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
export const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const phone = () => matchMedia("(max-width: 820px)").matches;
export { gsap, ScrollTrigger };

type Opts = {
  /** how a scene enters; default is a brush wipe from the right */
  enter?: (el: HTMLElement, prev: HTMLElement | null) => gsap.core.Timeline | gsap.core.Tween;
  onScene?: (name: string) => void;
};

export function initRead(opts: Opts = {}) {
  const lenis = new Lenis({ lerp: reduce ? 1 : 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  const panel = $("#panel");
  const steps = $$(".rd-step");
  const scenes = new Map($$("[data-scene]", panel).map((el) => [el.dataset.scene!, el]));
  // the reading line: a little above the middle of the screen; on phones, in the band below the picture
  const line = () => (phone() ? 74 : 52);

  let current: HTMLElement | null = null, active = -1;
  function show(name: string, instant = false) {
    const el = scenes.get(name);
    if (!el || el === current) return;
    const prev = current;
    current = el;
    gsap.killTweensOf(el);
    el.style.zIndex = "2";
    if (prev) prev.style.zIndex = "1";
    el.classList.remove("is-settled");
    const done = () => { el.classList.add("is-settled"); if (prev && prev !== current) gsap.set(prev, { autoAlpha: 0 }); };
    if (instant || reduce) { gsap.set(el, { autoAlpha: 1, "--w": 1 }); done(); }
    else if (opts.enter) opts.enter(el, prev).eventCallback("onComplete", done);
    else gsap.fromTo(el, { autoAlpha: 1, "--w": 0 }, { "--w": 1, duration: 1.25, ease: "power2.inOut", onComplete: done });
    opts.onScene?.(name);
  }
  function setStep(i: number) {
    if (i === active) return;
    active = i;
    steps.forEach((s, k) => s.classList.toggle("is-on", k === i));
    show(steps[i].dataset.scene!);
  }
  steps.forEach((step, i) => {
    ScrollTrigger.create({
      trigger: step, start: () => `top ${line()}%`, end: () => `bottom ${line()}%`,
      onToggle: (self) => { if (self.isActive) setStep(i); },
    });
  });
  show(steps[0].dataset.scene!, true);   // the first picture is simply there
  setStep(0);

  /** a timeline scrubbed across all the paragraphs that show this scene (0 → 1) */
  function scrub(name: string, build: (tl: gsap.core.Timeline) => void) {
    const own = steps.filter((s) => s.dataset.scene === name);
    if (!own.length) return;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: own[0], endTrigger: own[own.length - 1], start: "top 95%", end: "bottom 5%", scrub: 0.8, invalidateOnRefresh: true },
    });
    build(tl);
    tl.set({}, {}, 1);
    return tl;
  }

  // ---- where we are on the fold's 0–100 line (sound + the voyage boat) ----
  const ts = steps.map((s) => parseFloat(s.dataset.t || "0"));
  const prog = steps.map((step) => ScrollTrigger.create({ trigger: step, start: () => `top ${line()}%`, end: () => `bottom ${line()}%` }));
  const audio = createOnamAudio("/stories/guest-of-onam/audio/boat-rumble.m4a");
  const boat = $("#voyage-boat"), vline = $("#voyage-line");
  const stops = $$(".rd-voyage__stop");
  stops.forEach((s) => (s.style.left = `${s.dataset.t}%`));
  const state = { T: 0 };
  gsap.ticker.add(() => {
    const i = Math.max(0, active);
    const p = prog[i]?.progress ?? 0;
    const T = ts[i] + ((ts[i + 1] ?? 100) - ts[i]) * p;
    state.T = T;
    if (boat && vline) boat.style.transform = `translateX(${(T / 100) * vline.offsetWidth}px) scaleX(-1) rotate(${Math.sin(performance.now() / 700) * 1.4}deg)`;
    stops.forEach((s) => s.classList.toggle("is-past", T >= parseFloat(s.dataset.t!) - 0.01));
    audio.progress(T);
  });

  // ---- sound + the opening buttons ----
  const soundBtn = $("#sound-toggle");
  async function setSound(next?: boolean) {
    const on = await audio.toggle(next);
    soundBtn.setAttribute("aria-pressed", String(on));
    $(".onam-sound__label", soundBtn).textContent = on ? "Sound on" : "Sound off";
  }
  soundBtn.addEventListener("click", () => setSound());
  const fold = $("#fold1");
  const enter = () => lenis.scrollTo(fold, { duration: 2.2 });
  $("#enter-sound")?.addEventListener("click", () => { setSound(true); enter(); });
  $("#enter-quiet")?.addEventListener("click", enter);
  addEventListener("load", () => ScrollTrigger.refresh());

  const api = {
    lenis, panel, scenes, scrub, state,
    get scene() { return current?.dataset.scene ?? ""; },
    /** dev: jump to paragraph n (0-based), optionally part-way through it */
    go(n: number, part = 0.5) {
      const s = steps[Math.max(0, Math.min(steps.length - 1, n))];
      const y = s.getBoundingClientRect().top + scrollY - innerHeight * (line() / 100) + s.offsetHeight * part;
      lenis.scrollTo(y, { immediate: true, force: true });
      ScrollTrigger.update();
      return n;
    },
  };
  if (import.meta.env.DEV) (window as any).__read = api;
  return api;
}
