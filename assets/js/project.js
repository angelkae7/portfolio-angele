function projectBlock(title, text) {
  return `
    <div class="project-block">
      <h3>${title}</h3>
      <p>${text}</p>
    </div>
  `;
}

function mediaSlide(item) {
  let inner;
  if (item.type === "video") {
    inner = `
      <div class="project-video">
        <iframe src="https://www.youtube.com/embed/${item.youtubeId}" title="Vidéo du projet" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `;
  } else if (item.type === "pdf") {
    inner = `
      <div class="project-pdf">
        <iframe src="${item.src}" title="${item.alt || "Document PDF"}" loading="lazy"></iframe>
        <a class="project-pdf-link" href="${item.src}" target="_blank" rel="noreferrer">Ouvrir le PDF dans un nouvel onglet ↗</a>
      </div>
    `;
  } else {
    inner = `<img class="project-image" src="${item.src}" alt="${item.alt || ""}" loading="lazy" />`;
  }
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

function setupLightbox() {
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const sections = document.querySelector("#project-sections");

  function unzoom() {
    lightboxImage.classList.remove("is-zoomed");
    lightboxImage.style.width = "";
    lightbox.scrollTo(0, 0);
  }
  function zoom() {
    const fittedWidth = lightboxImage.getBoundingClientRect().width;
    lightboxImage.classList.add("is-zoomed");
    lightboxImage.style.width = `${fittedWidth * 2.2}px`;
    lightbox.scrollLeft = (lightboxImage.offsetWidth - lightbox.clientWidth) / 2;
    lightbox.scrollTop = (lightboxImage.offsetHeight - lightbox.clientHeight) / 2;
  }

  function open(src, alt) {
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    unzoom();
    lightbox.classList.add("is-open");
    document.body.classList.add("lightbox-open");
  }
  function close() {
    lightbox.classList.remove("is-open");
    unzoom();
    lightboxImage.src = "";
    document.body.classList.remove("lightbox-open");
  }

  sections.addEventListener("click", event => {
    const image = event.target.closest(".carousel-slide .project-image");
    if (image) open(image.src, image.alt);
  });

  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let startScrollLeft = 0;
  let startScrollTop = 0;

  lightboxImage.addEventListener("pointerdown", event => {
    if (!lightboxImage.classList.contains("is-zoomed")) return;
    dragging = true;
    moved = false;
    startX = event.clientX;
    startY = event.clientY;
    startScrollLeft = lightbox.scrollLeft;
    startScrollTop = lightbox.scrollTop;
    lightboxImage.setPointerCapture(event.pointerId);
  });
  lightboxImage.addEventListener("pointermove", event => {
    if (!dragging) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
    lightbox.scrollLeft = startScrollLeft - dx;
    lightbox.scrollTop = startScrollTop - dy;
  });
  lightboxImage.addEventListener("pointerup", event => {
    dragging = false;
    lightboxImage.releasePointerCapture(event.pointerId);
  });
  lightboxImage.addEventListener("click", event => {
    event.stopPropagation();
    if (moved) return;
    if (lightboxImage.classList.contains("is-zoomed")) unzoom();
    else zoom();
  });
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox || event.target.closest(".lightbox-close")) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") close();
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
  setupLightbox();
}

renderProject();
document.querySelector("#year").textContent = new Date().getFullYear();
