// Fold 1 — birds on a 2D overlay, positioned in the 3D world: egret flocks, a circling kite,
// and a kingfisher that darts low across the water by the hyacinth.
import { THREE, camera, $, onResize } from "./core";
import { drawEgret, drawKite, drawKingfisher } from "../onam-figures";

const bc = $("#fold-birds") as unknown as HTMLCanvasElement;
const bx = bc.getContext("2d")!;
onResize((w, h) => { const d = Math.min(devicePixelRatio, 2); bc.width = w * d; bc.height = h * d; });

const v = new THREE.Vector3();
function project(x: number, y: number, z: number) { v.set(x, y, z).project(camera); return [(v.x * 0.5 + 0.5) * bc.width, (-v.y * 0.5 + 0.5) * bc.height, v.z]; }
function ppu(x: number, y: number, z: number) { const a = project(x, y, z), b = project(x + 1, y, z); return Math.hypot(b[0] - a[0], b[1] - a[1]); }

type Bird = { t0: number; dur: number; x0: number; y: number; z: number; dir: 1 | -1; size: number; ph: number; dx: number; dy: number };
let flock: Bird[] = [], nextFlock = 2;
function spawnFlock(now: number) {
  // ahead of the camera, far out over the water
  const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
  const c = camera.position.clone().addScaledVector(fwd, 170 + Math.random() * 60);
  const n = 3 + Math.floor(Math.random() * 3), y = 24 + Math.random() * 16, dir: 1 | -1 = Math.random() < 0.6 ? 1 : -1;
  for (let i = 0; i < n; i++) flock.push({ t0: now + i * 0.3 + Math.random() * 0.3, dur: 20 + Math.random() * 4, x0: c.x, y, z: c.z, dir, size: 1.8 + Math.random() * 0.5, ph: Math.random() * 6.28, dx: -i * 3.5 + (Math.random() - 0.5) * 3, dy: i * 1.6 + (Math.random() - 0.5) * 2 });
}
export function sendFlock() { spawnFlock(performance.now() / 1000 - 6); }

export function drawBirds(now: number, T: number) {
  bx.clearRect(0, 0, bc.width, bc.height);
  if (now > nextFlock) { spawnFlock(now); nextFlock = now + 15 + Math.random() * 10; }
  flock = flock.filter((b) => now - b.t0 < b.dur);
  for (const b of flock) {
    const k = (now - b.t0) / b.dur; if (k < 0) continue;
    const x = b.x0 + (b.dir > 0 ? -170 + k * 340 : 170 - k * 340) + b.dx * b.dir, y = b.y + b.dy + Math.sin(k * 7 + b.ph) * 1.2;
    const [sx, sy, sz] = project(x, y, b.z); if (sz > 1) continue;
    drawEgret(bx, sx, sy, b.size * ppu(x, y, b.z), (now - b.t0) * 5.3 + b.ph, b.dir);
  }
  // the kite circles over the harbour once the sky clears
  if (T > 55) {
    const a = now * 0.09, kx = -42 + Math.cos(a) * 20, ky = 34 + Math.sin(a * 1.3) * 3, kz = -130 + Math.sin(a) * 12;
    const [sx, sy, sz] = project(kx, ky, kz);
    if (sz < 1) drawKite(bx, sx, sy, 2.4 * ppu(kx, ky, kz), Math.sin(now * 0.45) > 0.72 ? now * 8.5 : 0.35, Math.cos(a) * 0.22);
  }
  // the kingfisher: a fast, low dart across the water in front of us
  if (T > 34 && T < 43) {
    const k = (T - 34) / 9;
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    const p = camera.position.clone().addScaledVector(fwd, 22).addScaledVector(right, -16 + k * 34);
    p.y = 1.2 + Math.sin(k * Math.PI) * 1.6;
    const [sx, sy, sz] = project(p.x, p.y, p.z);
    if (sz < 1) drawKingfisher(bx, sx, sy, 0.55 * ppu(p.x, p.y, p.z), now * 26, 1);
  }
}
