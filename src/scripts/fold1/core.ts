// Fold 1 — shared core: renderer (MSAA, soft shadows), camera, sky, reflective water
// (ripples + wakes), painted materials, painterly post-process, frame/resize hooks, helpers.
import * as THREE from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { strokeTex, woodTex, stoneTex, steelTex, grassTex, tilesTex } from "./textures";

export { THREE };
export const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
export const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const small = Math.min(screen.width, screen.height) < 820;
export const C = (hex: string) => new THREE.Color(hex);
export const A = "/stories/guest-of-onam";

// ---------- renderer / scene / camera ----------
export const stage = $("#fold-stage");
const canvas = $("#fold-gl") as unknown as HTMLCanvasElement;
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
export let DPR = Math.min(devicePixelRatio, small ? 1.25 : 1.5);
renderer.setPixelRatio(DPR);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
export const scene = new THREE.Scene();
export const fog = new THREE.Fog(C("#e6e2d6"), 120, 950);
scene.fog = fog;
export const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.3, 1800);

// warm key light against a cool sky fill: the painter's warm-light / cool-shadow rule
export const hemi = new THREE.HemisphereLight(C("#cfdcee"), C("#b9b39a"), 1.5);
export const sun = new THREE.DirectionalLight(C("#ffe4b8"), 2.6);
sun.castShadow = true;
sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -95, right: 95, top: 95, bottom: -95, near: 1, far: 480 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.5; sun.shadow.radius = 5;
scene.add(hemi, sun, sun.target);
export const SUN_DIR = new THREE.Vector3(0.18, 0.16, -1).normalize();      // where the glow sits in the sky (for glints)
const LIGHT_CLEAR = new THREE.Vector3(-0.42, 0.48, -0.77).normalize();     // low sun from ahead-left: long shadows, rim light
const LIGHT_OVER = new THREE.Vector3(-0.45, 0.8, 0.4).normalize();         // soft overcast key from above-front
const lightDir = LIGHT_OVER.clone();

// ---------- painted materials ----------
const shared = { uStroke: { value: strokeTex }, uRim: { value: C("#ffe9c4") }, uRimK: { value: 0.12 } };
type PaintOpts = { map?: THREE.Texture | null; grain?: number; side?: THREE.Side; wet?: boolean; flat?: boolean; emissive?: string; emissiveK?: number; form?: number };
/** Lambert shading + a world-space brush-stroke layer, a damp band at the waterline, and a soft rim of light. */
export function paint(hex: string, o: PaintOpts = {}) {
  const m = new THREE.MeshLambertMaterial({ color: C(hex), map: o.map ?? null, side: o.side ?? THREE.FrontSide, flatShading: !!o.flat });
  if (o.emissive) { m.emissive = C(o.emissive); m.emissiveIntensity = o.emissiveK ?? 0.5; }
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shared, { uGrain: { value: o.grain ?? 1 }, uWet: { value: o.wet === false ? 0 : 1 }, uForm: { value: o.form ?? 0 } });
    sh.vertexShader = "varying vec3 vWp; varying vec3 vWn;\n" + sh.vertexShader.replace("#include <fog_vertex>", `#include <fog_vertex>
      vec4 wp4 = vec4(transformed, 1.0); vec3 wn = objectNormal;
      #ifdef USE_INSTANCING
        wp4 = instanceMatrix * wp4; wn = mat3(instanceMatrix) * wn;
      #endif
      vWp = (modelMatrix * wp4).xyz; vWn = normalize(mat3(modelMatrix) * wn);`);
    sh.fragmentShader = "varying vec3 vWp; varying vec3 vWn; uniform sampler2D uStroke; uniform float uGrain, uWet, uRimK, uForm; uniform vec3 uRim;\n" + sh.fragmentShader
      .replace("#include <map_fragment>", `#include <map_fragment>
        vec3 bw = abs(vWn); bw /= (bw.x + bw.y + bw.z);
        float st = texture2D(uStroke, vWp.zy * 0.13).r * bw.x + texture2D(uStroke, vWp.xz * 0.13).r * bw.y + texture2D(uStroke, vWp.xy * 0.13).r * bw.z;
        float st2 = texture2D(uStroke, vWp.xz * 0.019 + vWp.y * 0.023).r;
        diffuseColor.rgb *= 1.0 + ((st - 0.5) * 0.46 + (st2 - 0.5) * 0.26) * uGrain;`)
      .replace("#include <opaque_fragment>", `#include <opaque_fragment>
        gl_FragColor.rgb *= mix(1.0, mix(0.58, 1.0, smoothstep(-0.3, 1.0, vWp.y)), uWet);
        gl_FragColor.rgb *= mix(vec3(1.0), mix(vec3(0.5, 0.58, 0.6), vec3(1.2, 1.17, 1.02), smoothstep(-0.75, 0.85, vWn.y)), uForm);
        float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 3.0);
        gl_FragColor.rgb += uRim * rim * uRimK;`);
  };
  return m;
}
export const toon = (hex: string) => paint(hex);     // older call sites
export const M = {
  wood: paint("#ffffff", { map: woodTex("#b07e4e") }), woodD: paint("#ffffff", { map: woodTex("#8a5c36") }), woodL: paint("#c99c66"), rope: paint("#6b5138"),
  stone: paint("#958a7a", { flat: true }), stoneD: paint("#655d52", { flat: true }), grass: paint("#dfe6cf", { map: grassTex(), wet: false }), grassD: paint("#93a07c", { map: grassTex(), wet: false }),
  white: paint("#f1ebdf"), steel: paint("#ffffff", { map: steelTex("#5f81a8") }), steelD: paint("#44628a"), hull: paint("#2e333c"), hullRed: paint("#8f3d2e"),
  quay: paint("#ffffff", { map: stoneTex("#a59a86") }), road: paint("#8a8478", { wet: false }), terracotta: paint("#ffffff", { map: tilesTex() }), ochre: paint("#d9a84e"),
  black: paint("#2a2622"), yellow: paint("#e6b436"), glass: paint("#33444e", { grain: 0.3 }),
};
(M.grass.map as THREE.Texture).repeat.set(30, 5); (M.quay.map as THREE.Texture).repeat.set(24, 1);
const loader = new THREE.TextureLoader();
export const tex = (url: string) => { const t = loader.load(url); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
/** make a group cast and receive soft shadows */
export function shadowed<T extends THREE.Object3D>(o: T, cast = true, receive = true) {
  o.traverse((c) => { const m = c as THREE.Mesh; if (m.isMesh && !(m.material as any).isMeshBasicMaterial) { m.castShadow = cast; m.receiveShadow = receive; } });
  return o;
}

export const NOISE = /* glsl */ `
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), u.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return v; }
`;

// ---------- hooks ----------
type FrameFn = (t: number, dt: number) => void;
const frames: FrameFn[] = [];
export const onFrame = (f: FrameFn) => frames.push(f);
const resizers: ((w: number, h: number) => void)[] = [];
export const onResize = (f: (w: number, h: number) => void) => resizers.push(f);
export const time = { t: 0 };

// ---------- sky: painted gradient, lit cumulus, high streaks ----------
export const sky = new THREE.Mesh(
  new THREE.SphereGeometry(1100, 48, 24),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTime: { value: 0 }, uCloud: { value: 1 }, uSun: { value: SUN_DIR },
      cTop: { value: C("#5f8fc8") }, cMid: { value: C("#a9c4dc") }, cHor: { value: C("#f3e3bf") },
      cOTop: { value: C("#9fadb9") }, cOMid: { value: C("#c4cdd1") }, cOHor: { value: C("#dfe0d8") },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: NOISE + /* glsl */ `
      varying vec3 vDir; uniform float uTime, uCloud; uniform vec3 uSun, cTop, cMid, cHor, cOTop, cOMid, cOHor;
      void main(){
        vec3 d = normalize(vDir); float el = max(d.y, 0.0);
        vec3 top = mix(cTop, cOTop, uCloud), mid = mix(cMid, cOMid, uCloud), hor = mix(cHor, cOHor, uCloud);
        vec3 col = mix(hor, mid, smoothstep(0.0, 0.14, el)); col = mix(col, top, smoothstep(0.1, 0.5, el));
        float sunA = max(dot(d, normalize(uSun)), 0.0);
        col += vec3(1.0, 0.86, 0.6) * (pow(sunA, 5.0) * 0.32 + pow(sunA, 40.0) * 0.35) * (1.0 - uCloud * 0.85);
        // cumulus: warped fbm on a flattened dome, lit from the sun side
        vec2 q = d.xz / (d.y + 0.22) * 1.25 + vec2(uTime * 0.0035, 0.0);
        q += (vec2(fbm(q * 0.9 + 4.0), fbm(q * 0.9 + 9.0)) - 0.5) * 0.9;
        float cover = mix(0.5, 0.2, uCloud);
        float n = fbm(q), dens = smoothstep(cover, cover + 0.2, n) * smoothstep(0.0, 0.07, el);
        vec2 toSun = normalize(uSun.xz + 0.001) * 0.16;
        float lit = clamp((n - fbm(q + toSun)) * 3.4 + 0.52, 0.0, 1.0);
        vec3 cl = mix(vec3(0.60, 0.66, 0.74), vec3(1.0, 0.975, 0.93), lit);
        cl = mix(cl, vec3(1.0, 0.9, 0.72), pow(sunA, 3.0) * 0.5);
        cl = mix(cl, mix(vec3(0.66, 0.69, 0.71), vec3(0.9, 0.9, 0.88), lit), uCloud);
        cl *= 0.94 + 0.12 * fbm(q * 6.0);                               // brushy texture inside the clouds
        col = mix(col, cl, dens * 0.96);
        // high, thin streaks
        float ci = smoothstep(0.55, 0.85, fbm(vec2(q.x * 0.35 + 20.0, q.y * 2.4))) * smoothstep(0.12, 0.4, el) * (1.0 - dens);
        col = mix(col, vec3(1.0, 0.98, 0.95), ci * 0.35 * (1.0 - uCloud * 0.6));
        col = mix(col, hor, 1.0 - smoothstep(-0.01, 0.045, d.y));
        gl_FragColor = vec4(col, 1.0);
      }`,
  }),
);
scene.add(sky);
const skyU = (sky.material as THREE.ShaderMaterial).uniforms;
sky.onBeforeRender = () => sky.position.copy(camera.position);

// ---------- water ----------
const MAX_RIP = 12, MAX_WAKE = 18;
export const water = new Reflector(new THREE.PlaneGeometry(4400, 4400), {
  textureWidth: 512, textureHeight: 512, clipBias: 0.003, multisample: 4,
  shader: {
    name: "OnamWater",
    uniforms: {
      color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
      uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uSun: { value: SUN_DIR }, uCloud: { value: 1 },
      uRip: { value: Array.from({ length: MAX_RIP }, () => new THREE.Vector4(0, 0, -99, 0)) },
      uWake: { value: Array.from({ length: MAX_WAKE }, () => new THREE.Vector4(0, 0, -99, 0)) },
      cDeep: { value: C("#22484b") }, cMid: { value: C("#4d7371") }, cHor: { value: C("#cfd2c6") }, cFoam: { value: C("#f0f2ec") },
      uMotion: { value: reduce ? 0.3 : 1 },
    },
    vertexShader: /* glsl */ `
      uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vWorld;
      void main(){ vUv = textureMatrix * vec4(position, 1.0); vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: NOISE + /* glsl */ `
      uniform vec3 color; uniform sampler2D tDiffuse; varying vec4 vUv; varying vec3 vWorld;
      uniform float uTime, uMotion, uCloud; uniform vec3 uCam, uSun, cDeep, cMid, cHor, cFoam;
      uniform vec4 uRip[${MAX_RIP}]; uniform vec4 uWake[${MAX_WAKE}];
      vec2 wave(vec2 p, float ang, float f, float a, float s){ vec2 dir = vec2(sin(ang), cos(ang)); return dir * f * a * cos(dot(dir, p) * f + uTime * s); }
      void main(){
        vec2 p = vWorld.xz; float t = uTime;
        float dist = length(p - uCam.xz);
        float detail = 1.0 / (1.0 + dist * 0.02);
        float px = length(fwidth(p));                                   // world units under one pixel
        #define LOD(f) (1.0 - smoothstep(0.1, 0.45, (f) * px))
        // wind patches: some water is glassy, some is ruffled
        float gusty = smoothstep(0.32, 0.68, fbm(p * 0.03 + vec2(t * 0.012, 0.0)));
        vec2 w = p + 6.5 * (vec2(vnoise(p * 0.05 + t * 0.03), vnoise(p * 0.05 + 7.3 - t * 0.025)) - 0.5);
        vec2 g = vec2(0.0);
        g += wave(w, 0.30, 0.41, 0.020, 0.9) * LOD(0.41);
        g += wave(w, 1.45, 0.77, 0.012, 1.25) * LOD(0.77);
        g += wave(w, -0.80, 1.31, 0.009, 1.6) * LOD(1.31);
        g += wave(w, 2.30, 2.15, 0.006, 2.2) * LOD(2.15);
        g += (vec2(vnoise(w * 0.9 + t * 0.25), vnoise(w * 0.9 + 5.0 - t * 0.2)) - 0.5) * 0.12 * LOD(1.6);
        g += (vec2(vnoise(w * 3.1 + t * 0.6), vnoise(w * 3.1 + 5.0 - t * 0.5)) - 0.5) * 0.08 * LOD(5.0);
        g *= uMotion * (0.35 + 0.65 * gusty);
        float calm = 1.0 - LOD(0.6);                                    // far water: too fine to draw as ripples
        float ringLight = 0.0, foam = 0.0;
        for (int i = 0; i < ${MAX_RIP}; i++){
          vec4 r = uRip[i]; float age = t - r.z;
          if (age < 0.0 || age > 5.0) continue;
          vec2 d = p - r.xy; float dd = length(d); float front = age * (1.1 + r.w * 0.6);
          float wv = sin((dd - front) * 7.0) * exp(-age * 0.75) * smoothstep(front + 1.3, front, dd) * smoothstep(front - 5.0, front - 1.0, dd) * r.w;
          g += (dd > 0.001 ? d / dd : vec2(0.0)) * wv * 0.32;
          ringLight += max(wv, 0.0) * 0.5;
        }
        for (int i = 0; i < ${MAX_WAKE}; i++){
          vec4 k = uWake[i]; float age = t - k.z;
          if (age < 0.0 || age > 9.0) continue;
          vec2 d = p - k.xy; float dd = length(d); float front = age * 1.25 * k.w;
          if (dd > front + 3.0) continue;
          float ring = smoothstep(0.55, 0.0, abs(dd - front)) * exp(-age * 0.42);
          float churn = smoothstep(1.4 * k.w, 0.0, dd) * exp(-age * 0.7);
          foam += (ring * 0.7 + churn) * k.w * (0.5 + 0.5 * vnoise(p * 2.5 + t * 0.6));
          g += (dd > 0.001 ? d / dd : vec2(0.0)) * sin((dd - front) * 4.0) * exp(-age * 0.5) * 0.06 * k.w * smoothstep(front + 1.2, front, dd) * smoothstep(front - 4.5, front - 0.5, dd) * LOD(4.0);
        }
        vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 V = normalize(uCam - vWorld);
        // reflection, smeared downward the way still water drags an image
        vec3 refl = vec3(0.0);
        float smear = (vnoise(vec2(w.x * 0.35, w.y * 0.05) + t * 0.05) - 0.3) * 0.03 * calm;   // far off, ripples only drag the image
        for (int k = 0; k < 3; k++){ vec4 r = vUv; r.xy += n.xz * (0.6 + float(k) * 0.6) * vUv.w * (0.2 + detail); r.y += smear * float(k) * vUv.w; refl += texture2DProj(tDiffuse, r).rgb; }
        refl /= 3.0;
        float fres = clamp(0.03 + 0.97 * pow(1.0 - max(dot(n, V), 0.0), 5.0), 0.0, 0.8);
        vec3 body = mix(cDeep, cMid, smoothstep(4.0, 80.0, dist));
        float stroke = fbm(vec2(w.x * 0.05 + t * 0.008, w.y * 0.6));
        body *= 0.84 + 0.34 * stroke;
        vec3 col = mix(body, refl * vec3(0.74, 0.8, 0.82), fres);
        // painted dabs of light where ruffled water catches the sky
        float fleck = smoothstep(0.80, 0.93, fbm(w * vec2(0.15, 1.7) + vec2(t * 0.05, 0.0))) * gusty;
        col = mix(col, mix(vec3(0.82, 0.87, 0.86), vec3(1.0, 0.96, 0.85), 1.0 - uCloud), fleck * 0.5 * smoothstep(5.0, 40.0, dist));
        vec3 Hh = normalize(normalize(uSun) + V);
        float spec = smoothstep(0.9965, 0.9995, dot(n, Hh)) * (1.0 - uCloud * 0.85) * 0.85 + ringLight * 0.1;
        col += vec3(1.0, 0.95, 0.84) * spec;
        col = mix(col, cFoam, clamp(foam, 0.0, 0.85));
        col = mix(col, cHor, smoothstep(220.0, 1000.0, dist));
        gl_FragColor = vec4(col, 1.0);
      }`,
  },
});
water.rotation.x = -Math.PI / 2;
water.position.x = 400;
scene.add(water);
export const wu = (water.material as THREE.ShaderMaterial).uniforms;
let ripIdx = 0, wakeIdx = 0;
export function ripple(x: number, z: number, amp: number) { wu.uRip.value[ripIdx].set(x, z, time.t, amp); ripIdx = (ripIdx + 1) % MAX_RIP; }
export function wake(x: number, z: number, amp: number) { wu.uWake.value[wakeIdx].set(x, z, time.t, amp); wakeIdx = (wakeIdx + 1) % MAX_WAKE; }

// ---------- light score: 1 = silver overcast, 0 = clear warm afternoon ----------
const fogClear = C("#ecdfc6"), fogOver = C("#dcdcd4"), sunClear = C("#ffdfaa"), sunOver = C("#f4f1ea");
export function setWeather(cloud: number) {
  skyU.uCloud.value = cloud; wu.uCloud.value = cloud;
  fog.color.copy(fogClear).lerp(fogOver, cloud);
  sun.color.copy(sunClear).lerp(sunOver, cloud);
  sun.intensity = 4.4 - cloud * 2.2; hemi.intensity = 3.3 + cloud * 0.5;
  lightDir.copy(LIGHT_CLEAR).lerp(LIGHT_OVER, cloud).normalize();
  shared.uRimK.value = 0.22 - cloud * 0.14; paintPass.uniforms.uCloud.value = cloud;
}

// ---------- painterly post-process ----------
let W = 2, H = 2;
const target = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
export const composer = new EffectComposer(renderer, target);
composer.setPixelRatio(DPR);
composer.addPass(new RenderPass(scene, camera));
const KR = small ? 2 : 3;
export const paintPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uR: { value: KR }, uStep: { value: small ? 1.15 : 1.4 }, uCloud: { value: 1 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: NOISE + /* glsl */ `
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uCloud, uStep; uniform int uR; varying vec2 vUv;
    void main(){
      vec2 px = 1.0 / uRes;
      // hand-wobbled edges
      vec2 uv = vUv + (vec2(vnoise(vUv * uRes * 0.02), vnoise(vUv * uRes * 0.02 + 31.0)) - 0.5) * px * 2.2;
      vec3 orig = texture2D(tDiffuse, uv).rgb;
      // generalised Kuwahara: eight soft sectors, the calmest ones win -> brush-like patches, no blocks
      vec4 m[8]; vec3 s[8];
      for (int k = 0; k < 8; k++){ m[k] = vec4(0.0); s[k] = vec3(0.0); }
      float sig = float(uR) * 0.55;
      for (int j = -${KR}; j <= ${KR}; j++) for (int i = -${KR}; i <= ${KR}; i++){
        vec2 v = vec2(float(i), float(j)); float d2 = dot(v, v);
        if (d2 > float(uR * uR) + 0.5) continue;
        vec3 c = texture2D(tDiffuse, uv + v * px * uStep).rgb; float wgt = exp(-d2 / (2.0 * sig * sig));
        if (d2 < 0.5){ for (int k = 0; k < 8; k++){ m[k] += vec4(c * wgt, wgt); s[k] += c * c * wgt; } continue; }
        int k = v.y >= 0.0 ? (v.x >= 0.0 ? (v.y > v.x ? 1 : 0) : (v.y > -v.x ? 2 : 3)) : (v.x < 0.0 ? (v.y < v.x ? 5 : 4) : (-v.y > v.x ? 6 : 7));
        m[k] += vec4(c * wgt, wgt); s[k] += c * c * wgt;
      }
      vec3 col = vec3(0.0); float ws = 0.0;
      for (int k = 0; k < 8; k++){
        vec3 mean = m[k].rgb / max(m[k].a, 1e-4); vec3 var = abs(s[k] / max(m[k].a, 1e-4) - mean * mean);
        float wk = 1.0 / (1.0 + pow(900.0 * (var.r + var.g + var.b), 4.0));
        col += mean * wk; ws += wk;
      }
      col = mix(orig, col / max(ws, 1e-4), 0.78);
      // paper fibre + grain, then the shared grade
      vec2 fp = vUv * uRes;
      col *= 1.0 + (fbm(fp * vec2(0.012, 0.05)) - 0.5) * 0.06;
      col += (fract(sin(dot(fp + floor(uTime * 12.0) * 13.1, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.02;
      col = (col - 0.42) * 1.08 + 0.42;
      col = col * 0.96 + 0.016;
      float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, mix(1.02, 0.8, uCloud));
      col = mix(col, col * vec3(0.97, 0.99, 1.02) + vec3(0.02, 0.022, 0.024), uCloud);     // overcast: softer, a touch cool, lifted
      col *= vec3(1.02, 1.0, 0.97);
      vec2 q = vUv - 0.5; col *= 1.0 - 0.16 * pow(length(q * vec2(1.0, 1.25)) * 1.3, 2.5);
      gl_FragColor = vec4(col, 1.0);
    }`,
});
composer.addPass(paintPass);
composer.addPass(new OutputPass());
export const paint_ = paintPass;

// ---------- helpers ----------
export function stick(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, mat: THREE.Material, seg = 7) {
  const len = a.distanceTo(b);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, seg, 1), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
export function setStick(m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.scale.y = a.distanceTo(b);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
}
export function box(w: number, h: number, d: number, mat: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m;
}
/** a tiled gable roof with overhanging eaves; ridge runs along x */
export function gableRoof(w: number, d: number, h: number, mat: THREE.Material, over = 0.9) {
  const g = new THREE.Group(), slope = Math.hypot(d / 2 + over, h), ang = Math.atan2(h, d / 2 + over);
  for (const sd of [-1, 1]) {
    const geo = new THREE.BoxGeometry(w + over * 2, 0.22, slope);
    const uv = geo.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / 3.2), uv.getY(i) * (slope / 3.2));
    const p = new THREE.Mesh(geo, mat); p.position.set(0, h / 2, sd * (d / 4 + over / 2)); p.rotation.x = sd * ang; g.add(p);
  }
  const tri = new THREE.Shape(); tri.moveTo(-d / 2, 0); tri.lineTo(d / 2, 0); tri.lineTo(0, h); tri.closePath();
  for (const sd of [-1, 1]) { const e = new THREE.Mesh(new THREE.ShapeGeometry(tri), M.white); e.rotation.y = Math.PI / 2; e.position.x = sd * w / 2; (e.material as any).side = THREE.DoubleSide; g.add(e); }
  g.add(box(w + over * 2 + 0.2, 0.3, 0.4, M.woodD, 0, h + 0.05, 0));
  return g;
}
/** A painted cut-out that faces the camera around the vertical axis, with soft edges, optionally swaying. */
const swayTime = { value: 0 };
export function billboard(url: string | THREE.Texture, w: number, h: number, sway = 0, fogged = true) {
  const map = typeof url === "string" ? tex(url) : url;
  const mat = new THREE.MeshBasicMaterial({ map, alphaTest: 0.35, fog: fogged, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <alphatest_fragment>", `
      // cropped art must never end on a ruled line: the cut wanders like the edge of a brush mark
      float wob = 0.03 * (sin(vMapUv.x * 37.0) * sin(vMapUv.y * 29.0 + 1.3) + 0.6 * sin(vMapUv.x * 71.0 + vMapUv.y * 53.0));
      diffuseColor.a *= smoothstep(0.0, 0.08, vMapUv.x + wob) * smoothstep(1.0, 0.92, vMapUv.x + wob) * smoothstep(1.0, 0.86, vMapUv.y + wob * 1.6);
      #include <alphatest_fragment>`);
    if (sway <= 0) return;
    sh.uniforms.uTime = swayTime; sh.uniforms.uSway = { value: sway };
    sh.vertexShader = "uniform float uTime; uniform float uSway;\n" + sh.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      float hh = clamp(uv.y, 0.0, 1.0); hh *= hh;
      float gust = 0.6 + 0.4 * sin(uTime * 0.23) * sin(uTime * 0.61 + 1.3);
      transformed.x += (sin(uTime * 0.9 + position.y * 0.25 + position.x * 0.1) * 0.35 + sin(uTime * 2.3 + position.y * 0.9) * 0.08) * hh * gust * uSway;`);
  };
  const g = new THREE.PlaneGeometry(w, h, sway > 0 ? 10 : 1, sway > 0 ? 16 : 1); g.translate(0, h / 2, 0);
  const mesh = new THREE.Mesh(g, mat); mesh.userData.billboard = true; return mesh;
}
export function faceCamera(o: THREE.Object3D) { o.rotation.y = Math.atan2(camera.position.x - o.position.x, camera.position.z - o.position.z); }
/** let a flat painted card cast a shadow shaped like its picture */
export function cardShadow(mesh: THREE.Mesh, map: THREE.Texture) {
  mesh.castShadow = true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.3, side: THREE.DoubleSide });
}

// ---------- pointer → water ----------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitV = new THREE.Vector3();
export const pointer = { x: 0, z: 0, live: false, ndc };
export const raycaster = ray;
export function pointerToWater(e: PointerEvent) {
  const r = stage.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  return ray.ray.intersectPlane(plane, hitV) ? hitV : null;
}
let lastRip = 0;
stage.addEventListener("pointermove", (e) => {
  const h = pointerToWater(e);
  if (!h || h.distanceTo(camera.position) > 160) { pointer.live = false; return; }
  pointer.x = h.x; pointer.z = h.z; pointer.live = true;
  const now = performance.now(); if (now - lastRip > 110) { lastRip = now; ripple(h.x, h.z, 0.45); }
});
stage.addEventListener("pointerdown", (e) => { const h = pointerToWater(e); if (h && h.distanceTo(camera.position) < 200) ripple(h.x, h.z, 1.2); });
stage.addEventListener("pointerleave", () => { pointer.live = false; });

// ---------- loop ----------
export function resize() {
  W = stage.clientWidth; H = stage.clientHeight;
  renderer.setPixelRatio(DPR); composer.setPixelRatio(DPR);
  renderer.setSize(W, H, false); composer.setSize(W, H);
  paintPass.uniforms.uRes.value.set(W * DPR, H * DPR);
  camera.aspect = W / H; camera.fov = W / H < 0.9 ? 58 : W / H < 1.4 ? 42 : 32; camera.updateProjectionMatrix();
  (water as any).getRenderTarget().setSize(Math.round(W * DPR * 0.6), Math.round(H * DPR * 0.6));
  for (const f of resizers) f(W, H);
}
addEventListener("resize", resize);
const clock = new THREE.Clock();
let last = 0, slow = 0, level = 0;
const fwd = new THREE.Vector3(), tgt = new THREE.Vector3();
export function tick() {
  const t = clock.getElapsedTime(), raw = t - last, dt = Math.min(1 / 30, raw || 1 / 60); last = t;
  time.t = t;
  for (const f of frames) f(t, dt);
  // the shadow-casting sun follows the camera
  camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
  tgt.copy(camera.position).addScaledVector(fwd, 55); tgt.y = 0;
  sun.target.position.copy(tgt); sun.position.copy(tgt).addScaledVector(lightDir, 220);
  wu.uTime.value = t; wu.uCam.value.copy(camera.position);
  skyU.uTime.value = t; swayTime.value = t; paintPass.uniforms.uTime.value = t;
  composer.render();
  // if the machine struggles, step quality down rather than stutter
  if (t > 6 && document.visibilityState === "visible") {
    slow = raw > 0.034 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 90 && level < 2) { level++; slow = 0; DPR = level === 1 ? Math.min(DPR, 1.25) : 1; if (level === 2) { paintPass.uniforms.uR.value = 2; renderer.shadowMap.enabled = false; } resize(); }
  }
}
