function projectBlock(title, text) {
  return `
    <div class="project-block">
      <h3>${title}</h3>
      <p>${text}</p>
    </div>
  `;
}

function mediaItem(item) {
  if (item.type === "video") {
    return `
      <div class="project-video">
        <iframe src="https://www.youtube.com/embed/${item.youtubeId}" title="Vidéo du projet" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `;
  }
  return `<img class="project-image" src="${item.src}" alt="${item.alt || ""}" loading="lazy" />`;
}

function renderSections(project) {
  const sections = document.querySelector("#project-sections");
  let html = "";
  if (project.context) html += projectBlock("Contexte", project.context);
  if (project.demarche) html += projectBlock("Démarche", project.demarche);
  if (project.media && project.media.length) {
    html += `<div class="project-media">${project.media.map(mediaItem).join("")}</div>`;
  }
  if (project.resultats) html += projectBlock("Résultats", project.resultats);
  if (project.link) {
    html += `<a class="btn btn-primary project-link" href="${project.link}" target="_blank" rel="noreferrer">Voir le projet ↗</a>`;
  }
  sections.innerHTML = html;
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
  document.querySelector("#project-visual").classList.add(`accent-${project.accent}`);
  document.querySelector("#project-description").textContent = project.description;
  document.querySelector("#project-tags").innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join("");
  renderSections(project);
}

renderProject();
document.querySelector("#year").textContent = new Date().getFullYear();
