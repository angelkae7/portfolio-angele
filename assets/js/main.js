const T = window.PortfolioTemplates;

function orderedProjects() {
  const all = portfolioData.projects;
  return [...all.filter(p => p.slug === "relier-les-vies"), ...all.filter(p => p.slug !== "relier-les-vies")];
}

function renderExperiences() {
  const lang = getLang();
  document.querySelector("#experience-list").innerHTML =
    [...portfolioData.experiences].reverse().map((item, i) => T.timelineItem(item, lang, i)).join("");
}

function renderProjects() {
  const lang = getLang();
  document.querySelector("#project-index").innerHTML =
    orderedProjects().map((project, i) => T.workCard(project, lang, i)).join("");
}

function renderTools() {
  document.querySelector("#tool-groups").innerHTML =
    translations[getLang()].skillGroups.map((group, i) => T.toolGroup(group, i)).join("");
}

let revealObserver;
function setupReveal() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll("[data-reveal]:not(.is-in)").forEach(el => revealObserver.observe(el));
}

/* The case study: each step scrolling past shows its own screen on the kiosk. */
function setupCaseSteps() {
  const steps = [...document.querySelectorAll(".case-step")];
  const screens = [...document.querySelectorAll(".case-screen")];
  if (!steps.length || !screens.length) return;
  const show = index => {
    steps.forEach((step, i) => step.classList.toggle("is-current", i === index));
    screens.forEach((screen, i) => screen.classList.toggle("is-current", i === index));
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) show(Number(entry.target.dataset.step));
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(step => io.observe(step));
}

/* Projects: on wide screens the rail moves sideways while the page scrolls down. */
function setupWorks() {
  const section = document.querySelector(".projects");
  const viewport = section && section.querySelector(".works-viewport");
  const track = section && section.querySelector(".works");
  if (!section || !track) return;
  const current = section.querySelector(".works-current");
  const total = section.querySelector(".works-total");
  const bar = section.querySelector(".works-bar");
  const wide = matchMedia("(min-width: 60rem)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let distance = 0;
  let frame = 0;

  const count = () => track.children.length;
  const report = progress => {
    const n = count();
    total.textContent = String(n).padStart(3, "0");
    const label = String(Math.min(n, Math.floor(progress * (n - 0.001)) + 1)).padStart(3, "0");
    if (current.textContent !== label && window.PortfolioSound) window.PortfolioSound.tick(0.9);
    current.textContent = label;
    bar.style.setProperty("--progress", Math.max(1 / n, progress).toFixed(3));
  };

  function layout() {
    const pinned = wide.matches && !still.matches;
    section.classList.toggle("is-pinned", pinned);
    if (!pinned) {
      section.style.height = "";
      track.style.removeProperty("--shift");
      onNativeScroll();
      return;
    }
    distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    section.style.height = `calc(100dvh - var(--nav-h) + ${distance}px)`;
    update();
  }

  function update() {
    frame = 0;
    if (!section.classList.contains("is-pinned")) return;
    const start = section.getBoundingClientRect().top - parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"));
    const progress = distance ? Math.min(1, Math.max(0, -start / distance)) : 0;
    track.style.setProperty("--shift", `${-progress * distance}px`);
    report(progress);
  }

  function onNativeScroll() {
    const max = viewport.scrollWidth - viewport.clientWidth;
    report(max > 0 ? viewport.scrollLeft / max : 0);
  }

  window.addEventListener("scroll", () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
  // Keyboard: a focused project off to the side brings the page to the scroll position that shows it.
  track.addEventListener("focusin", e => {
    if (!section.classList.contains("is-pinned")) return;
    const item = e.target.closest(".work");
    if (!item) return;
    const index = [...track.children].indexOf(item);
    const n = count();
    const progress = n > 1 ? index / (n - 1) : 0;
    const top = section.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"));
    window.scrollTo({ top: top + progress * distance, behavior: "auto" });
  });
  viewport.addEventListener("scroll", onNativeScroll, { passive: true });
  window.addEventListener("resize", layout);
  wide.addEventListener("change", layout);
  still.addEventListener("change", layout);
  window.addEventListener("load", layout);
  layout();
  return layout;
}

/* Titles: in a two-word title the first word sits small above the line, the second large; words spread across. */
function splitTitles() {
  document.querySelectorAll("[data-split]").forEach(title => {
    const text = title.textContent.trim();
    title.setAttribute("aria-label", text);
    const words = text.split(/\s+/);
    title.innerHTML = words.map((word, i) => {
      const size = words.length > 1 && i < words.length - 1 ? "s" : "l";
      return `<span class="word word-${size}" aria-hidden="true">${word}</span>`;
    }).join(" ");
  });
}

/* Nav: the section on screen is the one lit. */
function setupCurrentNav() {
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const map = new Map(links.map(link => [link.getAttribute("href").slice(1), link]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const link = map.get(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach(l => l.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

let relayoutWorks;

function renderAll() {
  splitTitles();
  renderExperiences();
  renderProjects();
  renderTools();
  setupReveal();
  if (relayoutWorks) relayoutWorks();
  if (window.PortfolioMotion) window.PortfolioMotion.refresh();
}

applyStaticTranslations();
renderAll();
relayoutWorks = setupWorks();
setupCurrentNav();
setupLangToggle(renderAll);
document.querySelector("#year").textContent = new Date().getFullYear();
