// The Guest of Onam — the trail page (read-first).
// One scroll moves one screen (desktop); "Read in detail" opens a section in place; photos step with arrows;
// the map's places light up in turn; the rail on the left jumps between sections.

const $$ = <T extends Element = HTMLElement>(q: string, el: ParentNode = document) => [...el.querySelectorAll<T>(q)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wide = matchMedia("(min-width: 861px)");
const screens = $$<HTMLElement>("[data-screen]");
const stops = $$<HTMLElement>("[data-stop]");
const film = document.getElementById("scenes");   // the ten painted scenes: one screen that plays on its own

// ── moving between screens ──
let busy = 0;   // time until which wheel input is swallowed
let raf = 0;
const scrollToY = (y: number, ms = 750) => {
  cancelAnimationFrame(raf);
  const max = document.documentElement.scrollHeight - innerHeight;
  y = Math.max(0, Math.min(max, y));
  if (reduce || ms === 0) { scrollTo(0, y); return; }
  const from = scrollY, t0 = performance.now();
  busy = t0 + ms + 260;
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / ms), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    scrollTo(0, from + (y - from) * e);
    if (p < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
};
const topOf = (el: HTMLElement) => el.getBoundingClientRect().top + scrollY;
const jumpTo = (id: string) => { const el = document.getElementById(id); if (el) scrollToY(topOf(el), 900); };
const current = () => { const mid = innerHeight / 2; return Math.max(0, screens.findIndex((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; })); };

// One wheel gesture or key press = one screen. A screen taller than the window (an opened section) scrolls normally until its edge.
const page = (dir: 1 | -1): boolean => {
  const i = current(), r = screens[i].getBoundingClientRect();
  if (dir > 0 && r.bottom > innerHeight + 6) return false;   // more of this screen below
  if (dir < 0 && r.top < -6) return false;                    // more of this screen above
  const next = screens[i + dir];
  if (!next) return false;
  const nr = next.getBoundingClientRect();
  // going up into a tall screen lands on its end, not its start
  scrollToY(dir < 0 && nr.height > innerHeight + 6 ? topOf(next) + nr.height - innerHeight : topOf(next));
  return true;
};
addEventListener("wheel", (ev) => {
  if (!wide.matches || ev.ctrlKey || Math.abs(ev.deltaY) < Math.abs(ev.deltaX)) return;
  if (performance.now() < busy) { ev.preventDefault(); return; }
  if (Math.abs(ev.deltaY) < 4) return;
  if (page(ev.deltaY > 0 ? 1 : -1)) { ev.preventDefault(); return; }
  // inside a tall (opened) screen: scroll freely, but stop exactly at its edge so the next gesture turns the page
  const s = screens[current()], r = s.getBoundingClientRect();
  const room = ev.deltaY > 0 ? r.bottom - innerHeight : -r.top;
  if (room > 0 && Math.abs(ev.deltaY) > room) { ev.preventDefault(); scrollTo(0, ev.deltaY > 0 ? topOf(s) + r.height - innerHeight : topOf(s)); busy = performance.now() + 260; }
}, { passive: false });
addEventListener("keydown", (ev) => {
  if (!wide.matches || ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const t = ev.target as HTMLElement;
  if (t.closest("input, textarea, select, [contenteditable]")) return;
  const down = ev.key === "ArrowDown" || ev.key === "PageDown" || (ev.key === " " && !ev.shiftKey && t.tagName !== "BUTTON" && t.tagName !== "A");
  const up = ev.key === "ArrowUp" || ev.key === "PageUp" || (ev.key === " " && ev.shiftKey);
  if (!down && !up) return;
  if (performance.now() < busy) { ev.preventDefault(); return; }
  if (page(down ? 1 : -1)) ev.preventDefault();
});

// links that jump (map pins, place list, rail, cue)
$$<HTMLAnchorElement | SVGAElement>("[data-target]").forEach((a) => a.addEventListener("click", (ev) => {
  ev.preventDefault();
  jumpTo((a as HTMLElement).dataset.target!);
  (a as HTMLElement).blur?.();
}));
document.getElementById("tr-top")?.addEventListener("click", () => scrollToY(0, 1100));

// ── "Read in detail": the full text opens under the summary, photos stay alongside ──
stops.forEach((s) => {
  const btn = s.querySelector<HTMLButtonElement>(".tr-more")!, detail = s.querySelector<HTMLElement>(".tr-detail")!;
  btn.addEventListener("click", () => {
    const open = !s.classList.contains("is-open");
    s.classList.toggle("is-open", open);
    detail.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.querySelector(".tr-more__label")!.textContent = open ? "Close the detail" : "Read in detail";
    if (!open) scrollTo(0, topOf(s));
    else if (wide.matches) scrollToY(Math.min(topOf(btn) - 96, topOf(s) + s.offsetHeight - innerHeight), 700);   // bring the full text up into view
  });
});

// ── the ten painted scenes: they change on their own, in a loop, while the screen is in view ──
// It always plays while in view (with reduced motion the scenes simply swap, without movement); the Pause button stops it,
// and a dot jumps to its scene.
if (film) {
  const items = $$(".tr-film__item", film), pics = $$(".tr-film__frame img", film), dots = $$<HTMLButtonElement>(".tr-film__way button", film);
  const way = document.getElementById("tr-film-way")!, btn = document.getElementById("tr-film-play") as HTMLButtonElement;
  const HOLD = 5200;
  let on = 0, timer = 0, seen = false, stopped = false;
  const show = (k: number) => {
    const back = k < on;   // looping round to the first scene: the old one leaves downwards
    on = k;
    [items, pics].forEach((list) => list.forEach((el, i) => { el.classList.toggle("is-on", i === k); el.classList.toggle("is-past", !back && i < k); }));
    dots.forEach((d, i) => { d.classList.toggle("is-on", i <= k); d.classList.toggle("is-cur", i === k); });
    way.style.setProperty("--p", String(k / (items.length - 1)));
    pics[(k + 1) % pics.length].loading = "eager";   // the next scene is ready before it is shown
  };
  const tick = () => { clearTimeout(timer); if (seen && !stopped) timer = window.setTimeout(() => { show((on + 1) % items.length); tick(); }, HOLD); };
  const label = () => { btn.setAttribute("aria-pressed", String(stopped)); btn.querySelector(".tr-film__play-k")!.textContent = stopped ? "Play" : "Pause"; };
  btn.addEventListener("click", () => { stopped = !stopped; label(); tick(); });
  dots.forEach((d, i) => d.addEventListener("click", () => { show(i); tick(); }));
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting && e.intersectionRatio > 0.3; if (seen !== was) tick(); }, { threshold: [0, 0.3, 0.6, 1] }).observe(film);
  document.addEventListener("visibilitychange", () => { seen = seen && !document.hidden; if (!document.hidden) { const r = film.getBoundingClientRect(); seen = r.top < innerHeight / 2 && r.bottom > innerHeight / 2; } tick(); });
  label();
  show(0);
}

// ── photos ──
$$<HTMLElement>("[data-gal]").forEach((gal) => {
  const imgs = $$<HTMLImageElement>("img", gal), dots = $$(".tr-gal__dots i", gal), cap = gal.querySelector(".tr-gal__cap")!;
  const fill = (im: HTMLImageElement) => gal.style.setProperty("--fill", `url("${im.currentSrc || im.getAttribute("src")}")`);   // the blurred filler behind the whole photo
  fill(imgs[0]);
  if (imgs.length < 2) return;
  let n = 0;
  const show = (k: number) => {
    n = (k + imgs.length) % imgs.length;
    imgs.forEach((im, i) => im.classList.toggle("is-on", i === n));
    fill(imgs[n]);
    dots.forEach((d, i) => d.classList.toggle("is-on", i === n));
    cap.textContent = imgs[n].alt;
  };
  $$<HTMLButtonElement>("button", gal).forEach((b) => b.addEventListener("click", () => show(n + Number(b.dataset.dir))));
  let x0: number | null = null;
  gal.addEventListener("touchstart", (ev) => { x0 = ev.touches[0].clientX; }, { passive: true });
  gal.addEventListener("touchend", (ev) => { if (x0 === null) return; const dx = ev.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(n + (dx < 0 ? 1 : -1)); }, { passive: true });
});

// ── the map: places appear in turn once it is on screen; hovering one names it ──
const map = document.getElementById("map");
if (map) {
  // start when the map itself is mostly in view (on phones it sits below the trip details)
  new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { map.classList.add("is-in"); io.disconnect(); } }, { threshold: 0.55 }).observe(document.getElementById("tr-map-fig") ?? map);
  const cap = document.getElementById("tr-map-cap")!, idle = cap.textContent!;
  const both = $$<HTMLElement>("[data-place]", map);
  const hot = (id: string | null) => {
    both.forEach((el) => el.classList.toggle("is-hot", el.dataset.place === id));
    const a = id && both.find((el) => el.dataset.place === id && el.matches(".tr-pin"));
    cap.textContent = a ? a.getAttribute("aria-label")! : idle;
  };
  both.forEach((el) => {
    el.addEventListener("pointerenter", () => hot(el.dataset.place!));
    el.addEventListener("pointerleave", () => hot(null));
    el.addEventListener("focus", () => hot(el.dataset.place!));
    el.addEventListener("blur", () => hot(null));
  });
}

// ── the rail and the counter ──
const rail = document.getElementById("tr-rail"), count = document.getElementById("tr-count");
const links = rail ? $$<HTMLAnchorElement>("a", rail) : [];
let last = -2;
const sync = () => {
  const mid = innerHeight / 2;
  const n = stops.findIndex((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
  if (n === last) return;
  last = n;
  rail?.classList.toggle("is-shown", n >= 0);
  links.forEach((a, i) => { a.classList.toggle("is-on", i === n); a.classList.toggle("is-done", n >= 0 && i < n); if (i === n) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  if (count) { count.classList.toggle("is-on", n >= 0); if (n >= 0) count.textContent = `${String(n + 1).padStart(2, "0")} / ${String(stops.length).padStart(2, "0")}`; }
};
// phones: the counter opens the index
const narrow = () => !wide.matches;
const openIndex = (v: boolean) => { rail?.classList.toggle("is-open", v); count?.setAttribute("aria-expanded", String(v)); };
count?.addEventListener("click", () => { if (narrow()) openIndex(!rail?.classList.contains("is-open")); });
links.forEach((a) => a.addEventListener("click", () => openIndex(false)));
document.addEventListener("pointerdown", (ev) => { const t = ev.target as Node; if (!rail?.contains(t) && !count?.contains(t)) openIndex(false); });
addEventListener("keydown", (ev) => { if (ev.key === "Escape") openIndex(false); });

addEventListener("scroll", sync, { passive: true });
addEventListener("resize", sync);
sync();
