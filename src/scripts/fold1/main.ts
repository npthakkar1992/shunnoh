// Fold 1 — "Arriving by water": one continuous camera journey, scrubbed by scroll (T = 0–100).
// City jetty at Onam → doors close → hyacinth → leaning banks → the turn to the port → the nets.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { THREE, $, camera, stage, reduce, setWeather, onFrame, tick, resize, wake, M, box, scene, small, renderer } from "./core";
import { updateCity, X0 } from "./city";
import { updateRiver } from "./river";
import { updatePort } from "./port";
import { updateNets } from "./nets";
import { drawBirds, sendFlock } from "./birds";
import { createOnamAudio } from "../onam-audio";

gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis({ lerp: reduce ? 1 : 0.075 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

const portrait = () => stage.clientWidth / stage.clientHeight < 0.9;
// camera keyframes: [T, position, look-at]; portrait screens get their own, closer framing where it matters
type Key = [number, number[], number[], number[]?, number[]?];
const KEYS: Key[] = [
  [0, [X0 + 13, 3.0, 6], [X0 + 1, 5.4, -42], [X0 + 4, 3.0, 0], [X0 - 1, 4.6, -42]],
  [11, [X0 + 3, 2.8, -2], [X0 - 4, 4.8, -42], [X0 + 1, 2.8, -6], [X0 - 2, 4.2, -42]],
  [19, [X0 - 46, 3.0, 2], [X0 - 80, 4.0, -45]],
  [26, [800, 2.8, -4], [770, 2.6, -40]],
  [44, [610, 2.8, -4], [585, 2.6, -40]],
  [49, [565, 3.0, -2], [540, 7.0, -40], [560, 3.0, -8], [530, 7, -40]],
  [60, [425, 3.0, -2], [405, 7.0, -40], [425, 3.0, -8], [400, 7, -40]],
  [64, [330, 3.6, 10], [150, 16, -300]],
  [72, [205, 3.6, -72], [-60, 20, -340], [205, 3.6, -72], [-20, 18, -330]],
  [78.5, [52, 3.6, -108], [-150, 30, -330], [52, 3.6, -108], [-120, 28, -330]],
  [81.6, [-34, 3.4, -52], [14, 5.2, -22], [-30, 3.4, -44], [10, 5, -14]],
  [84, [-2, 3.2, 34], [1.5, 5.4, -10], [-2.5, 3.2, 17], [-4.8, 4.4, -10]],
  [90, [-1, 3.0, 26], [-1, 4.4, -10], [-2.5, 3.2, 17], [-4.8, 4.4, -10]],
  [94, [-2.5, 6.8, 5], [-5.2, 2.4, -9], [-2.5, 6.8, 5], [-5.2, 2.2, -9]],
  [100, [-1, 3.2, 30.5], [1.5, 5.4, -10], [-2.8, 3.2, 15], [-4.8, 4.4, -10]],
];
const cam = { T: 0 };
function sampleCam(T: number) {
  let i = 0; while (i < KEYS.length - 2 && T > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = Math.min(1, Math.max(0, (T - a[0]) / (b[0] - a[0])));
  const e = k * k * (3 - 2 * k);
  const pa = portrait() && a[3] ? a[3] : a[1], pb = portrait() && b[3] ? b[3] : b[1];
  const ta = portrait() && a[4] ? a[4] : a[2], tb = portrait() && b[4] ? b[4] : b[2];
  return { p: pa.map((v, j) => v + (pb[j] - v) * e), t: ta.map((v, j) => v + (tb[j] - v) * e) };
}
// the hero net's dip, by T
function dipAt(T: number) {
  const s = (a: number, b: number) => { const k = Math.min(1, Math.max(0, (T - a) / (b - a))); return k * k * (3 - 2 * k); };
  return 0.38 * s(84.5, 88.5) - 0.02 * s(88.5, 89.5) - 0.4 * s(89.5, 95) + 0.04 * s(95, 98.5);
}
// the light score: silver overcast at the city, clearing over the river, clear warm at the port and nets
function cloudAt(T: number) { return T < 40 ? 1 : T < 64 ? 1 - ((T - 40) / 24) * 0.85 : Math.max(0, 0.15 - (T - 64) * 0.01); }

const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#fold", start: "top top", end: "bottom bottom", scrub: 1.1, invalidateOnRefresh: true } });
tl.to(cam, { T: 100, duration: 100 }, 0);
// the doors (an overlay: we're inside the water metro)
const doorL = $("#door-l"), doorR = $("#door-r"), doors = $("#doors"), win = $("#window");
tl.fromTo(doors, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 12.5)
  .fromTo(doorL, { xPercent: -100 }, { xPercent: 0, duration: 4, ease: "power2.inOut" }, 13.5)
  .fromTo(doorR, { xPercent: 100 }, { xPercent: 0, duration: 4, ease: "power2.inOut" }, 13.5)
  .to(doors, { autoAlpha: 0, duration: 2 }, 19.6)
  .fromTo(win, { autoAlpha: 0, scale: 1 }, { autoAlpha: 1, duration: 1.2 }, 19.2)
  .to(win, { scale: 1.6, autoAlpha: 0, duration: 4, ease: "power1.in" }, 21.5);
document.querySelectorAll<HTMLElement>(".fcap").forEach((c) => {
  const a = parseFloat(c.dataset.in!), b = parseFloat(c.dataset.out!);
  tl.fromTo(c, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: "power2.out" }, a);
  if (b < 100) tl.to(c, { autoAlpha: 0, y: -10, duration: 1, ease: "power2.in" }, b - 1);
});
tl.set({}, {}, 100);

// our boat's rail along the bottom of the view while we're aboard on the river
const rail = new THREE.Group();
rail.add(box(9, 0.09, 0.09, M.white, 0, 0, 0), box(9, 0.09, 0.09, M.white, 0, -0.35, 0));
for (let x = -4; x <= 4; x += 1.6) rail.add(box(0.07, 0.5, 0.07, M.white, x, -0.22, 0));
rail.add(box(9, 0.6, 0.12, new THREE.MeshToonMaterial({ color: new THREE.Color("#8f7cc0") }), 0, -0.75, 0));
camera.add(rail); scene.add(camera);

const audio = createOnamAudio("/stories/guest-of-onam/audio/boat-rumble.m4a");
const soundBtn = $("#sound-toggle");
async function setSound(next?: boolean) {
  const on = await audio.toggle(next);
  soundBtn.setAttribute("aria-pressed", String(on));
  soundBtn.querySelector(".fsound__label")!.textContent = on ? "Sound on" : "Sound off";
}
soundBtn.addEventListener("click", () => setSound());
const fold = $("#fold");
const enter = () => lenis.scrollTo(fold, { duration: 2.2, offset: innerHeight * 0.3 });
$("#enter-sound").addEventListener("click", () => { setSound(true); enter(); });
$("#enter-quiet").addEventListener("click", enter);

const look = new THREE.Vector3();
let lastWake = 0, prevBoat = new THREE.Vector3();
const heading = new THREE.Vector3();
onFrame((t, dt) => {
  const T = cam.T;
  const { p, t: tg } = sampleCam(T);
  const br = reduce ? 0 : 1, onBoat = T < 82;
  camera.position.set(p[0] + Math.sin(t * 0.21) * 0.12 * br, p[1] + (onBoat ? Math.sin(t * 0.9) * 0.06 + Math.sin(t * 0.37) * 0.05 : Math.sin(t * 0.33) * 0.05) * br, p[2]);
  look.set(tg[0] + Math.sin(t * 0.17) * 0.15 * br, tg[1], tg[2]);
  camera.lookAt(look);
  if (onBoat) camera.rotation.z += Math.sin(t * 0.7) * 0.004 * br;   // the boat rolls a little
  camera.updateMatrixWorld();
  // rail: visible on the river, slides away as we reach the port
  const railOn = T > 18 && T < 62;
  rail.visible = railOn; rail.position.set(0, -1.15 - (T > 58 ? (T - 58) * 0.25 : 0), -2.6);
  // our boat leaves a wake behind it
  if (onBoat && t - lastWake > 0.55 && prevBoat.distanceToSquared(camera.position) > 0.0004) { lastWake = t; heading.copy(camera.position).sub(prevBoat).setY(0).normalize(); wake(camera.position.x - heading.x * 6.5, camera.position.z - heading.z * 6.5, 1.7); }   // churned water trails astern
  prevBoat.copy(camera.position);
  setWeather(cloudAt(T));
  const cx = camera.position.x;
  updateCity(t, dt, cx > 700);
  updateRiver(t, dt, cx > 230 && cx < 900);
  updatePort(t, dt, T, cx < 520);
  updateNets(t, dt, dipAt(T), cx < 380);
  audio.progress(T);
});

resize();
ScrollTrigger.refresh();
gsap.ticker.add(() => { tick(); drawBirds(performance.now() / 1000, cam.T); });
if (import.meta.env.DEV) (window as any).__fold = { tl, lenis, cam, camera, renderer, flock: sendFlock, go: (v: number) => { lenis.scrollTo(fold.offsetTop + (v / 100) * (fold.offsetHeight - innerHeight), { immediate: true, force: true }); ScrollTrigger.update(); } };
void small;
