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
        S.setEnabled(!S.isOn());
        S.click();
      });
    });
    document.querySelectorAll(".lang-toggle").forEach(btn => btn.addEventListener("click", () => S.setEnabled(S.isOn())));
  }

  /* Split a line of the hero title into letters, keeping the line readable to assistive tech. */
  function splitLetters(el) {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map(word =>
      `<span class="lw" aria-hidden="true">${[...word].map(ch => `<span class="l">${ch}</span>`).join("")}</span>`).join(" ");
    return el.querySelectorAll(".l");
  }

  /* 1. The arrival: once a visit, a counter to 100, then the choice of sound, then the title sets letter by letter. */
  function setupIntro() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    let seen = false;
    try { seen = sessionStorage.getItem("intro") === "seen"; } catch (e) {}
    if (seen || still.matches) return;

    const lines = [...hero.querySelectorAll(".t-a, .t-amp, .t-b")];
    const letters = lines.flatMap(line => [...splitLetters(line)]);
    letters.forEach((l, i) => l.style.setProperty("--d", i));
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
      S.tick(1.1);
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
    frame.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") S.click(); });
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

  setupSoundToggle();
  setupJourney();
  setupIntro();
  setupPeek();
  setupPortrait();
  setupCopy();
})();
