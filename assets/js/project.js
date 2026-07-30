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
}

renderProject();
document.querySelector("#year").textContent = new Date().getFullYear();
