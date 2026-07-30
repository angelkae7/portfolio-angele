function projectBlock(title, text) {
  return `
    <div class="project-block">
      <h3>${title}</h3>
      <p>${text}</p>
    </div>
  `;
}

function mediaSlide(item) {
  const inner = item.type === "video"
    ? `
      <div class="project-video">
        <iframe src="https://www.youtube.com/embed/${item.youtubeId}" title="Vidéo du projet" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `
    : `<img class="project-image" src="${item.src}" alt="${item.alt || ""}" loading="lazy" />`;
  return `<div class="carousel-slide">${inner}</div>`;
}

function renderCarousel(media) {
  const slides = media.map(mediaSlide).join("");
  if (media.length === 1) {
    return `<div class="project-carousel"><div class="carousel-track">${slides}</div></div>`;
  }
  const dots = media.map((_, i) => `<button class="carousel-dot${i === 0 ? " is-active" : ""}" type="button" aria-label="Aller au média ${i + 1}" data-index="${i}"></button>`).join("");
  return `
    <div class="project-carousel" tabindex="0">
      <div class="carousel-track">${slides}</div>
      <button class="carousel-arrow carousel-prev" type="button" aria-label="Média précédent">‹</button>
      <button class="carousel-arrow carousel-next" type="button" aria-label="Média suivant">›</button>
      <div class="carousel-dots">${dots}</div>
    </div>
  `;
}

function setupCarousel() {
  const carousel = document.querySelector(".project-carousel");
  if (!carousel) return;
  const track = carousel.querySelector(".carousel-track");
  const slides = carousel.querySelectorAll(".carousel-slide");
  const dots = carousel.querySelectorAll(".carousel-dot");
  if (slides.length < 2) return;

  let index = 0;
  function goTo(next) {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, d) => dot.classList.toggle("is-active", d === index));
  }

  carousel.querySelector(".carousel-prev").addEventListener("click", () => goTo(index - 1));
  carousel.querySelector(".carousel-next").addEventListener("click", () => goTo(index + 1));
  dots.forEach(dot => dot.addEventListener("click", () => goTo(Number(dot.dataset.index))));
  carousel.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") goTo(index - 1);
    if (event.key === "ArrowRight") goTo(index + 1);
  });
}

function renderSections(project) {
  const sections = document.querySelector("#project-sections");
  let html = "";
  if (project.context) html += projectBlock("Contexte", project.context);
  if (project.demarche) html += projectBlock("Démarche", project.demarche);
  if (project.media && project.media.length) {
    html += renderCarousel(project.media);
  }
  if (project.resultats) html += projectBlock("Résultats", project.resultats);
  if (project.link) {
    html += `<a class="btn btn-primary project-link" href="${project.link}" target="_blank" rel="noreferrer">Voir le projet ↗</a>`;
  }
  sections.innerHTML = html;
  setupCarousel();
}

function renderProject() {
  const slug = new URLSearchParams(window.location.search).get("slug");
  const project = portfolioData.projects.find(item => item.slug === slug);
  const content = document.querySelector("#project-content");

  if (!project) {
    content.innerHTML = `
      <div class="project-not-found">
        <p class="eyebrow">Projet introuvable</p>
        <h1>Ce projet n’existe pas ou plus.</h1>
        <p><a class="btn btn-primary" href="index.html#projets">Voir tous les projets</a></p>
      </div>
    `;
    return;
  }

  document.title = `${project.title} — Angèle Kaloï`;
  document.querySelector("#project-meta").textContent = `${project.category} · ${project.client}`;
  document.querySelector("#project-title").textContent = project.title;
  const visual = document.querySelector("#project-visual");
  visual.classList.add(`accent-${project.accent}`);
  if (project.image) {
    visual.innerHTML = `<img class="project-visual-image" src="${project.image}" alt="" />`;
  }
  document.querySelector("#project-description").textContent = project.description;
  document.querySelector("#project-tags").innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join("");
  renderSections(project);
}

renderProject();
document.querySelector("#year").textContent = new Date().getFullYear();
