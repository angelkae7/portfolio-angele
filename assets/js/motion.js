/* Motion and sound, from the validated interaction thesis:
   the portfolio answers like a precise object, 120 to 220 ms on cubic-bezier(0.2, 0, 0, 1), a soft tick when sound is on.
   Four moments: the arrival, the project peek, the portrait, the copied address. All of it stays still under reduced motion. */
(function () {
  const S = window.PortfolioSound;
  const html = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const say = key => (typeof t === "function" ? t(key) : undefined);

  /* Sound toggle in the nav. */
  function setupSoundToggle() {
    S.setEnabled(S.isOn());
    document.querySelectorAll("[data-sound-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (S.isOn()) { S.play("soundOff"); S.setEnabled(false); }
        else { S.setEnabled(true); S.play("soundOn"); }
      });
    });
    document.querySelectorAll(".lang-toggle").forEach(btn => btn.addEventListener("click", () => { S.setEnabled(S.isOn()); S.play("flip"); }));
  }

  /* 1. The arrival: once a visit, a counter to 100, then the choice of sound, then the title sets letter by letter. */
  function setupIntro() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    let seen = false;
    try { seen = sessionStorage.getItem("intro") === "seen"; } catch (e) {}
    if (seen || still.matches) return;

    const letters = [...hero.querySelectorAll(".hero-title .l")];
    html.classList.add("intro-on");

    const box = document.createElement("div");
    box.className = "intro";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Angèle Kaloï");
    box.innerHTML = `
      <p class="intro-count" aria-hidden="true">000</p>
      <p class="intro-label small-caps">${say("intro.loading") || "Chargement"}</p>
      <div class="intro-enter" hidden>
        <button class="intro-btn" type="button" data-sound="on">${say("intro.withSound") || "Entrer avec le son"}</button>
        <button class="intro-btn intro-btn--quiet" type="button" data-sound="off">${say("intro.without") || "Entrer sans le son"}</button>
      </div>`;
    document.body.append(box);
    const count = box.querySelector(".intro-count");
    const enter = box.querySelector(".intro-enter");

    const t0 = performance.now();
    let lastTen = -1;
    const run = now => {
      const p = Math.min(1, (now - t0) / 900);
      const v = Math.round((1 - Math.pow(1 - p, 3)) * 100);
      count.textContent = String(v).padStart(3, "0");
      const ten = Math.floor(v / 10);
      if (ten !== lastTen) { lastTen = ten; S.tick(0.8 + ten * 0.02); }
      if (p < 1) requestAnimationFrame(run);
      else {
        box.querySelector(".intro-label").hidden = true;
        enter.hidden = false;
        enter.querySelector("button").focus();
      }
    };
    requestAnimationFrame(run);

    function go(withSound) {
      S.setEnabled(withSound);
      S.arrival(0.7);
      try { sessionStorage.setItem("intro", "seen"); } catch (e) {}
      box.classList.add("is-leaving");
      setTimeout(() => {
        box.remove();
        html.classList.remove("intro-on");
        html.classList.add("intro-play");
        letters.forEach((l, i) => setTimeout(() => S.tick(0.9 + (i % 5) * 0.06), i * 25));
        setTimeout(() => html.classList.remove("intro-play"), letters.length * 25 + 900);
        const first = document.querySelector(".hero .corner-link");
        if (first) first.focus({ preventScroll: true });
      }, 150);
    }
    enter.addEventListener("click", e => {
      const btn = e.target.closest("button");
      if (btn) go(btn.dataset.sound === "on");
    });
    box.addEventListener("keydown", e => {
      if (e.key === "Escape") go(false);
      if (e.key === "Tab") {
        const btns = [...enter.querySelectorAll("button")];
        if (enter.hidden) { e.preventDefault(); return; }
        const i = btns.indexOf(document.activeElement);
        e.preventDefault();
        btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
      }
    });
  }

  /* 2. The project peek: the project's screen appears and follows the pointer, a tick on entry. */
  function setupPeek() {
    const section = document.querySelector(".projects");
    if (!section) return;
    const peek = document.createElement("div");
    peek.className = "peek";
    peek.setAttribute("aria-hidden", "true");
    peek.innerHTML = '<img alt="" />';
    document.body.append(peek);
    const img = peek.querySelector("img");
    let tx = 0, ty = 0, x = 0, y = 0, frame = 0, inside = false;

    const loop = () => {
      const k = still.matches ? 1 : 0.18;
      x += (tx - x) * k;
      y += (ty - y) * k;
      peek.style.translate = `${x}px ${y}px`;
      frame = inside || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    section.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX + 32;
      ty = e.clientY - 40;
      if (!frame) frame = requestAnimationFrame(loop);
    });
    section.addEventListener("pointerover", e => {
      const link = e.target.closest(".work-link");
      if (!link || e.pointerType !== "mouse" || !finePointer.matches || link.contains(e.relatedTarget)) return;
      if (!inside) { x = e.clientX + 32; y = e.clientY - 40; tx = x; ty = y; }
      inside = true;
      img.src = link.dataset.peek;
      peek.classList.add("is-on");
      S.hover();
      if (!frame) frame = requestAnimationFrame(loop);
    });
    section.addEventListener("pointerout", e => {
      const link = e.target.closest(".work-link");
      if (!link || link.contains(e.relatedTarget)) return;
      inside = false;
      peek.classList.remove("is-on");
    });
  }

  /* 3. The portrait leans toward the pointer, the words around it move the other way. */
  function setupPortrait() {
    const hero = document.querySelector(".hero");
    const frame = hero && hero.querySelector(".hero-shape");
    if (!frame) return;
    let nx = 0, ny = 0, raf = 0;
    const apply = () => {
      raf = 0;
      const k = still.matches || !finePointer.matches ? 0 : 1;
      hero.style.setProperty("--tilt-x", `${-ny * 4 * k}deg`);
      hero.style.setProperty("--tilt-y", `${nx * 4 * k}deg`);
      hero.style.setProperty("--drift-x", `${-nx * 6 * k}px`);
      hero.style.setProperty("--drift-y", `${-ny * 6 * k}px`);
    };
    hero.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      nx = (e.clientX - r.left) / r.width * 2 - 1;
      ny = (e.clientY - r.top) / r.height * 2 - 1;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    frame.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") S.play("brush"); });
    hero.addEventListener("pointerleave", () => { nx = 0; ny = 0; if (!raf) raf = requestAnimationFrame(apply); });
  }

  /* 4. The address copies on click, the label slides to its confirmation, two rising notes. */
  function setupCopy() {
    document.querySelectorAll("[data-copy]").forEach(btn => {
      let back = 0;
      btn.addEventListener("click", async () => {
        const done = btn.querySelector(".copy-done");
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          if (done) done.textContent = say("contact.copied") || "Copiée";
          S.chime();
        } catch (err) {
          if (done) done.textContent = say("contact.copyFail") || "Sélectionne l’adresse";
          const range = document.createRange();
          range.selectNodeContents(btn.firstChild);
          const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
          S.click();
        }
        const idle = btn.querySelector(".copy-tag > span:first-child");
        btn.classList.add("is-copied");
        if (idle) idle.setAttribute("aria-hidden", "true");
        if (done) done.removeAttribute("aria-hidden");
        clearTimeout(back);
        back = setTimeout(() => {
          btn.classList.remove("is-copied");
          if (idle) idle.removeAttribute("aria-hidden");
          if (done) done.setAttribute("aria-hidden", "true");
        }, 1600);
      });
    });
  }

  /* The journey: one soft tick as the line reaches each date. */
  function setupJourney() {
    const list = document.querySelector(".timeline");
    if (!list || still.matches || !("IntersectionObserver" in window)) return;
    const watch = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      watch.disconnect();
      if (window.matchMedia("(max-width: 40rem)").matches) return;
      list.querySelectorAll(".tl-item").forEach((item, i) => {
        setTimeout(() => window.PortfolioSound && window.PortfolioSound.tick(1 + i * 0.12), i * 350);
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    watch.observe(list);
  }

  /* What a control does, read from the element itself. Drives both its sound and the cursor label. */
  function kindOf(el) {
    if (!el) return null;
    if (el.matches("[data-copy]")) return "copy";
    if (el.matches(".sound-toggle, .lang-toggle, .intro-btn")) return "self";
    if (el.matches(".menu-toggle")) return "menu";
    if (el.tagName === "BUTTON") return "button";
    const href = el.getAttribute("href") || "";
    if (href.startsWith("mailto:")) return "write";
    if (/\.pdf($|\?)/i.test(href)) return "read";
    if (/^https?:/i.test(href) && !href.includes(location.host)) return "out";
    if (href.includes("projet.html")) return "project";
    if (href === "#accueil" || el.matches(".back-to-top")) return "up";
    if (el.matches(".nav-cta") || (el.matches(".corner-link") && href === "#contact")) return "primary";
    if (href.startsWith("#") || href.endsWith("index.html") || href.includes("index.html#")) return "turn";
    return "turn";
  }

  /* Each control speaks with its own sound. A project waits a breath before leaving so its sound is heard. */
  function setupControlSounds() {
    const voice = { write: "scribble", read: "unfold", out: "out", project: "open", up: "up", primary: "primary", turn: "turn" };
    document.addEventListener("click", e => {
      const el = e.target.closest("a, button");
      const kind = kindOf(el);
      if (!kind) return;
      if (kind === "menu") { S.play(el.getAttribute("aria-expanded") === "true" ? "menuOpen" : "menuClose"); return; }
      if (!voice[kind]) return;
      S.play(voice[kind]);
      const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !el.target;
      if (kind === "project" && plain && S.isOn()) {
        e.preventDefault();
        setTimeout(() => { location.href = el.href; }, 170);
      }
    });
    let last = null;
    document.addEventListener("pointerover", e => {
      if (e.pointerType !== "mouse") return;
      const el = e.target.closest(".nav-links a, .corner-link, .contact-links a, .back-to-top");
      if (el && el !== last) S.play("whisper");
      last = el;
    });
  }

  /* The cursor: a ring that trails the pointer and says what a click will do. */
  function setupCursor() {
    if (still.matches || !finePointer.matches) return;
    const words = { project: "cursor.view", copy: "cursor.copy", read: "cursor.read", write: "cursor.write", out: "cursor.open" };
    const fallback = { project: "Voir", copy: "Copier", read: "Lire", write: "Écrire", out: "Ouvrir" };
    const cur = document.createElement("div");
    cur.className = "cursor";
    cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<span class="cursor-ring"></span><span class="cursor-label"></span>';
    document.body.append(cur);
    const label = cur.querySelector(".cursor-label");
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0, shown = false;
    const loop = () => {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      cur.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    document.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!shown) { x = tx; y = ty; shown = true; cur.classList.add("is-on"); }
      if (!raf) raf = requestAnimationFrame(loop);
    });
    document.addEventListener("pointerover", e => {
      const el = e.target.closest("a, button");
      const kind = kindOf(el);
      const word = kind && words[kind] ? (say(words[kind]) || fallback[kind]) : "";
      label.textContent = word;
      cur.classList.toggle("has-label", !!word);
      cur.classList.toggle("is-link", !!el && !word);
      cur.classList.toggle("on-dark", !!e.target.closest(".contact"));
    });
    document.addEventListener("pointerdown", () => cur.classList.add("is-down"));
    document.addEventListener("pointerup", () => cur.classList.remove("is-down"));
    document.documentElement.addEventListener("pointerleave", () => { cur.classList.remove("is-on"); shown = false; });
  }

  /* Letters: titles, hero lines and nav links are cut into letters so they can move one by one. */
  function letters(el, cls) {
    if (!el || el.querySelector(".l")) return;
    const text = el.textContent.trim();
    if (!text) return;
    el.setAttribute("aria-label", text);
    let n = 0;
    el.innerHTML = text.split(" ").map(word =>
      `<span class="lw" aria-hidden="true">${[...word].map(ch => `<span class="l ${cls || ""}" style="--d:${n++}">${ch}</span>`).join("")}</span>`).join(" ");
  }

  function refresh() {
    let n = 0;
    document.querySelectorAll(".hero-title .t-a, .hero-title .t-amp, .hero-title .t-b").forEach(line => {
      letters(line);
      line.querySelectorAll(".l").forEach(l => l.style.setProperty("--d", n++));
    });
    document.querySelectorAll("[data-split] .word").forEach(word => {
      if (word.querySelector(".l")) return;
      word.innerHTML = [...word.textContent].map((ch, i) => `<span class="l" style="--d:${i}">${ch}</span>`).join("");
    });
    document.querySelectorAll(".nav-links a, .corner-link").forEach(a => letters(a));
    watchTitles();
  }

  /* Section titles rise letter by letter as they come into view. */
  let titleWatch = null;
  function watchTitles() {
    if (!("IntersectionObserver" in window)) return;
    if (!titleWatch) titleWatch = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); titleWatch.unobserve(e.target); }
    }), { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll("[data-split]:not(.is-in)").forEach(t => titleWatch.observe(t));
  }

  /* Big letters swell toward the pointer, like ink spreading under a fingertip. */
  function setupInkWeight() {
    if (still.matches || !finePointer.matches) return;
    let px = -9999, py = -9999, raf = 0;
    const R = 200;
    const visible = new Set();
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    const observe = () => document.querySelectorAll(".hero-title, [data-split]").forEach(t => io.observe(t));
    observe();
    const apply = () => {
      raf = 0;
      visible.forEach(title => {
        title.querySelectorAll(".l").forEach(l => {
          const r = l.getBoundingClientRect();
          const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          const k = Math.max(0, 1 - d / R);
          const w = Math.round(600 + 300 * k * k);
          if (l._w !== w) { l._w = w; l.style.fontWeight = w === 600 ? "" : w; }
        });
      });
    };
    document.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    document.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
    window.PortfolioMotion.observeTitles = observe;
  }

  window.PortfolioMotion = { refresh: () => { refresh(); if (window.PortfolioMotion.observeTitles) window.PortfolioMotion.observeTitles(); } };


  refresh();
  setupSoundToggle();
  setupJourney();
  setupControlSounds();
  setupCursor();
  setupInkWeight();
  setupIntro();
  setupPeek();
  setupPortrait();
  setupCopy();
})();
