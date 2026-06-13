// Generated ambient soundscapes via the Web Audio API — no asset files needed.
// Each destination gets filtered noise (its "climate") plus an optional distant tone.
// Starts muted; the user opts in with the sound toggle (browsers require a gesture).

const CLIMATES = {
  hero:      { f: 240,  q: 0.5, g: 0.06 },
  sakura:    { f: 900,  q: 0.4, g: 0.05, tone: 523.25 },
  rain:      { f: 2800, q: 0.6, g: 0.12 },
  bokeh:     { f: 500,  q: 0.5, g: 0.05, tone: 392.0 },
  fireflies: { f: 1400, q: 2.0, g: 0.05, tone: 659.25 },
  dust:      { f: 380,  q: 0.7, g: 0.09 },
  snow:      { f: 700,  q: 0.4, g: 0.08 },
};

export function createAudioEngine() {
  let ctx = null;
  let master = null;
  let nodes = [];
  let on = false;
  let current = 'hero';

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
  }

  function noiseBuffer() {
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function clearNodes() {
    nodes.forEach((n) => { try { n.stop && n.stop(); n.disconnect(); } catch (e) {} });
    nodes = [];
  }

  function play(climate) {
    if (!on || !ctx) return;
    clearNodes();
    const cfg = CLIMATES[climate] || CLIMATES.hero;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer();
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = cfg.f;
    filt.Q.value = cfg.q;
    const g = ctx.createGain();
    g.gain.value = cfg.g;

    const lfo = ctx.createOscillator();
    const lg = ctx.createGain();
    lfo.frequency.value = 0.12;
    lg.gain.value = cfg.g * 0.5;
    lfo.connect(lg); lg.connect(g.gain);

    src.connect(filt); filt.connect(g); g.connect(master);
    src.start(); lfo.start();
    nodes.push(src, lfo);

    if (cfg.tone) {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = cfg.tone;
      og.gain.value = 0.012;
      const l2 = ctx.createOscillator();
      const l2g = ctx.createGain();
      l2.frequency.value = 0.07;
      l2g.gain.value = 0.012;
      l2.connect(l2g); l2g.connect(og.gain);
      o.connect(og); og.connect(master);
      o.start(); l2.start();
      nodes.push(o, l2);
    }
    current = climate;
  }

  return {
    isOn: () => on,
    toggle() {
      ensure();
      on = !on;
      if (on) { ctx.resume(); play(current); fade(0.9, 1.2); }
      else { fade(0, 0.6, clearNodes); }
      return on;
    },
    to(climate) {
      if (climate === current) { current = climate; return; }
      if (on) play(climate);
      else current = climate;
    },
  };

  function fade(target, dur, done) {
    if (!ctx) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(target, now + dur);
    if (done) setTimeout(done, dur * 1000);
  }
}
