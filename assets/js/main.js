const experienceList = document.querySelector("#experience-list");
const featuredProjects = document.querySelector("#featured-projects");
const experimentalProjects = document.querySelector("#experimental-projects");

function renderTags(tags) {
  return tags.map(tag => `<span>${tag}</span>`).join("");
}

function renderExperiences() {
  experienceList.innerHTML = portfolioData.experiences.map((item, index) => `
    <article class="experience-item reveal" style="--delay:${index * 80}ms">
      <div class="experience-logo"><img src="${item.logo}" alt="${item.company}" /></div>
      <div class="experience-main">
        <div class="experience-head">
          <div>
            <h3>${item.company}</h3>
            <p>${item.role}</p>
          </div>
          <span class="experience-period">${item.period}</span>
        </div>
        <p class="experience-description">${item.description}</p>
        <div class="tag-list">${renderTags(item.tags)}</div>
      </div>
    </article>
  `).join("");
}

function projectVisual(project) {
  if (project.image) {
    return `<span class="project-visual" aria-hidden="true"><img class="project-visual-image" src="${project.image}" alt="" /></span>`;
  }
  return `
    <span class="project-visual" aria-hidden="true">
      <span class="visual-grid"></span>
      <span class="visual-orb"></span>
    </span>
  `;
}

function projectCard(project, index) {
  return `
    <a class="project-card accent-${project.accent} reveal" href="projet.html?slug=${project.slug}" style="--delay:${index * 70}ms">
      <span class="project-meta">${project.category} <b>•</b> ${project.client}</span>
      ${projectVisual(project)}
      <span class="project-content">
        <strong>${project.title}</strong>
        <span>${project.description}</span>
      </span>
      <span class="project-footer">
        <span class="tag-list">${renderTags(project.tags)}</span>
        <span class="project-arrow">↗</span>
      </span>
    </a>
  `;
}

function projectListItem(project, index) {
  return `
    <a class="experimental-item reveal" href="projet.html?slug=${project.slug}" style="--delay:${index * 70}ms">
      <span class="experimental-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="experimental-main">
        <strong>${project.title}</strong>
        <span>${project.description}</span>
      </span>
      <span class="experimental-meta">
        <span>${project.tags.join(" · ")}</span>
        <span class="project-arrow">↗</span>
      </span>
    </a>
  `;
}

function renderProjects() {
  const featured = portfolioData.projects.filter(project => project.featured);
  const experimental = portfolioData.projects.filter(project => !project.featured);
  featuredProjects.innerHTML = featured.map((p, i) => projectCard(p, i)).join("");
  experimentalProjects.innerHTML = experimental.map((p, i) => projectListItem(p, i)).join("");
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

renderExperiences();
renderProjects();
setupReveal();
document.querySelector("#year").textContent = new Date().getFullYear();
