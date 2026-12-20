function projectBlock(title, text) {
  return `
    <div class="project-block">
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
  `;
}

function mediaSlide(item) {
  const lang = getLang();
  let inner;
  if (item.type === "video") {
    inner = `
      <div class="project-video">
        <iframe src="https://www.youtube.com/embed/${item.youtubeId}" title="${t("projectPage.videoTitle")}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `;
  } else if (item.type === "pdf") {
    inner = `
      <div class="project-pdf">
        <iframe src="${item.src}" title="${(item.alt && item.alt[lang]) || t("projectPage.pdfTitle")}" loading="lazy"></iframe>
        <a class="project-pdf-link" href="${item.src}" target="_blank" rel="noreferrer">${t("projectPage.openPdf")}</a>
      </div>
    `;
  } else {
    inner = `<img class="project-image" src="${item.src}" alt="${(item.alt && item.alt[lang]) || ""}" loading="lazy" />`;
  }
  return `<div class="carousel-slide">${inner}</div>`;
}

function renderCarousel(media) {
  const slides = media.map(mediaSlide).join("");
  if (media.length === 1) {
    return `<div class="project-carousel"><div class="carousel-track">${slides}</div></div>`;
  }
  const dots = media.map((_, i) => `<button class="carousel-dot${i === 0 ? " is-active" : ""}" type="button" aria-label="${t("projectPage.mediaGoTo")} ${i + 1}" data-index="${i}"></button>`).join("");
  return `
    <div class="project-carousel" tabindex="0">
      <div class="carousel-track">${slides}</div>
      <div class="carousel-controls">
        <button class="btn carousel-arrow carousel-prev" type="button">${t("projectPage.mediaPrev")}</button>
        <div class="carousel-dots">${dots}</div>
        <button class="btn carousel-arrow carousel-next" type="button">${t("projectPage.mediaNext")}</button>
      </div>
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
  if (lightbox.dataset.wired) return;
  lightbox.dataset.wired = "true";

  let lightboxImage = document.querySelector("#lightbox-image");
  if (!lightboxImage) {
    lightboxImage = document.createElement("img");
    lightboxImage.id = "lightbox-image";
    lightboxImage.alt = "";
    lightbox.append(lightboxImage);
  }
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
    lightboxImage.removeAttribute("src");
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
  const lang = getLang();
  const sections = document.querySelector("#project-sections");
  let html = "";
  if (project.context) html += projectBlock(t("projectPage.context"), project.context[lang]);
  if (project.demarche) html += projectBlock(t("projectPage.demarche"), project.demarche[lang]);
  if (project.media && project.media.length) {
    html += renderCarousel(project.media);
  }
  if (project.resultats) html += projectBlock(t("projectPage.resultats"), project.resultats[lang]);
  if (project.link) {
    html += `<a class="btn project-link" href="${project.link}" target="_blank" rel="noreferrer">${t("projectPage.viewProject")}</a>`;
  }
  sections.innerHTML = html;
  setupCarousel();
}

function renderProject() {
  const lang = getLang();
  const slug = new URLSearchParams(window.location.search).get("slug");
  const project = portfolioData.projects.find(item => item.slug === slug);
  const content = document.querySelector("#project-content");

  if (!project) {
    content.innerHTML = `
      <div class="project-not-found">
        <p class="label muted">${t("projectPage.notFoundEyebrow")}</p>
        <h1>${t("projectPage.notFoundTitle")}</h1>
        <p><a class="btn" href="index.html#projets">${t("projectPage.notFoundCta")}</a></p>
      </div>
    `;
    return;
  }

  document.title = `${project.title[lang]} | Angèle Kaloï`;
  document.querySelector("#project-meta").textContent = `${project.category[lang]}, ${project.client[lang]}`;
  document.querySelector("#project-title").textContent = project.title[lang];
  const visual = document.querySelector("#project-visual");
  visual.hidden = !project.image;
  if (project.image) {
    visual.innerHTML = `<img class="project-visual-image" src="${project.image}" alt="" />`;
  }
  document.querySelector("#project-description").textContent = project.description[lang];
  document.querySelector("#project-skills-heading").textContent = t("projectPage.skillsHeading");
  document.querySelector("#project-tags").textContent = project.tags[lang].join(", ");
  renderSections(project);
  setupLightbox();
}

applyStaticTranslations();
renderProject();
setupLangToggle(renderProject);
document.querySelector("#year").textContent = new Date().getFullYear();
