// The Guest of Onam — the section rail on the left edge (hover or tap to see the index, click to jump)
// and the "Back to the top" button at the end.

const nav = document.getElementById("trail-nav");
const jump = (target: HTMLElement | number, duration = 1.8) => {
  const lenis = (window as any).__lenis;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis) lenis.scrollTo(target, { duration: reduce ? 0 : duration, immediate: reduce, force: true });
  else if (typeof target === "number") scrollTo({ top: target });
  else target.scrollIntoView();
};

if (nav) {
  const links = [...nav.querySelectorAll<HTMLAnchorElement>("a[data-target]")];
  const heads = links.map((a) => document.getElementById(a.dataset.target!));
  const toggle = nav.querySelector<HTMLButtonElement>(".trail-nav__toggle")!;
  const open = (v: boolean) => { nav.classList.toggle("is-open", v); toggle.setAttribute("aria-expanded", String(v)); };

  links.forEach((a, i) => a.addEventListener("click", (ev) => {
    ev.preventDefault();
    const el = heads[i]; if (el) jump(el);
    open(false); a.blur();
  }));
  toggle.addEventListener("click", () => open(!nav.classList.contains("is-open")));
  document.addEventListener("pointerdown", (ev) => { if (!nav.contains(ev.target as Node)) open(false); });

  let active = -2, shown: boolean | null = null;
  const sync = () => {
    const mid = innerHeight * 0.55;
    let n = -1;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top <= mid) n = i; });
    const show = n >= 0;
    if (show !== shown) { shown = show; nav.classList.toggle("is-shown", show); if (!show) open(false); }
    if (n !== active) {
      active = n;
      links.forEach((a, i) => { a.classList.toggle("is-on", i === n); a.classList.toggle("is-done", i < n); if (i === n) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }
  };
  addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  sync();
}

document.getElementById("back-top")?.addEventListener("click", () => jump(0, 2.6));
