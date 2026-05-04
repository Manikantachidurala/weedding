// Procedural ambient drone + soft bell chimes using Web Audio API.
// No external assets, no network calls, no CORS/auth issues.

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let nodes: { stop: () => void }[] = [];
let bellInterval: number | null = null;
let started = false;

function ensureCtx() {
  if (!ctx) {
    const AC = (window.AudioContext || (window as any).webkitAudioContext);
    ctx = new AC();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(ctx.destination);
  }
  return { ctx: ctx!, master: masterGain! };
}

function createDrone(freq: number, gainVal: number) {
  const { ctx, master } = ensureCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.value = freq;

  // gentle vibrato
  lfo.frequency.value = 0.15;
  lfoGain.gain.value = 1.5;
  lfo.connect(lfoGain).connect(osc.frequency);

  gain.gain.value = gainVal;
  osc.connect(gain).connect(master);

  osc.start();
  lfo.start();

  return {
    stop: () => {
      try { osc.stop(); lfo.stop(); } catch {}
      osc.disconnect(); gain.disconnect(); lfo.disconnect(); lfoGain.disconnect();
    },
  };
}

function chime(freq = 880) {
  if (!ctx || !masterGain) return;
  const c = ctx;
  const t = c.currentTime;

  const make = (f: number, dur: number, vol: number) => {
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(masterGain!);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  };

  // fundamental + harmonics for bell-like timbre
  make(freq, 3.5, 0.18);
  make(freq * 2.0, 2.5, 0.10);
  make(freq * 3.01, 1.8, 0.06);
  make(freq * 4.2, 1.2, 0.03);
}

export function startAmbience() {
  if (started) return;
  const { ctx: c, master } = ensureCtx();
  if (c.state === "suspended") c.resume();

  // Layered tanpura-like drone (Sa-Pa)
  nodes.push(createDrone(110, 0.06));   // low Sa
  nodes.push(createDrone(165, 0.04));   // Pa
  nodes.push(createDrone(220, 0.03));   // mid Sa
  nodes.push(createDrone(330, 0.015));  // upper Pa

  // Fade in
  master.gain.cancelScheduledValues(c.currentTime);
  master.gain.setValueAtTime(master.gain.value, c.currentTime);
  master.gain.linearRampToValueAtTime(0.5, c.currentTime + 1.5);

  // Periodic bell chimes
  const ring = () => chime(660 + Math.random() * 440);
  ring();
  bellInterval = window.setInterval(ring, 6500);

  started = true;
}

export function stopAmbience() {
  if (!started || !ctx || !masterGain) return;
  const c = ctx;
  masterGain.gain.cancelScheduledValues(c.currentTime);
  masterGain.gain.setValueAtTime(masterGain.gain.value, c.currentTime);
  masterGain.gain.linearRampToValueAtTime(0, c.currentTime + 0.6);

  window.setTimeout(() => {
    nodes.forEach((n) => n.stop());
    nodes = [];
    if (bellInterval) { clearInterval(bellInterval); bellInterval = null; }
    started = false;
  }, 700);
}

export function isAmbiencePlaying() {
  return started;
}
