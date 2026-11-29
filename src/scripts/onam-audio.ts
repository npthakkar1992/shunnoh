// The Guest of Onam — ambient sound for Fold 1.
// Everything except the boat rumble (a real recording from the trip) is synthesised
// in the browser as a stand-in until recorded ambience replaces it.

type Layer = { gain: GainNode };

export function createOnamAudio(rumbleUrl: string) {
  let ctx: AudioContext | null = null;
  let master: GainNode;
  let cityFilter: BiquadFilterNode;
  const L: Record<string, Layer> = {};
  let on = false;
  let lvl = 1;
  let T = 0;
  let lastT = 0;
  let timer: number | undefined;

  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
  const band = (t: number, a: number, b: number, c: number, d: number) => Math.min(ramp(t, a, b), 1 - ramp(t, c, d));

  function noise(seconds: number, brown = false) {
    const buf = ctx!.createBuffer(1, Math.floor(ctx!.sampleRate * seconds), ctx!.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return buf;
  }
  function loop(buf: AudioBuffer) {
    const s = ctx!.createBufferSource(); s.buffer = buf; s.loop = true; s.start(); return s;
  }
  function layer(name: string, dest: AudioNode = master) {
    const gain = ctx!.createGain(); gain.gain.value = 0; gain.connect(dest); L[name] = { gain }; return gain;
  }
  function filter(type: BiquadFilterType, freq: number, q = 0.7) {
    const f = ctx!.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f;
  }
  function lfo(target: AudioParam, hz: number, depth: number) {
    const o = ctx!.createOscillator(); o.frequency.value = hz;
    const g = ctx!.createGain(); g.gain.value = depth; o.connect(g).connect(target); o.start();
  }
  function tone(freq: number, type: OscillatorType, t0: number, dur: number, peak: number, dest: AudioNode, glideTo?: number) {
    const o = ctx!.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
    const g = ctx!.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.04, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(dest); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function burst(t0: number, dur: number, peak: number, f: BiquadFilterNode, dest: AudioNode) {
    const s = ctx!.createBufferSource(); s.buffer = noise(dur + 0.1);
    const g = ctx!.createGain();
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f).connect(g).connect(dest); s.start(t0); s.stop(t0 + dur + 0.1);
  }

  async function build() {
    ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);

    // City: a murmur of crowd, heard through a filter that closes with the doors
    cityFilter = filter("lowpass", 16000);
    const city = layer("city", cityFilter); cityFilter.connect(master);
    const murmur = loop(noise(4, true));
    const mb = filter("bandpass", 700, 0.6); const mg = ctx.createGain(); mg.gain.value = 0.9;
    murmur.connect(mb).connect(mg).connect(city); lfo(mg.gain, 0.23, 0.35); lfo(mb.frequency, 0.11, 220);

    // River: the real boat rumble + synthesised lapping water
    const river = layer("river");
    try {
      const raw = await ctx.decodeAudioData(await (await fetch(rumbleUrl)).arrayBuffer());
      const sr = raw.sampleRate, a = Math.floor(7.0 * sr), len = Math.floor(5.4 * sr), x = Math.floor(0.6 * sr);
      const out = ctx.createBuffer(1, len, sr); const src = raw.getChannelData(0); const d = out.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = src[a + i];
      for (let i = 0; i < x; i++) { const k = i / x; d[len - x + i] = d[len - x + i] * (1 - k) + src[a - x + i] * k; }
      const lp = filter("lowpass", 520); const g = ctx.createGain(); g.gain.value = 1.6;
      loop(out).connect(lp).connect(g).connect(river);
    } catch { /* recording unavailable: the lapping carries the river */ }
    const lap = layer("lap");
    const lb = filter("bandpass", 520, 0.9); const lg = ctx.createGain(); lg.gain.value = 0.5;
    loop(noise(5, true)).connect(lb).connect(lg).connect(lap); lfo(lg.gain, 0.31, 0.38); lfo(lb.frequency, 0.17, 160);

    // Port: a low industrial hum
    const port = layer("port");
    const hum = ctx.createOscillator(); hum.type = "sawtooth"; hum.frequency.value = 55;
    const hf = filter("lowpass", 140); const hg = ctx.createGain(); hg.gain.value = 0.5;
    hum.connect(hf).connect(hg).connect(port); hum.start(); lfo(hg.gain, 0.09, 0.15);

    // Shore: slow waves on rocks
    const shore = layer("shore");
    const sf = filter("lowpass", 900); const sg = ctx.createGain(); sg.gain.value = 0.55;
    loop(noise(6)).connect(sf).connect(sg).connect(shore); lfo(sg.gain, 0.12, 0.4);

    layer("fx"); L.fx.gain.gain.value = 1;
    layer("birds"); layer("cityfx", cityFilter);
  }

  // --- one-shots ---
  const now = () => ctx!.currentTime;
  function doorChime() { tone(880, "sine", now(), 0.5, 0.16, L.fx.gain); tone(660, "sine", now() + 0.28, 0.7, 0.16, L.fx.gain); burst(now() + 0.1, 0.9, 0.05, filter("highpass", 3500), L.fx.gain); }
  function doorThud() { tone(90, "sine", now(), 0.35, 0.5, L.fx.gain, 45); burst(now(), 0.12, 0.08, filter("lowpass", 900), L.fx.gain); }
  function shipHorn() {
    const t = now(), d = ctx!.createGain(), f = filter("lowpass", 420);
    d.gain.setValueAtTime(0.0001, t); d.gain.exponentialRampToValueAtTime(0.22, t + 0.5);
    d.gain.setValueAtTime(0.22, t + 2.4); d.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
    f.connect(d).connect(L.fx.gain);
    for (const hz of [87.3, 110, 131.2]) { const o = ctx!.createOscillator(); o.type = "sawtooth"; o.frequency.value = hz; o.connect(f); o.start(t); o.stop(t + 3.8); }
  }
  function creak() { const f = filter("bandpass", 620, 5); f.connect(L.fx.gain); tone(96, "sawtooth", now(), 0.9, 0.3, f, 150); }
  function autoHorn() { const t = now(), hz = 430 + Math.random() * 90; for (const k of [0, 0.16]) tone(hz, "square", t + k, 0.11, 0.035, L.cityfx.gain); }
  function bell() { const t = now(); for (const [m, p] of [[1, 0.05], [2.76, 0.02], [5.4, 0.01]]) tone(620 * m, "sine", t, 2.2, p, L.cityfx.gain); }
  function clank() { burst(now(), 0.5, 0.12, filter("bandpass", 900 + Math.random() * 1500, 14), L.port.gain); }
  function chirp() { const t = now(), f = 2400 + Math.random() * 1800; for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++) tone(f, "sine", t + i * 0.13, 0.09, 0.03, L.birds.gain, f * 1.35); }

  function schedule() {
    if (!ctx || !on) return;
    const r = Math.random();
    if (L.city.gain.gain.value > 0.2) { if (r < 0.16) autoHorn(); else if (r > 0.975) bell(); }
    if (L.port.gain.gain.value > 0.2 && r < 0.1) clank();
    if (L.birds.gain.gain.value > 0.2 && r < 0.3) chirp();
  }

  function apply() {
    if (!ctx || !L.cityfx) return; // still building (the rumble recording is loading)
    const t = now(), set = (n: string, v: number) => L[n].gain.gain.setTargetAtTime(v, t, 0.35);
    const doors = ramp(T, 15.5, 18.6);
    set("city", 0.5 * (1 - ramp(T, 18.6, 26)) * (1 - 0.45 * doors));
    set("cityfx", 1 - ramp(T, 18.6, 26));
    cityFilter.frequency.setTargetAtTime(16000 * Math.pow(0.028, doors), t, 0.2);
    set("river", 0.5 * ramp(T, 14, 19) * (1 - 0.7 * ramp(T, 78, 95)));
    set("lap", 0.28 * ramp(T, 24, 28));
    set("birds", band(T, 40, 47, 58, 63));
    set("port", 0.3 * band(T, 59, 63, 78, 84));
    set("shore", 0.2 * ramp(T, 78, 84));
    // moments, played when scrolled past going forward
    const crossed = (m: number) => lastT < m && T >= m && T - lastT < 6;
    if (on) {
      if (crossed(15.5)) doorChime();
      if (crossed(18.6)) doorThud();
      if (crossed(62.5)) shipHorn();
      if (crossed(87)) creak();
    }
    lastT = T;
  }

  return {
    get on() { return on; },
    async toggle(next?: boolean) {
      on = next ?? !on;
      if (on && !ctx) { await build(); timer = window.setInterval(schedule, 420); }
      if (!ctx) return on;
      if (on) await ctx.resume();
      master.gain.setTargetAtTime(on ? 0.9 * lvl : 0, ctx.currentTime, 0.4);
      lastT = T; apply();
      return on;
    },
    progress(t: number) { T = t; apply(); },
    /** 0–1: how much of Fold 1's soundscape to let through (it fades out once the fold has scrolled past) */
    level(v: number) { if (Math.abs(v - lvl) < 0.02) return; lvl = v; if (ctx && on) master.gain.setTargetAtTime(0.9 * lvl, ctx.currentTime, 0.5); },
    dispose() { if (timer) clearInterval(timer); ctx?.close(); },
  };
}
