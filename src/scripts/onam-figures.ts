// Procedural, jointed figures and birds, drawn as soft painted strokes on a 2D canvas.

export type Pose = {
  lean: number;            // torso lean (radians, + forward)
  hipF: number; kneeF: number; hipB: number; kneeB: number;   // front/back leg
  shF: number; elF: number; shB: number; elB: number;         // front/back arm
};
export type Outfit = {
  kind: "lungi" | "mundu" | "saree";
  cloth: string; clothDark: string;   // lungi/mundu/saree body + its pattern/border
  top: string; topShade: string;      // vest / shirt / blouse
  skin?: string; headband?: boolean; jasmine?: boolean; bag?: boolean;
};
export const FISHER_BLUE: Outfit = { kind: "lungi", cloth: "#3d6c99", clothDark: "#24476a", top: "#ece4d2", topShade: "#cfc5b0" };
export const FISHER_RUST: Outfit = { kind: "lungi", cloth: "#b0582f", clothDark: "#7d3a1c", top: "#ece4d2", topShade: "#cfc5b0", headband: true };

const SKIN = "#7a4a2c";
function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
}

function limb(ctx: CanvasRenderingContext2D, pts: number[][], w: number, col: string) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
}
const at = (x: number, y: number, len: number, ang: number) => [x + Math.sin(ang) * len, y + Math.cos(ang) * len];

/** Two-bone IK: elbow position for a shoulder S reaching target T with segment lengths a, b. bendSign picks the elbow side. */
function ik(S: number[], T: number[], a: number, b: number, bendSign: number) {
  let dx = T[0] - S[0], dy = T[1] - S[1]; let d = Math.hypot(dx, dy);
  const maxD = a + b - 0.5;
  if (d > maxD) { dx *= maxD / d; dy *= maxD / d; d = maxD; }
  const base = Math.atan2(dy, dx);
  const cosA = Math.min(1, Math.max(-1, (a * a + d * d - b * b) / (2 * a * d)));
  const ang = base + bendSign * Math.acos(cosA);
  const E = [S[0] + Math.cos(ang) * a, S[1] + Math.sin(ang) * a];
  const H = [S[0] + dx, S[1] + dy];
  return [S, E, H];
}

/**
 * Draws a person facing right into a canvas (ground line near the bottom), in soft painted strokes.
 * hands: optional canvas-space targets [front, back] — arms reach them with IK (e.g. gripping a rope).
 */
export function drawPerson(ctx: CanvasRenderingContext2D, p: Pose, o: Outfit, hands?: number[][] | null) {
  const W = ctx.canvas.width, H = ctx.canvas.height, s = H / 320;
  ctx.clearRect(0, 0, W, H);
  ctx.save(); ctx.scale(s, s);
  const skin = o.skin || SKIN, skinSh = shade(skin, 0.78);
  const hip = [80, 158];
  const leg = (hipA: number, kneeA: number) => { const k = at(hip[0], hip[1], 70, hipA); const f = at(k[0], k[1], 72, hipA - kneeA); return [hip, k, f]; };
  const LF = leg(p.hipF, p.kneeF), LB = leg(p.hipB, p.kneeB);
  const sh = at(hip[0], hip[1], -88, -p.lean);
  const shB = [sh[0] - 6, sh[1] + 2];
  const fk = (S: number[], shA: number, elA: number) => { const e = at(S[0], S[1], 48, shA); const h = at(e[0], e[1], 45, shA - elA); return [S, e, h]; };
  const AF = hands ? ik(sh, [hands[0][0] / s, hands[0][1] / s], 48, 45, 1) : fk(sh, p.shF, p.elF);
  const AB = hands ? ik(shB, [hands[1][0] / s, hands[1][1] / s], 48, 45, 1) : fk(shB, p.shB, p.elB);
  const long = o.kind !== "lungi";

  // back arm and back leg (in shadow)
  limb(ctx, AB, 12, skinSh);
  if (!long) limb(ctx, LB.slice(1), 14, skinSh);
  else limb(ctx, [LB[1], LB[2]], 11, skinSh);
  ctx.fillStyle = skinSh; ctx.beginPath(); ctx.ellipse(LB[2][0] + 6, LB[2][1] + 2, 11, 4, 0, 0, 7); ctx.fill();

  // lower garment
  const kx0 = Math.min(LF[1][0], LB[1][0]) - 15, kx1 = Math.max(LF[1][0], LB[1][0]) + 15, ky = (LF[1][1] + LB[1][1]) / 2 + 10;
  const fx0 = Math.min(LF[2][0], LB[2][0]) - 12, fx1 = Math.max(LF[2][0], LB[2][0]) + 14, fy = Math.max(LF[2][1], LB[2][1]) - 10;
  ctx.fillStyle = o.cloth;
  ctx.beginPath(); ctx.moveTo(hip[0] - 19, hip[1] - 12); ctx.lineTo(hip[0] + 19, hip[1] - 12);
  if (long) { ctx.lineTo(kx1 + 2, ky); ctx.lineTo(fx1, fy); ctx.lineTo(fx0, fy); ctx.lineTo(kx0 - 2, ky); }
  else { ctx.lineTo(kx1, ky); ctx.lineTo(kx0, ky); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = o.clothDark;
  if (o.kind === "lungi") {
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 5; i++) { const t = (i + 0.5) / 5; ctx.beginPath(); ctx.moveTo(hip[0] - 19 + (kx0 - hip[0] + 19) * t, hip[1] - 12 + (ky - hip[1] + 12) * t); ctx.lineTo(hip[0] + 19 + (kx1 - hip[0] - 19) * t, hip[1] - 12 + (ky - hip[1] + 12) * t); ctx.stroke(); }
    for (let i = 0; i < 4; i++) { const t = (i + 0.5) / 4; ctx.beginPath(); ctx.moveTo(hip[0] - 19 + 38 * t, hip[1] - 12); ctx.lineTo(kx0 + (kx1 - kx0) * t, ky); ctx.stroke(); }
  } else {
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(fx0, fy - 3); ctx.lineTo(fx1, fy - 3); ctx.stroke();           // kasavu border
    ctx.lineWidth = 2; ctx.strokeStyle = shade(o.cloth, 0.86);                                                     // folds
    for (let i = 0; i < 3; i++) { const t = 0.3 + i * 0.2; ctx.beginPath(); ctx.moveTo(hip[0] - 10 + i * 9, hip[1] - 4); ctx.lineTo(fx0 + (fx1 - fx0) * t, fy - 8); ctx.stroke(); }
  }
  // front leg
  if (!long) limb(ctx, LF.slice(1), 14, skin);
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(LF[2][0] + 6, LF[2][1] + 2, 11, 4, 0, 0, 7); ctx.fill();

  // torso
  ctx.save(); ctx.translate(hip[0], hip[1] - 10); ctx.rotate(p.lean);
  ctx.fillStyle = o.top; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.lineTo(20, -70); ctx.quadraticCurveTo(0, -84, -20, -70); ctx.closePath(); ctx.fill();
  ctx.fillStyle = o.topShade; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-6, 0); ctx.lineTo(-8, -72); ctx.lineTo(-20, -70); ctx.closePath(); ctx.fill();
  if (o.kind === "saree") {   // pallu: the end of the saree over the shoulder
    ctx.fillStyle = o.cloth; ctx.beginPath(); ctx.moveTo(14, -74); ctx.lineTo(-22, -8); ctx.lineTo(-10, 4); ctx.lineTo(20, -60); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = o.clothDark; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(20, -60); ctx.lineTo(-10, 4); ctx.stroke();
  }
  if (o.bag) { ctx.fillStyle = "#c98a3a"; ctx.fillRect(16, -20, 16, 22); }
  ctx.restore();

  // head
  const head = at(sh[0], sh[1], -24, -p.lean * 0.6);
  limb(ctx, [sh, head], 11, skin);
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(head[0] + 2, head[1] - 4, 14, 16, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#1e1813"; ctx.beginPath(); ctx.ellipse(head[0] - 2, head[1] - 12, 14, 9, -0.2, Math.PI, 2 * Math.PI + 0.3); ctx.fill();
  if (o.kind === "saree") { ctx.beginPath(); ctx.ellipse(head[0] - 13, head[1] - 2, 8, 9, 0, 0, 7); ctx.fill(); }   // bun
  if (o.jasmine) { ctx.fillStyle = "#fbf7ec"; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(head[0] - 18 + Math.cos(i) * 5, head[1] + 2 + i * 3, 2.6, 0, 7); ctx.fill(); } }
  if (o.headband) { ctx.strokeStyle = "#f1ebde"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(head[0] - 13, head[1] - 9); ctx.lineTo(head[0] + 15, head[1] - 11); ctx.stroke(); }
  // front arm
  limb(ctx, AF, 12, skin);
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(AF[2][0], AF[2][1], 7, 0, 7); ctx.fill();
  ctx.restore();
}

/** Back-compat for the nets test page. */
export function drawFisherman(ctx: CanvasRenderingContext2D, p: Pose, lungi: string, lungiDark: string, headband = false) {
  drawPerson(ctx, p, { ...FISHER_BLUE, cloth: lungi, clothDark: lungiDark, headband });
}

export function idlePose(t: number, seed: number): Pose {
  const w = Math.sin(t * 0.6 + seed) * 0.04;
  return { lean: 0.02 + w, hipF: 0.06, kneeF: 0.04, hipB: -0.05, kneeB: 0.06, shF: 0.12 + w * 2, elF: 0.3, shB: -0.05, elB: 0.25 };
}

export function walkPose(phase: number, amt = 1): Pose {
  const s = Math.sin(phase), c = Math.cos(phase);
  return {
    lean: 0.06 * amt,
    hipF: 0.38 * s * amt, kneeF: Math.max(0, -c) * 0.7 * amt,
    hipB: -0.38 * s * amt, kneeB: Math.max(0, c) * 0.7 * amt,
    shF: -0.35 * s * amt + 0.05, elF: 0.25, shB: 0.35 * s * amt + 0.05, elB: 0.25,
  };
}
export function haulPose(k: number): Pose {   // k 0..1: reaching forward -> leaning back pulling a rope
  return {
    lean: 0.32 - k * 0.6, hipF: 0.35 - k * 0.1, kneeF: 0.15 + k * 0.25, hipB: -0.3 + k * 0.05, kneeB: 0.2,
    shF: 1.4 - k * 0.5, elF: 0.15 + k * 0.4, shB: 1.25 - k * 0.45, elB: 0.2 + k * 0.4,
  };
}

// ---------------- Birds ----------------
export function drawEgret(bx: CanvasRenderingContext2D, x: number, y: number, s: number, flap: number, dir: number) {
  const span = s * 1.15, up = Math.sin(flap);
  bx.save(); bx.translate(x, y); bx.scale(dir, 1);
  bx.strokeStyle = "rgba(120, 112, 100, 0.35)"; bx.lineWidth = Math.max(0.6, s * 0.04);
  for (const side of [-1, 1]) {
    bx.fillStyle = side < 0 ? "rgba(214, 210, 204, 0.92)" : "rgba(246, 242, 234, 0.96)";
    bx.beginPath(); bx.moveTo(-s * 0.15, 0);
    bx.quadraticCurveTo(-s * 0.05, -up * span * 0.55 - s * 0.1, -s * 0.35, -up * span * 0.9);
    bx.quadraticCurveTo(s * 0.15, -up * span * 0.45, s * 0.25, 0);
    bx.closePath(); bx.fill(); bx.stroke();
  }
  bx.fillStyle = "rgba(244, 239, 229, 1)";
  bx.beginPath(); bx.ellipse(0, 0, s * 0.42, s * 0.11, -0.05, 0, Math.PI * 2); bx.fill();
  bx.beginPath(); bx.moveTo(s * 0.38, -s * 0.02); bx.quadraticCurveTo(s * 0.52, -s * 0.12, s * 0.62, -s * 0.06); bx.lineWidth = s * 0.07; bx.strokeStyle = "rgba(240,235,224,1)"; bx.stroke();
  bx.beginPath(); bx.moveTo(s * 0.62, -s * 0.06); bx.lineTo(s * 0.75, -s * 0.04); bx.lineWidth = s * 0.03; bx.strokeStyle = "rgba(196,160,70,0.9)"; bx.stroke();
  bx.beginPath(); bx.moveTo(-s * 0.4, s * 0.02); bx.lineTo(-s * 0.72, s * 0.06); bx.lineWidth = s * 0.025; bx.strokeStyle = "rgba(40,36,30,0.8)"; bx.stroke();
  bx.restore();
}

/** Brahminy kite seen from below: chestnut wings with dark fingered primaries, white head and breast. */
export function drawKite(bx: CanvasRenderingContext2D, x: number, y: number, s: number, flap: number, bank: number) {
  const up = Math.sin(flap) * 0.32;
  bx.save(); bx.translate(x, y); bx.rotate(bank);
  for (const side of [-1, 1]) {
    const tipX = side * s, tipY = -s * (0.08 + up * 1.5);
    // wing body
    const g = bx.createLinearGradient(0, -s * 0.2, 0, s * 0.15);
    g.addColorStop(0, "rgba(150, 78, 40, 0.97)"); g.addColorStop(1, "rgba(104, 50, 26, 0.97)");
    bx.fillStyle = g;
    bx.beginPath(); bx.moveTo(0, -s * 0.06);
    bx.bezierCurveTo(side * s * 0.3, -s * (0.2 + up), side * s * 0.65, -s * (0.16 + up * 1.3), tipX * 0.86, tipY);
    bx.lineTo(tipX * 0.84, tipY + s * 0.17);
    bx.bezierCurveTo(side * s * 0.6, s * 0.12 - s * up * 0.6, side * s * 0.3, s * 0.12, 0, s * 0.1);
    bx.closePath(); bx.fill();
    // dark fingered primaries at the tip
    bx.strokeStyle = "rgba(38, 24, 16, 0.92)"; bx.lineCap = "round";
    for (let f = 0; f < 4; f++) {
      const fy = tipY + s * (0.02 + f * 0.045), fx = tipX * 0.84;
      bx.lineWidth = s * (0.05 - f * 0.006);
      bx.beginPath(); bx.moveTo(fx - side * s * 0.06, fy); bx.lineTo(fx + side * s * (0.17 - f * 0.02), fy - s * (0.04 - f * 0.025)); bx.stroke();
    }
    // pale under-wing bar
    bx.strokeStyle = "rgba(196, 140, 96, 0.45)"; bx.lineWidth = s * 0.035;
    bx.beginPath(); bx.moveTo(side * s * 0.12, s * 0.02); bx.quadraticCurveTo(side * s * 0.45, -s * up * 0.8, side * s * 0.72, tipY + s * 0.1); bx.stroke();
  }
  // tail (rounded)
  bx.fillStyle = "rgba(122, 60, 30, 0.97)";
  bx.beginPath(); bx.moveTo(-s * 0.09, s * 0.16); bx.lineTo(s * 0.09, s * 0.16); bx.quadraticCurveTo(s * 0.13, s * 0.38, 0, s * 0.4); bx.quadraticCurveTo(-s * 0.13, s * 0.38, -s * 0.09, s * 0.16); bx.fill();
  // body
  bx.fillStyle = "rgba(128, 64, 32, 1)"; bx.beginPath(); bx.ellipse(0, s * 0.06, s * 0.1, s * 0.2, 0, 0, Math.PI * 2); bx.fill();
  // white breast and head
  const w = bx.createRadialGradient(0, -s * 0.12, 0, 0, -s * 0.12, s * 0.16);
  w.addColorStop(0, "rgba(250, 246, 236, 1)"); w.addColorStop(1, "rgba(222, 212, 192, 1)");
  bx.fillStyle = w; bx.beginPath(); bx.ellipse(0, -s * 0.07, s * 0.085, s * 0.14, 0, 0, Math.PI * 2); bx.fill();
  bx.beginPath(); bx.ellipse(0, -s * 0.2, s * 0.065, s * 0.07, 0, 0, Math.PI * 2); bx.fill();
  bx.fillStyle = "rgba(214, 170, 60, 0.9)"; bx.beginPath(); bx.moveTo(-s * 0.02, -s * 0.26); bx.lineTo(s * 0.02, -s * 0.26); bx.lineTo(0, -s * 0.3); bx.fill();
  bx.restore();
}

/** White-throated kingfisher in fast flight: turquoise wings, chestnut body, white throat, big red bill. */
export function drawKingfisher(bx: CanvasRenderingContext2D, x: number, y: number, s: number, flap: number, dir: number) {
  const up = Math.sin(flap);
  bx.save(); bx.translate(x, y); bx.scale(dir, 1);
  for (const side of [-1, 1]) {
    bx.fillStyle = side < 0 ? "rgba(38, 120, 150, 0.95)" : "rgba(60, 170, 200, 0.98)";
    bx.beginPath(); bx.moveTo(-s * 0.1, 0);
    bx.quadraticCurveTo(-s * 0.05, -up * s * 0.5, -s * 0.28, -up * s * 0.75);
    bx.quadraticCurveTo(s * 0.12, -up * s * 0.3, s * 0.15, 0); bx.closePath(); bx.fill();
  }
  bx.fillStyle = "rgba(120, 58, 30, 1)"; bx.beginPath(); bx.ellipse(0, 0, s * 0.34, s * 0.13, 0, 0, Math.PI * 2); bx.fill();
  bx.fillStyle = "rgba(48, 150, 180, 1)"; bx.beginPath(); bx.moveTo(-s * 0.3, -s * 0.02); bx.lineTo(-s * 0.55, -s * 0.06); bx.lineTo(-s * 0.52, s * 0.05); bx.closePath(); bx.fill();
  bx.fillStyle = "rgba(245, 242, 234, 1)"; bx.beginPath(); bx.ellipse(s * 0.22, s * 0.04, s * 0.09, s * 0.07, 0, 0, Math.PI * 2); bx.fill();
  bx.fillStyle = "rgba(120, 58, 30, 1)"; bx.beginPath(); bx.arc(s * 0.3, -s * 0.03, s * 0.1, 0, Math.PI * 2); bx.fill();
  bx.fillStyle = "rgba(205, 50, 36, 1)"; bx.beginPath(); bx.moveTo(s * 0.37, -s * 0.05); bx.lineTo(s * 0.62, -s * 0.01); bx.lineTo(s * 0.37, s * 0.02); bx.closePath(); bx.fill();
  bx.restore();
}
