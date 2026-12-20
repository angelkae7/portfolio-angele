/* Sounds made in the browser with Web Audio, no audio files.
   Off by default; the visitor turns them on with the Son button or the intro's "Entrer avec le son". */
(function (root) {
  let ctx = null;
  let bus = null;
  let enabled = false;
  try { enabled = sessionStorage.getItem("sound") === "on"; } catch (e) {}

  function audio() {
    if (!ctx) {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      // A short, dark echo gives every sound a little room.
      bus = ctx.createGain();
      const delay = ctx.createDelay(1);
      const feedback = ctx.createGain();
      const tone = ctx.createBiquadFilter();
      delay.delayTime.value = 0.16;
      feedback.gain.value = 0.28;
      tone.type = "lowpass";
      tone.frequency.value = 1800;
      bus.connect(ctx.destination);
      bus.connect(delay);
      delay.connect(tone).connect(feedback).connect(delay);
      tone.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function envelope(c, t, peak, attack, decay) {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    return g;
  }

  function noise(c, seconds) {
    const len = Math.max(1, Math.floor(c.sampleRate * seconds));
    const buffer = c.createBuffer(1, len, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buffer;
    return src;
  }

  /* The soft tick: a short rounded blip, used by the counter, the letters and the rail. */
  function tick(pitch = 1) {
    if (!enabled) return;
    const c = audio(); if (!c) return;
    const t = c.currentTime;
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(1900 * pitch, t);
    o.frequency.exponentialRampToValueAtTime(1300 * pitch, t + 0.03);
    const g = envelope(c, t, 0.035, 0.003, 0.045);
    o.connect(g).connect(bus);
    o.start(t); o.stop(t + 0.07);
    const n = noise(c, 0.03);
    const f = c.createBiquadFilter();
    f.type = "lowpass"; f.frequency.value = 2400;
    const ng = envelope(c, t, 0.02, 0.002, 0.025);
    n.connect(f).connect(ng).connect(bus);
    n.start(t);
  }

  /* A felt click, for entering the portrait and pressing controls. */
  function click() {
    if (!enabled) return;
    const c = audio(); if (!c) return;
    const t = c.currentTime;
    const o = c.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(720, t);
    o.frequency.exponentialRampToValueAtTime(420, t + 0.04);
    const g = envelope(c, t, 0.05, 0.003, 0.05);
    o.connect(g).connect(bus);
    o.start(t); o.stop(t + 0.08);
  }

  /* Two rising notes: the address is copied. */
  function chime() {
    if (!enabled) return;
    const c = audio(); if (!c) return;
    [[880, 0], [1320, 0.07]].forEach(([freq, when]) => {
      const t = c.currentTime + when;
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.value = freq;
      const g = envelope(c, t, 0.06, 0.005, 0.2);
      o.connect(g).connect(bus);
      o.start(t); o.stop(t + 0.26);
    });
  }

  /* The arrival: a filtered swell that opens up, then a low landing as the title settles. */
  function arrival(rise = 1.1) {
    if (!enabled) return;
    const c = audio(); if (!c) return;
    const t = c.currentTime;
    const n = noise(c, rise + 0.4);
    const f = c.createBiquadFilter();
    f.type = "lowpass"; f.Q.value = 6;
    f.frequency.setValueAtTime(140, t);
    f.frequency.exponentialRampToValueAtTime(2600, t + rise);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + rise * 0.9);
    g.gain.exponentialRampToValueAtTime(0.0001, t + rise + 0.25);
    n.connect(f).connect(g).connect(bus);
    n.start(t); n.stop(t + rise + 0.4);
    const pad = c.createOscillator();
    pad.type = "sawtooth";
    pad.frequency.setValueAtTime(110, t);
    const pf = c.createBiquadFilter();
    pf.type = "lowpass";
    pf.frequency.setValueAtTime(200, t);
    pf.frequency.exponentialRampToValueAtTime(900, t + rise);
    const pg = c.createGain();
    pg.gain.setValueAtTime(0.0001, t);
    pg.gain.exponentialRampToValueAtTime(0.03, t + rise);
    pg.gain.exponentialRampToValueAtTime(0.0001, t + rise + 0.5);
    pad.connect(pf).connect(pg).connect(bus);
    pad.start(t); pad.stop(t + rise + 0.6);
    const land = t + rise;
    const sub = c.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(120, land);
    sub.frequency.exponentialRampToValueAtTime(48, land + 0.35);
    const sg = envelope(c, land, 0.22, 0.008, 0.9);
    sub.connect(sg).connect(bus);
    sub.start(land); sub.stop(land + 1);
    const air = c.createOscillator();
    air.type = "triangle";
    air.frequency.value = 1760;
    const ag = envelope(c, land, 0.012, 0.01, 0.6);
    air.connect(ag).connect(bus);
    air.start(land); air.stop(land + 0.7);
  }

  function setEnabled(on) {
    enabled = !!on;
    try { sessionStorage.setItem("sound", enabled ? "on" : "off"); } catch (e) {}
    if (enabled) audio();
    document.querySelectorAll("[data-sound-toggle]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(enabled));
      const lang = document.documentElement.lang === "en" ? "en" : "fr";
      btn.textContent = lang === "en" ? (enabled ? "Sound on" : "Sound off") : (enabled ? "Son activé" : "Son coupé");
    });
  }

  root.PortfolioSound = { tick, click, chime, arrival, setEnabled, isOn: () => enabled };
})(window);
