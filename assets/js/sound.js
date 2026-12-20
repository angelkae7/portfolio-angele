/* Sounds made in the browser with Web Audio, no audio files.
   Off by default; the visitor turns them on with the Son button or the intro's "Entrer avec le son". */
(function (root) {
  let ctx = null;
  let bus = null;
  let enabled = false;
  try { enabled = sessionStorage.getItem("sound") === "on"; } catch (e) {}

  let noiseBuf = null;

  function audio() {
    if (!ctx) {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      bus = ctx.createGain();
      bus.gain.value = 0.9;
      bus.connect(ctx.destination);
      const len = ctx.sampleRate * 2;
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function env(t, peak, a, d) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    return g;
  }

  /* Filtered noise: the grain of wood and paper. */
  function burst(t, { type = "bandpass", f = 3000, q = 1, peak = 0.2, a = 0.001, d = 0.02, f2 = null }) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.Q.value = q;
    fl.frequency.setValueAtTime(f, t);
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    src.connect(fl).connect(env(t, peak, a, d)).connect(bus);
    src.start(t, Math.random()); src.stop(t + a + d + 0.05);
  }

  function tone(t, { f = 440, f2 = null, peak = 0.1, a = 0.002, d = 0.2 }) {
    const o = ctx.createOscillator(); o.type = "sine";
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    o.connect(env(t, peak, a, d)).connect(bus);
    o.start(t); o.stop(t + a + d + 0.05);
  }

  function ready() {
    if (!enabled) return null;
    const c = audio();
    return c ? c.currentTime + 0.01 : null;
  }

  function knock(t, f) {
    tone(t, { f, f2: f * 0.94, peak: 0.18, d: 0.12 });
    tone(t, { f: f * 2.7, peak: 0.04, d: 0.03 });
    burst(t, { f: f * 2, q: 5, peak: 0.1, d: 0.01 });
  }

  /* A small knock on wood: the counter, the letters, the rail, the journey. */
  function tick(pitch = 1) {
    const t = ready(); if (t === null) return;
    burst(t, { f: 2600 * pitch, q: 9, peak: 0.35, d: 0.018 });
    tone(t, { f: 1250 * pitch, peak: 0.06, d: 0.03 });
  }

  /* Paper sliding: a project slides into view under the pointer. */
  function hover() {
    const t = ready(); if (t === null) return;
    burst(t, { f: 1200, f2: 3200, q: 1.4, peak: 0.05, a: 0.03, d: 0.12 });
  }

  /* A wooden block: the portrait and pressed controls. */
  function click() {
    const t = ready(); if (t === null) return;
    tone(t, { f: 820, f2: 760, peak: 0.16, d: 0.07 });
    tone(t, { f: 2240, peak: 0.04, d: 0.02 });
    burst(t, { f: 1800, q: 4, peak: 0.12, d: 0.012 });
  }

  /* Two tuned knocks going up: the address is copied. */
  function chime() {
    const t = ready(); if (t === null) return;
    knock(t, 660); knock(t + 0.09, 990);
  }

  /* The arrival: paper rushing in, then a low drum and two knocks as the title lands. */
  function arrival(rise = 0.7) {
    const t = ready(); if (t === null) return;
    burst(t, { f: 300, f2: 2600, q: 0.9, peak: 0.08, a: rise, d: 0.15 });
    const land = t + rise + 0.15;
    tone(land, { f: 150, f2: 62, peak: 0.45, a: 0.004, d: 0.55 });
    burst(land, { type: "lowpass", f: 420, q: 0.7, peak: 0.25, d: 0.12 });
    knock(land + 0.06, 440); knock(land + 0.12, 660);
  }

  /* Each kind of control has its own voice, all from the same wood and paper. */
  const sfx = {
    // A fingertip brushing a sheet of paper: the portrait.
    brush(t) { burst(t, { f: 4200, f2: 6500, q: 0.8, peak: 0.022, a: 0.05, d: 0.2 }); },
    // A page flicked: moving to another part of the page.
    turn(t) { burst(t, { f: 2600, f2: 900, q: 1.2, peak: 0.07, a: 0.008, d: 0.13 }); burst(t + 0.12, { f: 2800, q: 9, peak: 0.12, d: 0.012 }); },
    // A sheet sliding up: back to the top.
    up(t) { burst(t, { f: 800, f2: 3600, q: 1.2, peak: 0.07, a: 0.06, d: 0.14 }); knock(t + 0.2, 880); },
    // Paper unfolding: opening the CV.
    unfold(t) { burst(t, { f: 3000, q: 2, peak: 0.09, d: 0.03 }); burst(t + 0.06, { f: 2200, q: 2, peak: 0.07, d: 0.04 }); burst(t + 0.1, { f: 1500, f2: 3000, q: 1, peak: 0.04, a: 0.02, d: 0.1 }); },
    // A pencil on paper: writing an e-mail.
    scribble(t) { for (let i = 0; i < 5; i++) burst(t + i * 0.028 + Math.random() * 0.01, { type: "highpass", f: 3600 + Math.random() * 1200, peak: 0.035, a: 0.004, d: 0.02 }); },
    // Two knocks going down: leaving for another site.
    out(t) { knock(t, 990); knock(t + 0.08, 660); },
    // A small wooden chord: the main calls to action.
    primary(t) { knock(t, 523.25); knock(t + 0.012, 783.99); tone(t, { f: 261.63, peak: 0.12, d: 0.3 }); },
    // A knock and paper: opening a project.
    open(t) { knock(t, 587.33); burst(t + 0.03, { f: 1200, f2: 3200, q: 1.4, peak: 0.05, a: 0.03, d: 0.12 }); },
    // Sound on rises, sound off falls and fades.
    soundOn(t) { knock(t, 660); knock(t + 0.07, 880); },
    soundOff(t) { knock(t, 520); tone(t + 0.07, { f: 390, f2: 360, peak: 0.08, d: 0.1 }); },
    // Two dry clicks: switching language.
    flip(t) { burst(t, { f: 2600, q: 8, peak: 0.25, d: 0.012 }); burst(t + 0.05, { f: 3300, q: 8, peak: 0.25, d: 0.012 }); },
    // A drawer: the phone menu opens high, closes low.
    menuOpen(t) { knock(t, 740); burst(t, { f: 1500, f2: 2600, q: 1, peak: 0.04, a: 0.02, d: 0.08 }); },
    menuClose(t) { knock(t, 494); },
    // A breath of a tick when the pointer reaches a link.
    whisper(t) { burst(t, { f: 5200, q: 7, peak: 0.07, d: 0.007 }); }
  };

  function play(name) {
    const t = ready(); if (t === null || !sfx[name]) return;
    sfx[name](t);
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

  root.PortfolioSound = { tick, hover, click, chime, arrival, play, setEnabled, isOn: () => enabled };
})(window);
